import Image from "next/image";
import type { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

export function ProjectCard({
  project,
  as: Heading = "h3",
}: {
  project: Project;
  as?: "h2" | "h3";
}) {
  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <Heading className={styles.title}>{project.title}</Heading>
        {project.description.map((line, i) => (
          <p key={i} className={styles.description}>
            {line}
          </p>
        ))}
        {project.tags && (
          <ul className={styles.tags} aria-label="使用技術">
            {project.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
      {project.image && (
        <Image
          className={styles.image}
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(min-width: 640px) 200px, 100vw"
        />
      )}
    </article>
  );
}
