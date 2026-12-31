import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/lora";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ngọc Lai & Lan Hương · Thiệp mời lễ cưới",
    template: "%s · Ngọc Lai & Lan Hương",
  },
  description:
    "Trân trọng kính mời bạn chung vui trong lễ thành hôn của Ngọc Lai và Lan Hương, ngày 17 tháng 01 năm 2027.",
  openGraph: {
    title: "Ngọc Lai & Lan Hương · Lễ thành hôn",
    description: "Trân trọng kính mời bạn đến chung vui · 17.01.2027",
    locale: "vi_VN",
    type: "website",
    siteName: "Ngọc Lai & Lan Hương",
  },
  twitter: { card: "summary", title: "Ngọc Lai & Lan Hương · 17.01.2027" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#17372e",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <a className="skip-link" id="skip-link" href="#main">
          Đến nội dung chính
        </a>
        {children}
      </body>
    </html>
  );
}
