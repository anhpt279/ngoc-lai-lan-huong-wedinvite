import { NextResponse } from "next/server";
import {
  apiError,
  readWishInput,
  requireSameOrigin,
  serializeWish,
  validateId,
} from "@/lib/api";
import { database, ServiceError } from "@/lib/db";

export const runtime = "nodejs";
type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  try {
    requireSameOrigin(request);
    const { id } = await context.params;
    validateId(id);
    const { name, message, side } = await readWishInput(request);
    const { wishes } = await database();
    const wish = await wishes.findOneAndUpdate(
      { _id: id },
      { $set: { name, message, side, updatedAt: new Date() } },
      { returnDocument: "after" },
    );
    if (!wish) throw new ServiceError(404, "Lời chúc này đã được xóa.");
    return NextResponse.json({ wish: serializeWish(wish) });
  } catch (error) {
    return apiError(error);
  }
}

export async function DELETE(request: Request, context: Context) {
  try {
    requireSameOrigin(request);
    const { id } = await context.params;
    validateId(id);
    const { wishes } = await database();
    await wishes.deleteOne({ _id: id });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return apiError(error);
  }
}
