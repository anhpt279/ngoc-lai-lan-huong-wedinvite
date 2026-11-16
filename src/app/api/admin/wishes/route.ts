import { apiError, getWishPage } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Trang quản trị và API được mở công khai theo yêu cầu của chủ website.
export async function GET(request: Request) {
  try {
    return await getWishPage(request);
  } catch (error) {
    return apiError(error);
  }
}
