import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { displayDate, isWeddingSide, wedding } from "@/lib/wedding";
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
  const family = wedding.sides[side];
  const title = `Thiệp mời ${family.ceremonyName.toLowerCase()}`;
  const coupleNames = `${wedding.groom.shortName} & ${wedding.bride.shortName}`;
  const description = `Trân trọng kính mời bạn chung vui trong ${family.ceremonyName.toLowerCase()} của ${wedding.groom.name} và ${wedding.bride.name}, ngày ${displayDate(wedding.ceremony.date).replaceAll(" / ", "/")}.`;
  return {
    title,
    description,
    alternates: { canonical: `/${side}` },
    openGraph: {
      title: `${coupleNames} · ${family.ceremonyName}`,
      description,
      url: `/${side}`,
      locale: "vi_VN",
      type: "website",
      siteName: coupleNames,
    },
    twitter: {
      card: "summary",
      title: `${coupleNames} · ${family.ceremonyName}`,
      description,
    },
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
