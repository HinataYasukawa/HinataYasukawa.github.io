"use client";

import { useEffect, useSyncExternalStore } from "react";
import { applyThemeColor, THEME_STORAGE_KEY } from "./theme";
import styles from "./ThemeToggle.module.css";

type Theme = "light" | "dark";

const lightQuery = "(prefers-color-scheme: light)";

// 今の配色：閲覧者の選択（html[data-theme]）があればそれ、なければ OS の設定
function getTheme(): Theme {
  const selected = document.documentElement.dataset.theme;
  if (selected === "light" || selected === "dark") return selected;
  return window.matchMedia(lightQuery).matches ? "light" : "dark";
}

// サーバー側（静的書き出し）では配色が分からないので null（中立の表示）にする
function getServerTheme(): Theme | null {
  return null;
}

// data-theme の変更と OS の設定の変更を監視する
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const media = window.matchMedia(lightQuery);
  media.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
  };
}

type Props = {
  className?: string;
};

export function ThemeToggle({ className }: Props) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);

  // 閲覧者がテーマを選んでいるときだけ、アドレスバーの色もそれに合わせる（未選択なら media による OS 追従のまま）
  useEffect(() => {
    const selected = document.documentElement.dataset.theme;
    if (selected === "light" || selected === "dark") applyThemeColor(selected);
  }, [theme]);

  const next: Theme = theme === "light" ? "dark" : "light";

  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // 保存できない環境（プライベートモードなど）では、このページを開いている間だけ切り替える
    }
  };

  const label =
    theme === null ? "テーマを切り替える" : next === "light" ? "ライトテーマに切り替える" : "ダークテーマに切り替える";

  return (
    <button
      type="button"
      className={[styles.button, className].filter(Boolean).join(" ")}
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      {/* 切り替え先を表すアイコン（ダーク表示中は太陽、ライト表示中は月）。配色が分かるまでは何も描かない */}
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {theme === "dark" && (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </>
        )}
        {theme === "light" && <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />}
      </svg>
    </button>
  );
}
