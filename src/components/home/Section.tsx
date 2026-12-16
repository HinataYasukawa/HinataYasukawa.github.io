import styles from "./Section.module.css";

/** ページの1セクション。スマホでは見出しがヘッダーの下に固定される */
export function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={styles.section} aria-labelledby={id && `${id}-title`}>
      <h2 id={id && `${id}-title`} className={styles.title}>
        {title}
      </h2>
      {children}
    </section>
  );
}
