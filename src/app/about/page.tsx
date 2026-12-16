import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";
import { Section } from "@/components/home/Section";

export const metadata: Metadata = {
  title: "自己紹介",
};

export default function AboutPage() {
  return (
    <Section showTitle title="自己紹介">
      <AboutContent />
    </Section>
  );
}
