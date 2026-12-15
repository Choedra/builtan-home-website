"use client";

import { useEffect } from "react";

// Section headings slide up from behind their bottom edge the first time they come into view.
// Also starts the How a job runs line and steps (anything marked data-reveal-target).
// Headings stay visible until this runs, so nothing is hidden without JavaScript or with reduced motion.
export function HeadingReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const headings = Array.from(document.querySelectorAll<HTMLElement>("h2.display-section, [data-reveal-target]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = "in";
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const h of headings) {
      // Anything already on screen or scrolled past stays as it is.
      if (h.getBoundingClientRect().top < window.innerHeight) continue;
      h.dataset.reveal = "wait";
      observer.observe(h);
    }
    return () => observer.disconnect();
  }, []);
  return null;
}
