import type { MetadataRoute } from "next";
import { navItems } from "@/data/site";
import { siteUrl } from "./shared-metadata";

// 静的エクスポートで out/sitemap.xml として書き出す
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return navItems.map((item) => ({
    url: new URL(item.href, siteUrl).toString(),
  }));
}
