"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./Logo";
import { business, hasProject, telHref } from "@/content/site";
import styles from "./Header.module.css";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "How a job runs" },
  ...(hasProject ? [{ href: "#projects", label: "Our work" }] : []),
];

export function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !menuRef.current || !buttonRef.current) return;
      // Keep Tab inside the open menu and its close button.
      const items = [buttonRef.current, ...menuRef.current.querySelectorAll<HTMLElement>("a")];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === items.length - 1 ? 0 : i + 1;
      e.preventDefault();
      items[next].focus();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.brand} aria-label={`${business.name}, back to top`} onClick={close}>
          <LogoMark />
          <span className={styles.wordmark} translate="no">
            {business.name}
          </span>
        </a>

        <nav aria-label="Main" className={styles.nav}>
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          {telHref && (
            <a href={telHref} className={styles.phone}>
              {business.phone}
            </a>
          )}
          <a href="#contact" className={styles.quote} onClick={close}>
            Get a quote
          </a>
          <button
            ref={buttonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M2 6h16M2 14h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div ref={menuRef} id="mobile-menu" className={styles.mobileMenu} data-open={open} hidden={!open}>
        <nav aria-label="Mobile" className={`container ${styles.mobileNav}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={close}>
            Get a quote
          </a>
          {telHref && (
            <a href={telHref} className={styles.mobilePhone}>
              Call {business.phone}
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
