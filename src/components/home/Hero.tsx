import { site, socialLinks } from "@/data/site";
import styles from "./Hero.module.css";

/** ホーム冒頭の名前・肩書き・ひとこと・SNS */
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-name">
      <p className={styles.role}>{site.role}</p>
      <h1 id="hero-name" className={styles.name}>
        {site.name}
      </h1>
      <p className={styles.tagline}>{site.tagline}</p>
      <ul className={styles.social} aria-label="SNS">
        {socialLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              {link.label} <span aria-hidden="true">↗</span>
              <span className="srOnly">（新しいタブで開きます）</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
