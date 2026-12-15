import { business, hasProject, telHref } from "@/content/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.wordmark} translate="no">
              {business.name}
            </span>
            <span className={styles.tagline}>{business.tagline}</span>
          </div>
          <div className={styles.columns}>
            <nav aria-label="Footer">
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#process">How a job runs</a>
              {hasProject && <a href="#projects">Our work</a>}
              <a href="#contact">Get a quote</a>
            </nav>
            <div>
              {telHref && <a href={telHref}>{business.phone}</a>}
              {business.email && <a href={`mailto:${business.email}`}>{business.email}</a>}
              <span>{business.location}</span>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>
            © 2026 {business.legalName}
            {business.abn ? `. ABN ${business.abn}` : ""}
          </span>
          <span>builtan.com.au</span>
        </div>
      </div>
    </footer>
  );
}
