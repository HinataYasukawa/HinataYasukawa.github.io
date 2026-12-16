import type { Metadata } from "next";
import Link from "next/link";
import { AboutContent } from "@/components/about/AboutContent";
import { Hero } from "@/components/home/Hero";
import { Section } from "@/components/home/Section";
import { SkillList } from "@/components/home/SkillList";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/app/shared-metadata";
import { site } from "@/data/site";

export const metadata: Metadata = pageMetadata({
  title: "ホーム",
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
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
