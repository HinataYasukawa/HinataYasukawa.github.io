import type { MetadataRoute } from "next";
import { siteUrl } from "./shared-metadata";

// 静的エクスポートで out/robots.txt として書き出す
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
