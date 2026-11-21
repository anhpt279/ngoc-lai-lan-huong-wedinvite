"use client";

import { useRef, useState, type FormEvent } from "react";
import { isWeddingSide, type WeddingSide } from "@/lib/wedding";
import { readResponse } from "@/lib/wishes";
import { Icon } from "./icon";

const bridePickup = "CMC 11 Duy Tân - Cầu Giấy";
const groomPickups = ["HUD Thanh Xuân", "Vinhomes West Point Đỗ Đức Dục"];

export function RsvpForm({ side: initialSide }: { side: WeddingSide }) {
  const [name, setName] = useState("");
  const [side, setSide] = useState(initialSide);
  const [attending, setAttending] = useState(true);
  const [guestCount, setGuestCount] = useState(1);
  const [travelWithParty, setTravelWithParty] = useState(false);
  const [pickupLocation, setPickupLocation] = useState(
    initialSide === "nha-gai" ? bridePickup : groomPickups[0],
  );
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [success, setSuccess] = useState(false);
  const requestId = useRef<string | null>(null);

  function changeSide(nextSide: WeddingSide) {
    setSide(nextSide);
    setPickupLocation(nextSide === "nha-gai" ? bridePickup : groomPickups[0]);
    requestId.current = null;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setFeedback("");
    setSuccess(false);
    requestId.current ||= crypto.randomUUID();
    try {
      await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: requestId.current,
          name,
          attending,
          guestCount: attending ? guestCount : 0,
          side,
          travelWithParty: attending && travelWithParty,
          pickupLocation: attending && travelWithParty ? pickupLocation : null,
        }),
      }).then(readResponse<{ success: boolean }>);
      setSuccess(true);
      setFeedback("Cảm ơn bạn đã phản hồi. Chúng mình đã lưu xác nhận!");
      setName("");
      requestId.current = null;
    } catch (error) {
      setFeedback((error as Error).message);
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      className="rsvp-section section"
      id="tham-du"
      aria-labelledby="rsvp-title"
    >
      <div className="section-heading">
        <span className="eyebrow">Ngày vui của chúng mình</span>
        <h2 id="rsvp-title">Tham dự cùng chúng mình</h2>
        <p>Bạn vui lòng xác nhận để chúng mình chuẩn bị chu đáo hơn nhé.</p>
      </div>
      <form className="wish-form rsvp-form" onSubmit={submit}>
        <span className="form-heart" aria-hidden="true">
          <Icon name="heart" size={25} />
        </span>
        <h3>Xác nhận tham dự</h3>
        <label htmlFor="rsvp-name">Tên khách mời</label>
        <input
          id="rsvp-name"
          name="name"
          autoComplete="name"
          maxLength={80}
          required
          value={name}
          disabled={sending}
          placeholder="Tên của bạn"
          onChange={(event) => {
            setName(event.target.value);
            requestId.current = null;
          }}
        />
        <label htmlFor="rsvp-side">Bạn là khách mời của</label>
        <select
          id="rsvp-side"
          value={side}
          disabled={sending}
          onChange={(event) => {
            if (isWeddingSide(event.target.value))
              changeSide(event.target.value);
          }}
        >
          <option value="nha-trai">Nhà trai</option>
          <option value="nha-gai">Nhà gái</option>
        </select>

        <fieldset className="rsvp-choice">
          <legend>Bạn có tham dự không?</legend>
          <div className="rsvp-options">
            <label>
              <input
                type="radio"
                name="attending"
                checked={attending}
                disabled={sending}
                onChange={() => {
                  setAttending(true);
                  requestId.current = null;
                }}
              />
              Có, mình sẽ tham dự
            </label>
            <label>
              <input
                type="radio"
                name="attending"
                checked={!attending}
                disabled={sending}
                onChange={() => {
                  setAttending(false);
                  setTravelWithParty(false);
                  requestId.current = null;
                }}
              />
              Tiếc quá, mình bận mất rồi !
            </label>
          </div>
        </fieldset>

        {attending && (
          <>
            <label htmlFor="rsvp-count">Số người tham dự (tính cả bạn)</label>
            <input
              id="rsvp-count"
              type="number"
              min={1}
              max={50}
              step={1}
              required
              value={guestCount}
              disabled={sending}
              onChange={(event) => {
                setGuestCount(Number(event.target.value));
                requestId.current = null;
              }}
            />
            <label className="rsvp-travel">
              <input
                type="checkbox"
                checked={travelWithParty}
                disabled={sending}
                onChange={(event) => {
                  setTravelWithParty(event.target.checked);
                  requestId.current = null;
                }}
              />
              Di chuyển cùng đoàn
            </label>
            {travelWithParty && (
              <>
                <label htmlFor="rsvp-pickup">Điểm đón</label>
                <select
                  id="rsvp-pickup"
                  value={pickupLocation}
                  disabled={sending}
                  onChange={(event) => {
                    setPickupLocation(event.target.value);
                    requestId.current = null;
                  }}
                >
                  {(side === "nha-gai" ? [bridePickup] : groomPickups).map(
                    (location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ),
                  )}
                </select>
              </>
            )}
          </>
        )}

        <button className="button primary" disabled={sending} type="submit">
          {sending ? "Đang lưu…" : "Gửi xác nhận"}
          <Icon name="send" size={17} />
        </button>
        {feedback && (
          <p
            className={`feedback ${success ? "success" : "error"}`}
            role="status"
          >
            {feedback}
          </p>
        )}
      </form>
    </section>
  );
}
