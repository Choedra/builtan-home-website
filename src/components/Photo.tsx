import Image from "next/image";
import styles from "./Photo.module.css";

type Props = {
  src?: string;
  alt: string;
  placeholder: string; // shown until a real photo is added
  ratio: string; // e.g. "4 / 5"
  sizes: string;
  priority?: boolean;
  tone?: "dark" | "mid";
  align?: "center" | "start" | "end"; // where the placeholder label sits
  className?: string;
};

// Shows a real photo when one is set, otherwise a labelled placeholder of the same shape.
export function Photo({ src, alt, placeholder, ratio, sizes, priority, tone = "dark", align = "center", className }: Props) {
  return (
    <div className={`${styles.frame} ${className ?? ""}`} style={{ aspectRatio: ratio }} data-tone={tone} data-align={align}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={styles.image} />
      ) : (
        <span className={styles.placeholder}>{placeholder}</span>
      )}
    </div>
  );
}
