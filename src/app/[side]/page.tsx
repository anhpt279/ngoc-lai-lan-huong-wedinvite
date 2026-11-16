import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isWeddingSide, wedding } from "@/lib/wedding";
import { WeddingPage } from "@/components/wedding-page";

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ side: "nha-trai" }, { side: "nha-gai" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ side: string }>;
}): Promise<Metadata> {
  const { side } = await params;
  if (!isWeddingSide(side)) return {};
  return {
    title: `Thiệp mời ${wedding.sides[side].label.toLowerCase()}`,
    alternates: { canonical: `/${side}` },
  };
}

export default async function Invitation({
  params,
}: {
  params: Promise<{ side: string }>;
}) {
  const { side } = await params;
  if (!isWeddingSide(side)) notFound();
  return <WeddingPage side={side} />;
}
