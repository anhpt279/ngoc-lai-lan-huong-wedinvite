"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { readResponse, type Wish, type WishPage } from "@/lib/wishes";
import { isWeddingSide, wedding } from "@/lib/wedding";

function WishEditor({
  wish,
  onSave,
  onCancel,
}: {
  wish: Wish;
  onSave: (wish: Wish) => void;
  onCancel: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const side = fields.get("side");
    if (!isWeddingSide(side)) return;
    setBusy(true);
    setError("");
    try {
      const data = await fetch(`/api/admin/wishes/${wish._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"),
          message: fields.get("message"),
          side,
        }),
      }).then(readResponse<{ wish: Wish }>);
      onSave(data.wish);
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="admin-form" onSubmit={save}>
      <label htmlFor={`name-${wish._id}`}>
        Tên người gửi
        <input
          id={`name-${wish._id}`}
          name="name"
          defaultValue={wish.name}
          required
          maxLength={80}
          disabled={busy}
        />
      </label>
      <label htmlFor={`message-${wish._id}`}>
        Nội dung lời chúc
        <textarea
          id={`message-${wish._id}`}
          name="message"
          defaultValue={wish.message}
          required
          maxLength={1000}
          rows={5}
          disabled={busy}
        />
      </label>
      <label htmlFor={`side-${wish._id}`}>
        Trang gửi lời chúc
        <select
          id={`side-${wish._id}`}
          name="side"
          defaultValue={wish.side}
          disabled={busy}
        >
          <option value="nha-trai">Nhà trai</option>
          <option value="nha-gai">Nhà gái</option>
        </select>
      </label>
      {error && (
        <p className="feedback error" role="alert">
          {error}
        </p>
      )}
      <div className="admin-actions">
        <button type="submit" className="button primary" disabled={busy}>
          {busy ? "Đang lưu…" : "Lưu thay đổi"}
        </button>
        <button
          type="button"
          className="button secondary"
          disabled={busy}
          onClick={onCancel}
        >
          Hủy
        </button>
      </div>
    </form>
  );
}

function AdminWish({
  wish,
  onSave,
  onDelete,
}: {
  wish: Wish;
  onSave: (wish: Wish) => void;
  onDelete: (id: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function remove() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/wishes/${wish._id}`, {
        method: "DELETE",
      });
      if (!response.ok) await readResponse(response);
      onDelete(wish._id);
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <article className="admin-card">
      {editing ? (
        <WishEditor
          wish={wish}
          onCancel={() => setEditing(false)}
          onSave={(updated) => {
            onSave(updated);
            setEditing(false);
          }}
        />
      ) : (
        <>
          <div className="admin-card-heading">
            <h2>{wish.name}</h2>
            <time dateTime={wish.createdAt}>
              {new Date(wish.createdAt).toLocaleString("vi-VN", {
                timeZone: "Asia/Ho_Chi_Minh",
              })}
            </time>
          </div>
          <p>{wish.message}</p>
          <div className="admin-card-footer">
            <span className="admin-card-side">
              {wedding.sides[wish.side]?.label || wish.side}
              {wish.updatedAt ? " · Đã chỉnh sửa" : ""}
            </span>
            <div>
              <button
                className="text-button"
                onClick={() => {
                  setEditing(true);
                  setConfirmDelete(false);
                }}
              >
                Chỉnh sửa
              </button>
              <button
                className="text-button delete-button"
                onClick={() => setConfirmDelete(true)}
              >
                Xóa
              </button>
            </div>
          </div>
          {confirmDelete && (
            <div className="admin-confirm">
              <p>Xóa lời chúc của {wish.name}?</p>
              <div className="admin-actions">
                <button
                  className="button primary"
                  disabled={busy}
                  onClick={() => void remove()}
                >
                  {busy ? "Đang xóa…" : "Xác nhận xóa"}
                </button>
                <button
                  className="button secondary"
                  disabled={busy}
                  onClick={() => setConfirmDelete(false)}
                >
                  Giữ lại
                </button>
              </div>
            </div>
          )}
          {error && (
            <p className="feedback error" role="alert">
              {error}
            </p>
          )}
        </>
      )}
    </article>
  );
}

export function AdminDashboard() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");

  async function exportRsvps() {
    if (exporting) return;
    setExporting(true);
    setExportError("");
    try {
      const response = await fetch("/api/admin/rsvps/export", {
        cache: "no-store",
      });
      if (!response.ok) {
        const data: unknown = await response.json().catch(() => null);
        const message =
          data &&
          typeof data === "object" &&
          "error" in data &&
          typeof data.error === "string"
            ? data.error
            : "Chưa thể xuất danh sách xác nhận tham dự.";
        throw new Error(
          message,
        );
      }
      const file = await response.blob();
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = "danh-sach-tham-du.xls";
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNotice("Đã tải danh sách xác nhận tham dự.");
    } catch (error) {
      setExportError((error as Error).message);
    } finally {
      setExporting(false);
    }
  }

  const load = useCallback(async (next?: string) => {
    setBusy(true);
    setError("");
    try {
      const query = next ? `?cursor=${encodeURIComponent(next)}` : "";
      const data = await fetch(`/api/admin/wishes${query}`, {
        cache: "no-store",
      }).then(readResponse<WishPage>);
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
      setError((error as Error).message);
    } finally {
      setBusy(false);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  return (
    <main className="admin-shell" id="main">
      <header className="admin-header">
        <div>
          <span className="eyebrow">Tiến Anh & Thanh Hoa</span>
          <h1>Quản lý lời chúc</h1>
        </div>
        <div className="admin-actions">
          <button
            className="button secondary"
            disabled={exporting}
            onClick={() => void exportRsvps()}
          >
            {exporting ? "Đang xuất…" : "Xuất danh sách tham dự"}
          </button>
          <button
            className="button secondary"
            disabled={busy}
            onClick={() => {
              setNotice("");
              void load();
            }}
          >
            Làm mới
          </button>
          <Link href="/nha-trai" className="button primary">
            Xem thiệp cưới
          </Link>
        </div>
      </header>
      {notice && (
        <p className="admin-status" role="status">
          {notice}
        </p>
      )}
      {exportError && (
        <p className="feedback error" role="alert">
          {exportError}
        </p>
      )}
      {error && (
        <div className="empty-state" role="status">
          <p>{error}</p>
          <p>Điền MONGODB_URI trong môi trường chạy để mở quản lý lời chúc.</p>
          <button
            className="text-button"
            disabled={busy}
            onClick={() => void load(cursor || undefined)}
          >
            Thử lại
          </button>
        </div>
      )}
      {busy && wishes.length === 0 && (
        <p className="admin-status" role="status">
          Đang tải lời chúc…
        </p>
      )}
      {!busy && !error && wishes.length === 0 && (
        <p className="empty-state">
          Chưa có lời chúc. Lời chúc mới sẽ xuất hiện tại đây.
        </p>
      )}
      <div className="admin-list" aria-busy={busy}>
        {wishes.map((wish) => (
          <AdminWish
            key={wish._id}
            wish={wish}
            onSave={(updated) => {
              setWishes((previous) =>
                previous.map((item) =>
                  item._id === updated._id ? updated : item,
                ),
              );
              setNotice("Đã lưu thay đổi.");
            }}
            onDelete={(id) => {
              setWishes((previous) =>
                previous.filter((item) => item._id !== id),
              );
              setNotice("Đã xóa lời chúc.");
            }}
          />
        ))}
      </div>
      {cursor && !error && (
        <button
          className="button secondary admin-load-more"
          disabled={busy}
          onClick={() => void load(cursor)}
        >
          {busy ? "Đang tải…" : "Tải thêm lời chúc"}
        </button>
      )}
    </main>
  );
}
