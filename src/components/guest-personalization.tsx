"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { WeddingSide } from "@/lib/wedding";

function PersonalizedGuestName() {
  const searchParams = useSearchParams();
  return searchParams.get("guest")?.trim() || "Quý khách";
}

export function GuestName() {
  return (
    <Suspense fallback="Quý khách">
      <PersonalizedGuestName />
    </Suspense>
  );
}

function SideLinks({ side, guest = "" }: { side: WeddingSide; guest?: string }) {
  const query = guest ? `?${new URLSearchParams({ guest })}` : "";
  return (
    <>
      <Link
        href={`/nha-trai${query}`}
        aria-current={side === "nha-trai" ? "page" : undefined}
      >
        Nhà trai
      </Link>
      <span aria-hidden="true">·</span>
      <Link
        href={`/nha-gai${query}`}
        aria-current={side === "nha-gai" ? "page" : undefined}
      >
        Nhà gái
      </Link>
    </>
  );
}

function PersonalizedSideLinks({ side }: { side: WeddingSide }) {
  const searchParams = useSearchParams();
  return <SideLinks side={side} guest={searchParams.get("guest")?.trim()} />;
}

export function SideSwitch({ side }: { side: WeddingSide }) {
  return (
    <nav className="side-switch" aria-label="Chọn thiệp mời">
      <Suspense fallback={<SideLinks side={side} />}>
        <PersonalizedSideLinks side={side} />
      </Suspense>
    </nav>
  );
}
