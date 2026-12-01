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
}: {
  names: ReactNode;
  date: string;
  initials?: [string, string];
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
