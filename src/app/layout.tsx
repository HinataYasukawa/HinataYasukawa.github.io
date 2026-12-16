import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { SiteShell } from "@/components/layout/SiteShell";
import { Spotlight } from "@/components/layout/Spotlight";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: `%s | ${site.title}`,
    default: site.title,
  },
  description: site.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        <Spotlight />
        <SiteShell>
          <main>{children}</main>
          <Footer />
        </SiteShell>
      </body>
    </html>
  );
}
