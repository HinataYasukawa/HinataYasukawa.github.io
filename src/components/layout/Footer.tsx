import { site, socialLinks } from "@/data/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <ul className={styles.links} aria-label="外部リンク">
        {socialLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label} <span aria-hidden="true">↗</span>
              <span className="srOnly">（新しいタブで開きます）</span>
            </a>
          </li>
        ))}
      </ul>
      <p>
        Next.js で作成し、GitHub Pages で公開しています。
        <br />
        &copy; {site.copyrightYear} {site.title}
      </p>
    </footer>
  );
}
