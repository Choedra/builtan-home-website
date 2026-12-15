import { Photo } from "./Photo";
import { TapeMeasure } from "./TapeMeasure";
import { business, heroPhoto, telHref } from "@/content/site";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 className={`display ${styles.title}`}>
            <span className={styles.line}>
              <span className={styles.mark}>Built with</span> precision.
            </span>{" "}
            <span className={styles.line}>Maintained</span>{" "}
            <span className={styles.line}>
              with <span className={styles.mark}>care.</span>
            </span>
          </h1>
          <p className={styles.lede}>
            Carpentry, roofing, painting, tiling, paving and the small repairs in between, for homes across Perth.
          </p>
          <div className={styles.ctas}>
            <a href="#contact" className={styles.primary}>
              Get a quote
            </a>
            {telHref && (
              <a href={telHref} className={styles.secondary}>
                Call {business.phone}
              </a>
            )}
          </div>
        </div>
        <div className={styles.media}>
          <Photo
            src={heroPhoto}
            alt="A finished Builtan Home job in Perth"
            placeholder="Hero photo of a finished Builtan job"
            ratio="4 / 5"
            sizes="(max-width: 899px) 100vw, 40vw"
            priority
            className={styles.photo}
          />
        </div>
      </div>
      <TapeMeasure />
    </section>
  );
}
