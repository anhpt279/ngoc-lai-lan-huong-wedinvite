"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { WeddingSide } from "@/lib/wedding";

function PersonalizedGuestName() {
  const searchParams = useSearchParams();
  return (
    searchParams.get("guest")?.trim() ||
    (searchParams.get("jp") === "true" ? "お客様" : "Quý khách")
  );
}

export function GuestName({ jp = false }: { jp?: boolean }) {
  return (
    <Suspense fallback={jp ? "お客様" : "Quý khách"}>
      <PersonalizedGuestName />
    </Suspense>
  );
}

function SideLinks({
  side,
  guest = "",
  jp = false,
}: {
  side: WeddingSide;
  guest?: string;
  jp?: boolean;
}) {
  const params = new URLSearchParams();
  if (guest) params.set("guest", guest);
  if (jp) params.set("jp", "true");
  const query = params.size ? `?${params}` : "";
  return (
    <>
      <Link
        href={`/nha-trai${query}`}
        aria-current={side === "nha-trai" ? "page" : undefined}
      >
        {jp ? "新郎側" : "Nhà trai"}
      </Link>
      <span aria-hidden="true">·</span>
      <Link
        href={`/nha-gai${query}`}
        aria-current={side === "nha-gai" ? "page" : undefined}
      >
        {jp ? "新婦側" : "Nhà gái"}
      </Link>
    </>
  );
}

function PersonalizedSideLinks({ side }: { side: WeddingSide }) {
  const searchParams = useSearchParams();
  return (
    <SideLinks
      side={side}
      guest={searchParams.get("guest")?.trim()}
      jp={searchParams.get("jp") === "true"}
    />
  );
}

export function SideSwitch({
  side,
  jp = false,
}: {
  side: WeddingSide;
  jp?: boolean;
}) {
  return (
    <nav className="side-switch" aria-label={jp ? "招待状を選ぶ" : "Chọn thiệp mời"}>
      <Suspense fallback={<SideLinks side={side} jp={jp} />}>
        <PersonalizedSideLinks side={side} />
      </Suspense>
    </nav>
  );
}
