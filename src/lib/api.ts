import "server-only";
import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { database, ServiceError, type WishRecord } from "./db";
import { isWeddingSide } from "./wedding";

export function apiError(error: unknown) {
  if (error instanceof ServiceError)
    return NextResponse.json(
      { error: error.message },
      { status: error.status },
    );
  if (error instanceof SyntaxError)
    return NextResponse.json(
      { error: "Dữ liệu gửi lên chưa hợp lệ." },
      { status: 400 },
    );
  return NextResponse.json(
    { error: "Chưa thể lưu phản hồi lúc này. Vui lòng thử lại sau." },
    { status: 503 },
  );
}

export function requireSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) throw new ServiceError(403, "Yêu cầu không hợp lệ.");
  const originUrl = new URL(origin);
  const requestUrl = new URL(request.url);
  // Next.js có thể dùng localhost trong request.url khi tự host.
  const host = request.headers.get("host") || requestUrl.host;
  const protocol =
    request.headers.get("x-forwarded-proto") ||
    requestUrl.protocol.slice(0, -1);
  if (originUrl.host !== host || originUrl.protocol !== `${protocol}:`)
    throw new ServiceError(403, "Yêu cầu không hợp lệ.");
}

export async function readWishInput(request: Request) {
  const text = await request.text();
  if (text.length > 8000) throw new ServiceError(413, "Lời chúc quá dài.");
  const input: unknown = JSON.parse(text);
  if (!input || typeof input !== "object")
    throw new ServiceError(400, "Dữ liệu không hợp lệ.");
  const { name, message, side } = input as Record<string, unknown>;
  if (
    typeof name !== "string" ||
    typeof message !== "string" ||
    !isWeddingSide(side)
  ) {
    throw new ServiceError(400, "Vui lòng nhập tên và lời chúc.");
  }
  const normalizedName = name.trim().normalize("NFC");
  const normalizedMessage = message.trim().normalize("NFC");
  if (
    normalizedName.length < 1 ||
    normalizedName.length > 80 ||
    normalizedMessage.length < 1 ||
    normalizedMessage.length > 1000
  ) {
    throw new ServiceError(
      400,
      "Tên tối đa 80 ký tự và lời chúc tối đa 1.000 ký tự.",
    );
  }
  return {
    name: normalizedName,
    message: normalizedMessage,
    side,
    input: input as Record<string, unknown>,
  };
}

export function validateId(id: unknown): asserts id is string {
  if (
    typeof id !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      id,
    )
  ) {
    throw new ServiceError(400, "Mã lời chúc không hợp lệ.");
  }
}

export async function limitSubmission(
  request: Request,
  message = "Bạn đã gửi nhiều lời chúc. Hãy đợi một phút rồi thử lại nhé.",
) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const bucket = Math.floor(Date.now() / 60000);
  const key = createHash("sha256").update(`${ip}:${bucket}`).digest("hex");
  const { rateLimits } = await database();
  const result = await rateLimits.findOneAndUpdate(
    { _id: key },
    {
      $inc: { count: 1 },
      $setOnInsert: { expiresAt: new Date((bucket + 2) * 60000) },
    },
    { upsert: true, returnDocument: "after" },
  );
  if (result && result.count > 5) throw new ServiceError(429, message);
}

export async function getWishPage(request: Request) {
  const { searchParams } = new URL(request.url);
  const cursor = searchParams.get("cursor");
  let filter = {};
  if (cursor) {
    const [timestamp, id] = cursor.split("|");
    validateId(id);
    const date = new Date(timestamp);
    if (!Number.isFinite(date.getTime()))
      throw new ServiceError(400, "Trang lời chúc không hợp lệ.");
    filter = {
      $or: [
        { createdAt: { $lt: date } },
        { createdAt: date, _id: { $lt: id } },
      ],
    };
  }
  const { wishes } = await database();
  const records = await wishes
    .find(filter)
    .sort({ createdAt: -1, _id: -1 })
    .limit(13)
    .toArray();
  const page = records.slice(0, 12);
  const last = page.at(-1);
  return NextResponse.json(
    {
      wishes: page.map(serializeWish),
      nextCursor:
        records.length > 12 && last
          ? `${last.createdAt.toISOString()}|${last._id}`
          : null,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export function serializeWish(wish: WishRecord) {
  return {
    ...wish,
    createdAt: wish.createdAt.toISOString(),
    updatedAt: wish.updatedAt?.toISOString(),
  };
}
