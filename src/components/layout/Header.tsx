"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, site, socialLinks } from "@/data/site";
import styles from "./Header.module.css";

/** ホームで画面内に表示されているセクションの id を返す */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      // 画面の上から 30%〜50% の帯に入ったセクションを「表示中」とみなす
      { rootMargin: "-30% 0px -50% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

export function Header() {
  const isHome = usePathname() === "/";
  const active = useActiveSection(isHome);

  return (
    <header className={styles.header}>
      <div>
        <h1 className={styles.name}>
          <Link href="/">{site.name}</Link>
        </h1>
        <p className={styles.role}>{site.role}</p>
        <p className={styles.tagline}>{site.tagline}</p>

        {!isHome && (
          <p className={styles.back}>
            <Link href="/">
              <span aria-hidden="true">←</span> ホームへ戻る
            </Link>
          </p>
        )}

        <nav className={styles.nav} aria-label="ページ内ナビゲーション">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  className={styles.navLink}
                  aria-current={active === item.id ? "location" : undefined}
                >
                  <span className={styles.navIndicator} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul className={styles.social} aria-label="SNS">
        {socialLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
