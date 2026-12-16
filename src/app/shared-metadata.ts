import type { Metadata } from "next";
import { site } from "@/data/site";

/** サイトの公開URL（metadataBase・sitemap・robots で共通に使う） */
export const siteUrl = "https://hinatayasukawa.github.io";

/**
 * 各ページで共通の Open Graph 設定。
 * ページ側で openGraph を指定すると layout の設定は丸ごと上書きされるため、これを展開して使う。
 */
export const baseOpenGraph = {
  type: "website",
  siteName: site.title,
  locale: "ja_JP",
  images: [{ url: "/images/profile-icon.jpg", width: 400, height: 400, alt: site.name }],
} satisfies Metadata["openGraph"];

type PageMetadataInput = {
  /** ページタイトル（テンプレートで「| やまいポートフォリオ」が付く） */
  title: string;
  description: string;
  /** 末尾スラッシュ付きのパス（例: "/about/"） */
  path: string;
};

/** ページごとの title・description・canonical・OGP・Twitter カードをまとめて作る */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${site.title}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, title: fullTitle, description, url: path },
    twitter: { card: "summary", title: fullTitle, description },
  };
}
