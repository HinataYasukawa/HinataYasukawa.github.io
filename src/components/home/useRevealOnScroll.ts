"use client";

import { useEffect, useRef } from "react";

/**
 * 画面外にある要素を、スクロールで画面に入ったときにフェードインさせる。
 *
 * 要素を隠すのはクライアントで実行できたとき（かつ読み込み時に画面外にあるとき）だけなので、
 * JavaScript が動かない・遅い場合や IntersectionObserver 非対応の場合は普通に表示される。
 * 見た目は data-reveal 属性（"hidden" → "shown"）に対する CSS で付ける。
 */
export function useRevealOnScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // 読み込み時点で既に画面内にある要素はそのまま表示する（ちらつき防止）
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    el.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  return ref;
}
