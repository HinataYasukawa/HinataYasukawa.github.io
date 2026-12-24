import type { Metadata } from "next";
import { Section } from "@/components/home/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/app/shared-metadata";

export const metadata: Metadata = pageMetadata({
  title: "作成プロダクト",
  description: "安川陽大がこれまでに作成したプロダクトの一覧です。",
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <Section as="h1" title="作成プロダクト">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} as="h2" />
      ))}
      <p>これからもいろいろなプロジェクトを追加する予定です。お楽しみに！</p>
    </Section>
  );
}
