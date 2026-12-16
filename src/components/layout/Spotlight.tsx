"use client";

import { useEffect, useRef } from "react";
import styles from "./Spotlight.module.css";

/** マウス位置に追従する淡い光（PC のみ。CSS 変数で位置を渡す） */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      ref.current?.style.setProperty("--x", `${e.clientX}px`);
      ref.current?.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return <div ref={ref} className={styles.spotlight} aria-hidden="true" />;
}
