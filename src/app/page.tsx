import { redirect } from "next/navigation";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ guest?: string | string[] }>;
}) {
  const { guest } = await searchParams;
  const name = (Array.isArray(guest) ? guest[0] : guest)?.trim();
  const query = name ? `?${new URLSearchParams({ guest: name })}` : "";
  redirect(`/nha-trai${query}`);
}
