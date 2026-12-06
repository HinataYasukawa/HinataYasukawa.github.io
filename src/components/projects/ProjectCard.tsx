import Image from "next/image";
import type { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={styles.card}>
      <h3>{project.title}</h3>
      <p>
        {project.description.map((line, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {line}
          </span>
        ))}
      </p>
      {project.image && (
        <Image
          className={styles.image}
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(max-width: 800px) 100vw, 600px"
        />
      )}
    </article>
  );
}
