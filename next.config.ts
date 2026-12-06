import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages で配信するため静的HTMLとして書き出す（`next build` → out/）
  output: "export",
  // /about → /about/index.html として出力し、直接アクセス時の404を防ぐ
  trailingSlash: true,
  images: {
    // 静的エクスポートでは画像最適化サーバーが使えないため無効化
    unoptimized: true,
  },
};

export default nextConfig;
