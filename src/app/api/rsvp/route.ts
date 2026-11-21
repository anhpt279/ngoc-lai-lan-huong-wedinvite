import { MongoServerError } from "mongodb";
import { NextResponse } from "next/server";
import {
  apiError,
  limitSubmission,
  requireSameOrigin,
  validateId,
} from "@/lib/api";
import { database, ServiceError, type RsvpRecord } from "@/lib/db";
import { isWeddingSide } from "@/lib/wedding";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bridePickup = "CMC 11 Duy Tân - Cầu Giấy";
const groomPickups = ["HUD Thanh Xuân", "Vinhomes West Point Đỗ Đức Dục"];

function readRsvp(input: unknown) {
  if (!input || typeof input !== "object")
    throw new ServiceError(400, "Dữ liệu xác nhận tham dự không hợp lệ.");
  const { id, name, attending, guestCount, side, travelWithParty, pickupLocation } =
    input as Record<string, unknown>;
  validateId(id);
  if (
    typeof name !== "string" ||
    typeof attending !== "boolean" ||
    typeof guestCount !== "number" ||
    !Number.isInteger(guestCount) ||
    !isWeddingSide(side) ||
    typeof travelWithParty !== "boolean"
  )
    throw new ServiceError(400, "Vui lòng kiểm tra lại thông tin xác nhận.");

  const normalizedName = name.trim().normalize("NFC");
  if (!normalizedName || normalizedName.length > 80)
    throw new ServiceError(400, "Tên tối đa 80 ký tự.");
  if (
    (attending && (guestCount < 1 || guestCount > 50)) ||
    (!attending && guestCount !== 0)
  )
    throw new ServiceError(400, "Số người tham dự phải từ 1 đến 50.");

  const pickupOptions = side === "nha-gai" ? [bridePickup] : groomPickups;
  let normalizedPickup: string | null = null;
  if (travelWithParty) {
    if (
      typeof pickupLocation !== "string" ||
      !pickupOptions.includes(pickupLocation)
    )
      throw new ServiceError(400, "Vui lòng chọn điểm đón phù hợp.");
    normalizedPickup = pickupLocation;
  } else if (pickupLocation !== null) {
    throw new ServiceError(400, "Thông tin điểm đón không hợp lệ.");
  }

  return {
    _id: id,
    name: normalizedName,
    attending,
    guestCount,
    side,
    travelWithParty,
    pickupLocation: normalizedPickup,
  };
}

function sameRsvp(existing: RsvpRecord, input: ReturnType<typeof readRsvp>) {
  return (
    existing.name === input.name &&
    existing.attending === input.attending &&
    existing.guestCount === input.guestCount &&
    existing.side === input.side &&
    existing.travelWithParty === input.travelWithParty &&
    existing.pickupLocation === input.pickupLocation
  );
}

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const text = await request.text();
    if (text.length > 8000)
      throw new ServiceError(413, "Thông tin xác nhận quá dài.");
    const rsvp = readRsvp(JSON.parse(text));
    const { rsvps } = await database();
    const existing = await rsvps.findOne({ _id: rsvp._id });
    if (existing) {
      if (!sameRsvp(existing, rsvp))
        throw new ServiceError(409, "Vui lòng tải lại trang rồi gửi lại.");
      return NextResponse.json({ success: true });
    }

    await limitSubmission(
      request,
      "Bạn đã gửi nhiều xác nhận. Hãy đợi một phút rồi thử lại nhé.",
    );
    try {
      await rsvps.insertOne({ ...rsvp, createdAt: new Date() });
    } catch (error) {
      if (!(error instanceof MongoServerError) || error.code !== 11000)
        throw error;
      const duplicate = await rsvps.findOne({ _id: rsvp._id });
      if (!duplicate || !sameRsvp(duplicate, rsvp))
        throw new ServiceError(409, "Vui lòng tải lại trang rồi gửi lại.");
    }
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
