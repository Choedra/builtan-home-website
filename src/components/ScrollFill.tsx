"use client";

import { useEffect, useRef } from "react";
import styles from "./ScrollFill.module.css";

// A paragraph that starts dim and fills in word by word as it scrolls up the screen,
// and empties again when scrolled back. Tied to scroll position, not a timer.
// Only opacity changes, so nothing moves. Full strength with reduced motion or no JavaScript.
export function ScrollFill({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts as the paragraph's top reaches 85% down the screen,
      // finishes as its bottom reaches 55%.
      const start = vh * 0.85;
      const end = vh * 0.55 - height;
      const p = Math.min(1, Math.max(0, (start - top) / (start - end)));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    el.dataset.fill = "on";
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const words = text.split(" ");
  return (
    <p ref={ref} className={`${styles.fill} ${className ?? ""}`} style={{ "--n": words.length } as React.CSSProperties}>
      {words.map((word, i) => (
        <span key={i} className={styles.word} style={{ "--i": i } as React.CSSProperties}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
