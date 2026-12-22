import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Spotlight } from "@/components/layout/Spotlight";
import { themeInitScript } from "@/components/layout/theme";
import { site } from "@/data/site";
import { baseOpenGraph, siteUrl } from "./shared-metadata";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: `%s | ${site.title}`,
    default: site.title,
  },
  description: site.description,
  metadataBase: new URL(siteUrl),
  openGraph: {
    ...baseOpenGraph,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
  },
};

// アドレスバーの色を globals.css の --color-bg（ライト／ダーク）に合わせる
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        {/* 保存済みのテーマを描画前に適用して、読み込み時のちらつきを防ぐ */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main-content" className="skipLink">
          本文へスキップ
        </a>
        <Spotlight />
        <Header />
        <div id="wrapper">
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
