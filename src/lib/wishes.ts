import type { WeddingSide } from "./wedding";

export type Wish = {
  _id: string;
  name: string;
  message: string;
  side: WeddingSide;
  createdAt: string;
  updatedAt?: string;
};

export type WishPage = { wishes: Wish[]; nextCursor: string | null };

export async function readResponse<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => null);
  if (!response.ok || !data)
    throw new Error(data?.error || "Có lỗi xảy ra. Vui lòng thử lại.");
  return data as T;
}
