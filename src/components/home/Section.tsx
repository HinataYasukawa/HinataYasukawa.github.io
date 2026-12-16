import styles from "./Section.module.css";

/** ホームの1セクション。スマホでは見出しが上部に固定される */
export function Section({
  id,
  title,
  showTitle = false,
  children,
}: {
  id?: string;
  title: string;
  /** PC でも見出しを表示する（左カラムにナビがないホーム以外のページ用） */
  showTitle?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={styles.section} aria-labelledby={id && `${id}-title`}>
      <h2 id={id && `${id}-title`} className={showTitle ? styles.visibleTitle : styles.title}>
        {title}
      </h2>
      {children}
    </section>
  );
}
