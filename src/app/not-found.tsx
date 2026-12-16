import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/home/Section";

export const metadata: Metadata = {
  title: "ページが見つかりません",
};

export default function NotFound() {
  return (
    <Section showTitle title="ページが見つかりません">
      <p>
        申し訳ございません。お探しのページは存在しないか、移動した可能性があります。
        制作物は <a href="https://github.com/HinataYasukawa/">GitHub</a> にも置いてありますので、よろしければご覧ください。
      </p>
      <p>
        <Link href="/" className="arrowLink">
          ホームへ戻る <span aria-hidden="true">→</span>
        </Link>
      </p>
    </Section>
  );
}
