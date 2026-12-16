"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ProfileIcon } from "@/components/about/ProfileIcon";
import { navItems, sectionItems, site, socialLinks } from "@/data/site";
import styles from "./Sidebar.module.css";

/** ホームで画面内に表示されているセクションの id を返す */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const sections = sectionItems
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

/**
 * プロフィールカード型のサイドバー。
 * PC では左に固定表示、スマホではヘッダーのボタンで開閉する引き出しになる。
 */
export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const active = useActiveSection(pathname === "/");

  return (
    <>
      <div
        className={styles.overlay}
        data-open={open}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside id="sidebar" className={styles.sidebar} data-open={open} aria-label="プロフィール">
        <div className={styles.profile}>
          <ProfileIcon className={styles.icon} sizes="72px" />
          <div>
            <p className={styles.name}>{site.name}</p>
            <p className={styles.role}>{site.role}</p>
          </div>
        </div>
        <p className={styles.tagline}>{site.tagline}</p>

        {/* スマホの引き出しでは、ヘッダーに出せないページリンクをここに表示 */}
        <nav className={styles.pageNav} aria-label="メインナビゲーション">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.pageLink}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.sectionNav} aria-label="ホームのセクション">
          <p className={styles.navHeading}>ホームの目次</p>
          <ul>
            {sectionItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  className={styles.sectionLink}
                  aria-current={active === item.id ? "location" : undefined}
                  onClick={onClose}
                >
                  <span className={styles.indicator} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className={styles.social} aria-label="SNS">
          {socialLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
