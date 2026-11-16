"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { readResponse, type Wish, type WishPage } from "@/lib/wishes";
import type { WeddingSide } from "@/lib/wedding";
import { Icon } from "./icon";

export function WishBook({ side }: { side: WeddingSide }) {
  const container = useRef<HTMLElement>(null);
  const requestId = useRef<string | null>(null);
  const mutationVersion = useRef(0);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [success, setSuccess] = useState(false);

  const load = useCallback(async (next?: string) => {
    const version = mutationVersion.current;
    setLoading(true);
    setLoadError("");
    try {
      const query = next ? `?cursor=${encodeURIComponent(next)}` : "";
      const data = await fetch(`/api/wishes${query}`, {
        cache: "no-store",
      }).then(readResponse<WishPage>);
      if (version !== mutationVersion.current) return;
      setWishes((previous) =>
        next
          ? [
              ...previous,
              ...data.wishes.filter(
                (wish) => !previous.some((item) => item._id === wish._id),
              ),
            ]
          : data.wishes,
      );
      setCursor(data.nextCursor);
    } catch (error) {
      if (version === mutationVersion.current)
        setLoadError((error as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          void load();
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    if (container.current) observer.observe(container.current);
    return () => observer.disconnect();
  }, [load]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setSending(true);
    setFeedback("");
    setSuccess(false);
    requestId.current ||= crypto.randomUUID();
    try {
      const data = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: requestId.current,
          name: fields.get("name"),
          message: fields.get("message"),
          side,
        }),
      }).then(readResponse<{ wish: Wish }>);
      mutationVersion.current += 1;
      setWishes((previous) => [
        data.wish,
        ...previous.filter((wish) => wish._id !== data.wish._id),
      ]);
      setLoadError("");
      setSuccess(true);
      setFeedback("Cảm ơn bạn! Lời chúc đã được gửi đến chúng mình.");
      requestId.current = null;
      form.reset();
    } catch (error) {
      setFeedback((error as Error).message);
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      className="wishes-section section"
      id="loi-chuc"
      ref={container}
      aria-labelledby="wishes-title"
    >
      <div className="section-heading">
        <span className="eyebrow">Gửi một chút yêu thương</span>
        <h2 id="wishes-title">
          Lời chúc <em>cho chúng mình</em>
        </h2>
        <p>Ngày vui sẽ trọn vẹn hơn với những lời yêu thương từ bạn.</p>
      </div>
      <div className="wish-layout">
        <form className="wish-form" onSubmit={submit}>
          <span className="form-heart">
            <Icon name="heart" size={25} />
          </span>
          <h3>Gửi lời chúc</h3>
          <label htmlFor="guest-name">Tên của bạn</label>
          <input
            id="guest-name"
            name="name"
            required
            maxLength={80}
            autoComplete="name"
            placeholder="Để chúng mình biết bạn là ai nhé"
            disabled={sending}
            onChange={() => {
              requestId.current = null;
            }}
          />
          <label htmlFor="guest-message">Lời nhắn yêu thương</label>
          <textarea
            id="guest-message"
            name="message"
            required
            maxLength={1000}
            rows={5}
            placeholder="Viết lời chúc của bạn tại đây…"
            disabled={sending}
            onChange={() => {
              requestId.current = null;
            }}
          />
          <button className="button primary" disabled={sending} type="submit">
            {sending ? "Đang gửi…" : "Gửi lời chúc"}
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
        <div className="wish-messages" aria-busy={loading}>
          <div className="messages-heading">
            <h3>Những lời yêu thương</h3>
            <Icon name="heart" size={20} />
          </div>
          {loading && wishes.length === 0 && (
            <p className="empty-state">Đang mở sổ lời chúc…</p>
          )}
          {!loading && !loadError && wishes.length === 0 && (
            <p className="empty-state">
              Một trang mới đang chờ lời chúc đầu tiên từ bạn.
            </p>
          )}
          {loadError && (
            <div className="empty-state">
              <p role="status">{loadError}</p>
              <button
                className="text-button"
                onClick={() => void load(cursor || undefined)}
              >
                Thử lại <Icon name="arrow" size={16} />
              </button>
            </div>
          )}
          <div className="message-list">
            {wishes.map((wish) => (
              <article className="wish-card" key={wish._id}>
                <p>{wish.message}</p>
                <div>
                  <span className="guest-avatar" aria-hidden="true">
                    {Array.from(wish.name)[0]?.toUpperCase()}
                  </span>
                  <strong>{wish.name}</strong>
                  <time dateTime={wish.createdAt}>
                    {new Date(wish.createdAt).toLocaleDateString("vi-VN", {
                      timeZone: "Asia/Ho_Chi_Minh",
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </time>
                </div>
              </article>
            ))}
          </div>
          {cursor && !loadError && (
            <button
              className="text-button"
              disabled={loading}
              onClick={() => void load(cursor)}
            >
              {loading ? "Đang tải…" : "Xem thêm lời chúc"}
              <Icon name="chevron" size={16} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
