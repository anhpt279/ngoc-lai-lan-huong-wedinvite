import { NextResponse } from "next/server";
import { MongoServerError } from "mongodb";
import {
  apiError,
  getWishPage,
  limitSubmission,
  readWishInput,
  requireSameOrigin,
  serializeWish,
  validateId,
} from "@/lib/api";
import { database, ServiceError } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    return await getWishPage(request);
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const { name, message, side, input } = await readWishInput(request);
    validateId(input.id);
    const { wishes } = await database();
    const record = {
      _id: input.id,
      name,
      message,
      side,
      createdAt: new Date(),
    };
    const existing = await wishes.findOne({ _id: input.id });
    if (existing) {
      if (
        existing.name !== name ||
        existing.message !== message ||
        existing.side !== side
      )
        throw new ServiceError(409, "Vui lòng tải lại trang rồi gửi lời chúc.");
      return NextResponse.json({ wish: serializeWish(existing) });
    }
    await limitSubmission(request);
    try {
      await wishes.insertOne(record);
    } catch (error) {
      if (!(error instanceof MongoServerError) || error.code !== 11000)
        throw error;
      const duplicate = await wishes.findOne({ _id: input.id });
      if (
        !duplicate ||
        duplicate.name !== name ||
        duplicate.message !== message ||
        duplicate.side !== side
      )
        throw new ServiceError(409, "Vui lòng tải lại trang rồi gửi lời chúc.");
      return NextResponse.json({ wish: serializeWish(duplicate) });
    }
    return NextResponse.json({ wish: serializeWish(record) }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
