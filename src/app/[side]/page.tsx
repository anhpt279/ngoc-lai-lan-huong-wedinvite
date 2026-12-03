import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  displayDate,
  getWeddingParties,
  isWeddingSide,
  wedding,
} from "@/lib/wedding";
import { isJapaneseInvitation } from "@/lib/invitation-language";
import { WeddingPage } from "@/components/wedding-page";

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ side: "nha-trai" }, { side: "nha-gai" }];
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ side: string }>;
  searchParams: Promise<{ jp?: string | string[] }>;
}): Promise<Metadata> {
  const { side } = await params;
  if (!isWeddingSide(side)) return {};
  const { jp } = await searchParams;
  const japanese = isJapaneseInvitation(jp);
  const family = wedding.sides[side];
  const [first, second] = getWeddingParties(side);
  const title = japanese
    ? "結婚式のご案内"
    : `Thiệp mời ${family.ceremonyName.toLowerCase()}`;
  const ceremonyTitle = japanese
    ? side === "nha-gai"
      ? "新婦側の結婚式"
      : "結婚式"
    : family.ceremonyName;
  const coupleNames = `${first.person.shortName} & ${second.person.shortName}`;
  const description = japanese
    ? `${first.person.name}と${second.person.name}の結婚式にご招待いたします。2026年12月12日`
    : `Trân trọng kính mời bạn chung vui trong ${family.ceremonyName.toLowerCase()} của ${first.person.name} và ${second.person.name}, ngày ${displayDate(wedding.ceremony.date).replaceAll(" / ", "/")}.`;
  return {
    title: { absolute: `${title} · ${coupleNames}` },
    description,
    alternates: { canonical: `/${side}` },
    openGraph: {
      title: `${coupleNames} · ${ceremonyTitle}`,
      description,
      url: `/${side}`,
      locale: japanese ? "ja_JP" : "vi_VN",
      type: "website",
      siteName: coupleNames,
    },
    twitter: {
      card: "summary",
      title: `${coupleNames} · ${ceremonyTitle}`,
      description,
    },
  };
}

export default async function Invitation({
  params,
  searchParams,
}: {
  params: Promise<{ side: string }>;
  searchParams: Promise<{ jp?: string | string[] }>;
}) {
  const { side } = await params;
  if (!isWeddingSide(side)) notFound();
  const { jp } = await searchParams;
  return <WeddingPage side={side} jp={isJapaneseInvitation(jp)} />;
}
