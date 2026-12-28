import type { Metadata, Viewport } from "next";
import "@fontsource/noto-sans-kr/400.css";
import "@fontsource/noto-sans-kr/500.css";
import "@fontsource/noto-sans-kr/700.css";
import "@fontsource/noto-serif-kr/500.css";
import "./globals.css";
import { site } from "@/config/site";
import NoticePopup from "@/components/NoticePopup";

export const metadata: Metadata = {
  title: `${site.name} | 주거 · 상업 인테리어`,
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.slogan}`,
    description: site.description,
    type: "website",
    locale: "ko_KR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      {/* suppressHydrationWarning: ColorZilla 등 브라우저 확장이 주입하는 cz-shortcut-listen 같은
          속성 때문에 생기는 하이드레이션 경고를 무시합니다. 실제 코드 버그가 아닙니다. */}
      <body suppressHydrationWarning>
        {children}
        <NoticePopup />
      </body>
    </html>
  );
}
