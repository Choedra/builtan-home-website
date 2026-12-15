"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/content/site";
import { Photo } from "./Photo";
import s from "./Sections.module.css";
import styles from "./Services.module.css";

export function Services() {
  const [selected, setSelected] = useState(0);
  const current = services[selected];

  // Hovering only switches after the pointer rests on a row for a moment, so moving
  // the mouse across other rows to reach the "Get a quote" link doesn't change it.
  const hoverTimer = useRef<number | undefined>(undefined);
  const clearHover = () => window.clearTimeout(hoverTimer.current);
  const hoverSelect = (i: number) => {
    clearHover();
    hoverTimer.current = window.setTimeout(() => setSelected(i), 180);
  };
  useEffect(() => clearHover, []);

  return (
    <section id="services" className={`container ${s.section}`}>
      <div className={s.head}>
        <h2 className="display display-section">
          <span className="reveal-line">What we do</span>
        </h2>
        <p className={s.intro}>Not sure which one you need? Describe the job in the quote form and we’ll sort it out.</p>
      </div>

      <div className={styles.layout}>
        <ul className={styles.list}>
          {services.map((service, i) => {
            const active = i === selected;
            return (
              <li key={service.id} className={styles.item} data-active={active}>
                <button
                  type="button"
                  className={styles.row}
                  aria-expanded={active}
                  aria-controls={`service-${service.id}`}
                  onClick={() => {
                    clearHover();
                    setSelected(i);
                  }}
                  onMouseEnter={() => hoverSelect(i)}
                  onMouseLeave={clearHover}
                >
                  <span className={styles.marker} aria-hidden="true" />
                  <span className={styles.name}>{service.name}</span>
                  <span className={styles.includes}>{service.includes}</span>
                </button>
                {/* On phones the details open under the row; on wider screens they sit in the side panel. */}
                <div id={`service-${service.id}`} className={styles.inline} hidden={!active}>
                  <Photo
                    src={service.photo}
                    alt={service.name}
                    placeholder={`${service.name} photo`}
                    ratio="16 / 10"
                    sizes="100vw"
                  />
                  <p>{service.description}</p>
                  <a href="#contact" className={styles.link} data-service={service.name}>
                    Get a quote for {service.short}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>

        <div className={styles.panel} aria-live="polite">
          <Photo
            key={current.id}
            src={current.photo}
            alt={current.name}
            placeholder={`${current.name} photo`}
            ratio="4 / 3"
            sizes="(max-width: 960px) 100vw, 35vw"
            className={styles.panelPhoto}
          />
          <p className={styles.description}>{current.description}</p>
          <a href="#contact" className={styles.link} data-service={current.name}>
            Get a quote for {current.short}
          </a>
        </div>
      </div>
    </section>
  );
}
