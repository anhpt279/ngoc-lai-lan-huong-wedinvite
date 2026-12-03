"use client";

import { useEffect, useRef, useState } from "react";

const giftDecorations = [
  "desert_bloom_brown",
  "mahal_gold",
  "porcelain_v2_pink",
  "minimalism_red",
  "minimalism_purple",
  "minimalism_darkbrown",
  "double_phoenix_green",
];

type GiftBoxProps = {
  groomName: string;
  brideName: string;
  groomQr: string;
  brideQr: string;
  jp: boolean;
};

export function GiftBox({
  groomName,
  brideName,
  groomQr,
  brideQr,
  jp,
}: GiftBoxProps) {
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

  const openGift = () => {
    if (stage !== "closed") return;
    setStage("untying");
    timerRef.current = setTimeout(() => {
      setStage("opening");
      timerRef.current = setTimeout(() => {
        setStage("closed");
        dialogRef.current?.showModal();
      }, 850);
    }, 550);
  };

  const downloadQr = async (src: string, name: string) => {
    const response = await fetch(src);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `QR-${name}.jpg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const qrCards = [
    {
      title: `${jp ? "新郎" : "Chú Rể"} - ${groomName}`,
      src: groomQr,
      name: groomName,
      bank: "TPBANK",
      account: "20334804392",
      accountName: "PHAM TIEN ANH",
    },
    {
      title: `${jp ? "新婦" : "Cô Dâu"} - ${brideName}`,
      src: brideQr,
      name: brideName,
      bank: "TECHCOMBANK",
      account: "19036517274017",
      accountName: "NGUYEN THANH HOA",
    },
  ];

  return (
    <section className="gift-section" aria-labelledby="gift-title">
      <h2 id="gift-title">{jp ? "ご祝儀のご案内" : "Hộp Quà Mừng"}</h2>
      <button
        type="button"
        className={`gift-trigger${stage !== "closed" ? ` gift-trigger-${stage}` : ""}`}
        aria-label={jp ? "ご祝儀の案内を開く" : "Mở hộp mừng cưới"}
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
          <span className="gift-hint">{jp ? "タップして開く" : "Nhấn để mở"}</span>
        </span>
      </button>

      <dialog ref={dialogRef} className="gift-dialog">
        <div className="gift-modal">
          <div className="gift-modal-header">
            <h2>{jp ? "ご祝儀のご案内" : "Hộp Quà Mừng"}</h2>
            <button
              type="button"
              className="gift-close"
              aria-label={jp ? "閉じる" : "Đóng"}
              onClick={() => {
                if (timerRef.current) clearTimeout(timerRef.current);
                dialogRef.current?.close();
              }}
            >
              ×
            </button>
          </div>
          <div className="gift-qr-grid">
            {qrCards.map((card) => (
              <article className="gift-qr-card" key={card.title}>
                <h3>{card.title}</h3>
                <img
                  src={card.src}
                  alt={jp ? `${card.title}のQRコード` : `QR ${card.title}`}
                />
                <div className="gift-bank-info">
                  <p>{card.bank}</p>
                  <p>{card.account}</p>
                </div>
                <button
                  type="button"
                  onClick={() => downloadQr(card.src, card.name)}
                >
                  {jp ? "QRコードを保存" : "Lưu QR"}
                </button>
              </article>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="gift-dialog-backdrop"
          aria-label={jp ? "ご祝儀の案内を閉じる" : "Đóng hộp quà"}
          onClick={() => {
            if (timerRef.current) clearTimeout(timerRef.current);
            dialogRef.current?.close();
          }}
        />
      </dialog>
    </section>
  );
}
