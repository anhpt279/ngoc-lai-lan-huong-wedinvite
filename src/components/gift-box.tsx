"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding";

const giftDecorations = [
  "desert_bloom_brown",
  "mahal_gold",
  "porcelain_v2_pink",
  "minimalism_red",
  "minimalism_purple",
  "minimalism_darkbrown",
  "double_phoenix_green",
];

export function GiftBox() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [stage, setStage] = useState<"closed" | "untying" | "opening">(
    "closed",
  );

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  function closeGift() {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    dialogRef.current?.close();
  }

  function openGift() {
    if (stage !== "closed") return;
    setStage("untying");
    timerRef.current = setTimeout(() => {
      setStage("opening");
      timerRef.current = setTimeout(() => {
        setStage("closed");
        dialogRef.current?.showModal();
      }, 850);
    }, 550);
  }

  const qrCards = [
    {
      title: `Chú rể · ${wedding.groom.shortName}`,
      name: wedding.groom.shortName,
      image: wedding.giftQrCodes.groom,
    },
    {
      title: `Cô dâu · ${wedding.bride.shortName}`,
      name: wedding.bride.shortName,
      image: wedding.giftQrCodes.bride,
    },
  ];

  return (
    <section className="gift-section" aria-labelledby="gift-title">
      <h2 id="gift-title">Hộp quà mừng</h2>
      <button
        type="button"
        className={`gift-trigger${stage !== "closed" ? ` gift-trigger-${stage}` : ""}`}
        aria-label="Mở hộp mừng cưới"
        aria-busy={stage !== "closed"}
        disabled={stage !== "closed"}
        onClick={openGift}
      >
        <span className="gift-scene" aria-hidden="true">
          <span className="gift-sparkle gift-sparkle-one">✦</span>
          <span className="gift-sparkle gift-sparkle-two">✦</span>
          <span className="gift-sparkle gift-sparkle-three">✦</span>
          <span className="gift-sparkle gift-sparkle-four">✦</span>
          <span className="gift-confetti-burst">
            {Array.from({ length: 8 }, (_, index) => (
              <span
                className={`gift-confetti-piece gift-confetti-piece-${index + 1}`}
                key={index}
              />
            ))}
          </span>
          <span className="gift-art">
            <span className="gift-shadow" />
            {giftDecorations.map((decoration, index) => (
              <img
                alt=""
                className={`gift-decoration gift-decoration-${index + 1}`}
                decoding="async"
                key={decoration}
                loading="lazy"
                src={`/images/giftbox/mini/${decoration}.webp`}
              />
            ))}
            <img
              alt=""
              className="gift-main-image"
              decoding="async"
              loading="lazy"
              src="/images/giftbox/song_hy_red.webp"
            />
          </span>
          <span className="gift-hint">Nhấn để mở</span>
        </span>
      </button>

      <dialog ref={dialogRef} className="gift-dialog">
        <div className="gift-modal">
          <div className="gift-modal-header">
            <h2>Hộp quà mừng</h2>
            <button
              type="button"
              className="gift-close"
              aria-label="Đóng"
              onClick={closeGift}
            >
              ×
            </button>
          </div>
          <div className="gift-qr-grid">
            {qrCards.map((card) => (
              <article className="gift-qr-card" key={card.title}>
                <h3>{card.title}</h3>
                <div className="gift-qr-image-frame">
                  <Image
                    src={card.image}
                    alt={`Mã QR mừng cưới ${card.title}`}
                    sizes="(max-width: 500px) 42vw, 210px"
                  />
                </div>
                <a
                  className="gift-download"
                  href={card.image.src}
                  download={`QR-${card.name}.png`}
                >
                  Lưu QR
                </a>
              </article>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="gift-dialog-backdrop"
          aria-label="Đóng hộp quà"
          onClick={closeGift}
        />
      </dialog>
    </section>
  );
}
