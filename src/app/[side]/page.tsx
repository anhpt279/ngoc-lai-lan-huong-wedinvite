import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  displayDate,
  getWeddingParties,
  isWeddingSide,
  wedding,
} from "@/lib/wedding";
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
  const [first, second] = getWeddingParties("nha-trai");
  const title = `Thiệp mời ${family.ceremonyName.toLowerCase()}`;
  const coupleNames = `${first.person.shortName} & ${second.person.shortName}`;
  const description = `Trân trọng kính mời Quý Khách đến dự ${family.ceremonyName.toLowerCase()} của ${first.person.name} và ${second.person.name}, ngày ${displayDate(wedding.ceremony.date).replaceAll(" / ", "/")}.`;
  return {
    title: { absolute: `${title} · ${coupleNames}` },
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
