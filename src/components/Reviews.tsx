import { reviews, showPlaceholders } from "@/content/site";
import s from "./Sections.module.css";

// Hidden until there is at least one real review in src/content/site.ts.
export function Reviews() {
  const review =
    reviews[0] ??
    (showPlaceholders
      ? {
          quote: "[A real customer review goes here. Two or three sentences about the job and how it was handled.]",
          name: "[Customer name]",
          suburb: "[Suburb]",
        }
      : undefined);
  if (!review) return null;
  return (
    <section className={s.review} aria-label="What customers say">
      <figure className={s.reviewInner}>
        <blockquote className={s.quote}>“{review.quote}”</blockquote>
        <figcaption className={s.cite}>
          {review.name}, {review.suburb}
        </figcaption>
      </figure>
    </section>
  );
}
