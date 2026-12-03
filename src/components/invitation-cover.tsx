"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icon";
import { GuestName } from "./guest-personalization";
import {
  isAutoplayBlockedError,
  pauseWeddingMusic,
  playWeddingMusic,
} from "@/lib/wedding-music";
import { INVITATION_OPENED_KEY } from "@/lib/invitation-state";

export function InvitationCover({
  names,
  date,
  initials = ["A", "H"],
  jp = false,
}: {
  names: ReactNode;
  date: string;
  initials?: [string, string];
  jp?: boolean;
}) {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    return () => pauseWeddingMusic();
  }, []);

  useEffect(() => {
    let alreadyOpened = false;
    try {
      alreadyOpened =
        sessionStorage.getItem(INVITATION_OPENED_KEY) === "true";
    } catch (error) {
      console.error("Không thể đọc trạng thái mở thiệp.", error);
    }

    if (alreadyOpened) {
      setPhase("open");
      void playWeddingMusic().catch((error: unknown) => {
        if (!isAutoplayBlockedError(error)) {
          console.error("Không thể tự phát nhạc thiệp cưới.", error);
        }
      });
      return;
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
    void playWeddingMusic().catch((error: unknown) => {
      if (!isAutoplayBlockedError(error)) {
        console.error("Không thể phát nhạc thiệp cưới.", error);
      }
    });
    try {
      sessionStorage.setItem(INVITATION_OPENED_KEY, "true");
    } catch (error) {
      console.error("Không thể lưu trạng thái mở thiệp.", error);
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
        <p className="opening-eyebrow">{jp ? "結婚式へのご招待" : "Thiệp mời cưới"}</p>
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
          <p className="opening-label">
            {jp ? "謹んでご招待申し上げます" : "Trân trọng kính mời"}
          </p>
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
          {jp ? "招待状を開く" : "Mở thiệp"}
        </button>
      </div>
    </div>
  );
}
