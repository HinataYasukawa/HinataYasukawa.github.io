"use client";

import styles from "./Section.module.css";
import { useRevealOnScroll } from "./useRevealOnScroll";

/** ページの1セクション。スマホでは見出しがヘッダーの下に固定される。画面に入るとフェードインする */
export function Section({
  id,
  title,
  as: Heading = "h2",
  children,
}: {
  id?: string;
  title: string;
  /** 見出しのレベル。ホーム以外のページではページタイトルとして h1 を使う */
  as?: "h1" | "h2";
  children: React.ReactNode;
}) {
  const ref = useRevealOnScroll<HTMLElement>();

  return (
    <section ref={ref} id={id} className={styles.section} aria-labelledby={id && `${id}-title`}>
      <Heading id={id && `${id}-title`} className={styles.title}>
        {title}
      </Heading>
      {children}
    </section>
  );
}
