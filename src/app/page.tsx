import type { Metadata } from "next";
import Link from "next/link";
import { AboutContent } from "@/components/about/AboutContent";
import { Hero } from "@/components/home/Hero";
import { Section } from "@/components/home/Section";
import { SkillList } from "@/components/home/SkillList";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { pageMetadata, siteUrl } from "@/app/shared-metadata";
import { site, socialLinks } from "@/data/site";

export const metadata: Metadata = pageMetadata({
  title: "ホーム",
  description: site.description,
  path: "/",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: site.title,
      url: `${siteUrl}/`,
      description: site.description,
      inLanguage: "ja",
    },
    {
      "@type": "Person",
      name: site.name,
      url: `${siteUrl}/`,
      image: `${siteUrl}/images/profile-icon.jpg`,
      sameAs: socialLinks.map((link) => link.href),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />

      <Section id="about" title="自己紹介">
        <AboutContent />
      </Section>

      <Section id="skills" title="スキル">
        <SkillList />
      </Section>

      <Section id="activity" title="最近の活動">
        <p>
          現在、Q-dog適性テストアプリを開発しています。
          GoとReactを使用し、バックエンドとフロントエンドの連携を学んでいます。
        </p>
      </Section>

      <Section id="projects" title="作成プロダクト">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
        <p>
          <Link href="/projects/" className="arrowLink">
            作成プロダクトの一覧を見る <span aria-hidden="true">→</span>
          </Link>
        </p>
      </Section>
    </>
  );
}
