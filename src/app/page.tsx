import { redirect } from "next/navigation";
import { isJapaneseInvitation } from "@/lib/invitation-language";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{
    guest?: string | string[];
    jp?: string | string[];
  }>;
}) {
  const { guest, jp } = await searchParams;
  const name = (Array.isArray(guest) ? guest[0] : guest)?.trim();
  const queryParams = new URLSearchParams();
  if (name) queryParams.set("guest", name);
  if (isJapaneseInvitation(jp)) queryParams.set("jp", "true");
  const query = queryParams.size ? `?${queryParams}` : "";
  redirect(`/nha-trai${query}`);
}
