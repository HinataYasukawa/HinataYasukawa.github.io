import { site } from "@/data/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Next.js で作成し、GitHub Pages で公開しています。
        <br />
        &copy; {site.copyrightYear} {site.title}
      </p>
    </footer>
  );
}
