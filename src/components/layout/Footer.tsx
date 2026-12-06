import { site } from "@/data/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        &copy; {site.copyrightYear} {site.title}
      </p>
    </footer>
  );
}
