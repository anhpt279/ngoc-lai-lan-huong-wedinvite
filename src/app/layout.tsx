import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/lora";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./globals.css";
import { INVITATION_OPENED_KEY } from "@/lib/invitation-state";
import { DocumentLanguage } from "@/components/document-language";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tiến Anh & Thanh Hoa · Thiệp mời lễ cưới",
    template: "%s · Tiến Anh & Thanh Hoa",
  },
  description:
    "Trân trọng kính mời bạn chung vui trong ngày cưới của Phạm Tiến Anh và Nguyễn Thanh Hoa, ngày 12 tháng 12 năm 2026.",
  openGraph: {
    title: "Tiến Anh & Thanh Hoa · Chúng mình sắp cưới",
    description: "Thương mời bạn đến chung vui · 12.12.2026",
    locale: "vi_VN",
    type: "website",
    siteName: "Tiến Anh & Thanh Hoa",
  },
  twitter: { card: "summary", title: "Tiến Anh & Thanh Hoa · 12.12.2026" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbf7f1",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.lang =
              new URLSearchParams(location.search).get("jp") === "true" ? "ja" : "vi";
            try {
              if (sessionStorage.getItem(${JSON.stringify(INVITATION_OPENED_KEY)}) === "true") {
                document.documentElement.dataset.invitationOpened = "true";
              }
            } catch {}`,
          }}
        />
      </head>
      <body>
        <Suspense fallback={null}>
          <DocumentLanguage />
        </Suspense>
        <a className="skip-link" id="skip-link" href="#main">
          Đến nội dung chính
        </a>
        {children}
      </body>
    </html>
  );
}
