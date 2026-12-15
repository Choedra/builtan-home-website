"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./TapeMeasure.module.css";

// The brand is printed where the 70 would be, like the maker's name on a real tape.
const BRAND_AT = 7;
const marks = Array.from({ length: 32 }, (_, i) => (i === 0 || i === BRAND_AT ? "" : String(i * 10)));

// The page's one automatic animation: the blade slides out from the right edge,
// carrying its hook to the left. It waits until the tape is on screen, so people
// who arrive with it below the fold still see it happen. Decorative only.
export function TapeMeasure() {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.track} data-state={play ? "play" : "waiting"} aria-hidden="true">
      {/* Without JavaScript the tape simply shows, already pulled out. */}
      <noscript>
        <style>{`.${styles.blade}{transform:none!important}`}</style>
      </noscript>
      <div className={styles.blade}>
        <div className={styles.tape}>
          <div className={styles.numbers}>
            {marks.map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
          <span className={styles.imprint} translate="no">
            Builtan Home
          </span>
        </div>
        <span className={styles.hook} />
      </div>
    </div>
  );
}
