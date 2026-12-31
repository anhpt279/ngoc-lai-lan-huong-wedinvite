import Link from "next/link";

export default function NotFound() {
  return (
    <main className="error-page" id="main">
      <span className="eyebrow">Ngọc Lai & Lan Hương</span>
      <h1>Thiệp mời ở đây nhé.</h1>
      <p>Đường dẫn bạn vừa mở chưa có nội dung.</p>
      <Link className="button primary" href="/nha-trai">
        Mở thiệp mời
      </Link>
    </main>
  );
}
