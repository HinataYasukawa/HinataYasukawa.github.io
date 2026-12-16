import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";
import { Section } from "@/components/home/Section";
import { pageMetadata } from "@/app/shared-metadata";

export const metadata: Metadata = pageMetadata({
  title: "自己紹介",
  description: "安川陽大の自己紹介です。静岡大学情報学部情報科学科の学生で、プログラミング・読書・ゲームが好きです。",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <Section as="h1" title="自己紹介">
      <AboutContent />
    </Section>
  );
}
