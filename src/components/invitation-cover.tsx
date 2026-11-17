"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icon";
import { GuestName } from "./guest-personalization";

export function InvitationCover({
  names,
  date,
  initials = ["A", "H"],
}: {
  names: ReactNode;
  date: string;
  initials?: [string, string];
}) {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const button = useRef<HTMLButtonElement>(null);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => audio.current?.pause();
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      setPhase("open");
      return;
    }
    try {
      if (sessionStorage.getItem("wedding-invitation-opened")) {
        setPhase("open");
        return;
      }
    } catch {
      /* Thiệp vẫn mở được khi trình duyệt chặn lưu trữ. */
    }
    button.current?.focus();
  }, []);

  useEffect(() => {
    if (phase === "open") return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "opening") return;
    const timer = window.setTimeout(() => {
      setPhase("open");
      document.getElementById("couple-names")?.focus({ preventScroll: true });
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [phase]);

  function open() {
    if (phase !== "closed") return;
    audio.current ??= new Audio("/audio.mp3");
    void audio.current.play().catch((error: unknown) => {
      console.error("Không thể phát nhạc thiệp cưới.", error);
    });
    try {
      sessionStorage.setItem("wedding-invitation-opened", "true");
    } catch {
      /* Lưu trạng thái mở là tùy chọn. */
    }
    setPhase("opening");
  }

  if (phase === "open") return null;
  return (
    <div
      className={`invitation-cover invitation-cover-${phase}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") open();
        if (event.key === "Tab") {
          event.preventDefault();
          button.current?.focus();
        }
      }}
    >
      <div className="cover-door door-left" aria-hidden="true" />
      <div className="cover-door door-right" aria-hidden="true" />
      <div className="opening-content">
        <p className="opening-eyebrow">Thiệp mời cưới</p>
        <h2 id="opening-title" className="handwriting">
          {names}
        </h2>
        <span className="opening-seal" aria-hidden="true">
          {initials[0]}
          <Icon name="heart" size={19} />
          {initials[1]}
        </span>
        <p className="opening-date">{date}</p>
        <div className="opening-recipient">
          <p className="opening-label">Trân trọng kính mời</p>
          <p className="opening-guest">
            <GuestName />
          </p>
        </div>
        <button
          ref={button}
          type="button"
          className="open-invitation"
          onClick={open}
          disabled={phase === "opening"}
        >
          Mở thiệp
        </button>
      </div>
    </div>
  );
}
