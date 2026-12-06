import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "作成プロダクト",
};

export default function ProjectsPage() {
  return (
    <>
      <h2>作成プロダクト</h2>
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
      <p>これからもいろいろなプロジェクトを追加する予定です。お楽しみに！</p>
    </>
  );
}
