"use client";

import { useState } from "react";
import { featuredProject, hasProject } from "@/content/site";
import { Photo } from "./Photo";
import s from "./Sections.module.css";
import styles from "./Projects.module.css";

export function Projects() {
  const [pos, setPos] = useState(55);
  if (!hasProject) return null;
  const p = featuredProject;

  return (
    <section id="projects" className={`container ${s.section}`}>
      <div className={s.head}>
        <h2 className="display display-section">
          <span className="reveal-line">Before and after</span>
        </h2>
        <p className={s.intro}>Drag across the photo to compare. Every job shown here is one of ours.</p>
      </div>

      <div className={styles.compare} style={{ ["--pos" as string]: `${pos}%` }}>
        <Photo
          src={p.before}
          alt={`${p.name ?? "Project"} before the work`}
          placeholder="Before photo"
          align="end"
          ratio="16 / 8"
          sizes="(max-width: 1280px) 100vw, 1200px"
          className={styles.layer}
        />
        <div className={styles.after}>
          <Photo
            src={p.after}
            alt={`${p.name ?? "Project"} after the work`}
            placeholder="After photo"
            align="start"
            ratio="16 / 8"
            sizes="(max-width: 1280px) 100vw, 1200px"
            tone="mid"
            className={styles.layer}
          />
        </div>
        <span className={styles.line} aria-hidden="true" />
        <span className={styles.handle} aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
        <span className={`${styles.tag} ${styles.tagAfter}`}>After</span>
        <span className={`${styles.tag} ${styles.tagBefore}`}>Before</span>
        <label className={styles.range}>
          <span className="visually-hidden">Compare before and after</span>
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-valuetext={`${pos}% after photo shown`}
          />
        </label>
      </div>

      <p className={styles.caption}>
        <strong>{p.name ?? "[Project name]"}</strong>, {p.suburb ?? "[Suburb]"}.{" "}
        {p.summary ?? "[One line on what we did.]"}
      </p>
    </section>
  );
}
