import type { Metadata } from "next";
import { Section } from "@/components/home/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "作成プロダクト",
};

export default function ProjectsPage() {
  return (
    <Section showTitle title="作成プロダクト">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
      <p>これからもいろいろなプロジェクトを追加する予定です。お楽しみに！</p>
    </Section>
  );
}
