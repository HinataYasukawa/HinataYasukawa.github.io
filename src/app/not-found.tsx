import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/home/Section";
import { socialLinks } from "@/data/site";

export const metadata: Metadata = {
  title: "ページが見つかりません",
  robots: { index: false, follow: false },
};

const github = socialLinks.find((link) => link.label === "GitHub");

export default function NotFound() {
  return (
    <Section as="h1" title="ページが見つかりません">
      <p>
        申し訳ございません。お探しのページは存在しないか、移動した可能性があります。
        制作物は {github ? <a href={github.href}>{github.label}</a> : "GitHub"} にも置いてありますので、よろしければご覧ください。
      </p>
      <p>
        <Link href="/" className="arrowLink">
          ホームへ戻る <span aria-hidden="true">→</span>
        </Link>
      </p>
    </Section>
  );
}
