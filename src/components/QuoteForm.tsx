"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { business, services, telHref } from "@/content/site";
import s from "./Sections.module.css";
import styles from "./QuoteForm.module.css";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "phone" | "email" | "suburb" | "service" | "details" | "photos", string>>;

const MAX_PHOTOS = 5;
const MAX_TOTAL_BYTES = 8 * 1024 * 1024; // Netlify Forms accepts up to 8 MB per enquiry

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const text = (k: string) => String(data.get(k) ?? "").trim();
  if (!text("name")) errors.name = "Enter your name.";
  const phone = text("phone").replace(/[\s()-]/g, "");
  if (!phone) errors.phone = "Enter a phone number so we can call you back.";
  else if (!/^\+?\d{8,12}$/.test(phone)) errors.phone = "Enter a phone number like 0412 345 678.";
  const email = text("email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter an email address like name@example.com.";
  if (!text("suburb")) errors.suburb = "Enter the suburb where the job is.";
  if (!text("service")) errors.service = "Choose the type of work, or pick Not sure yet.";
  if (!text("details")) errors.details = "Tell us briefly what needs doing.";
  const photos = data.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (photos.length > MAX_PHOTOS) errors.photos = `Choose up to ${MAX_PHOTOS} photos.`;
  else if (photos.reduce((t, f) => t + f.size, 0) > MAX_TOTAL_BYTES)
    errors.photos = "Your photos add up to more than 8 MB. Choose fewer or smaller photos.";
  return errors;
}

export function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [photoNote, setPhotoNote] = useState("Optional, up to 5");
  const formRef = useRef<HTMLFormElement>(null);
  const [service, setService] = useState("");

  // Warn before the tab closes or reloads if the visitor has started typing an enquiry.
  const [dirty, setDirty] = useState(false);
  useEffect(() => {
    if (!dirty || status === "sent") return;
    const onUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onUnload);
    return () => window.removeEventListener("beforeunload", onUnload);
  }, [dirty, status]);

  // "Get a quote for painting" etc. fills in the type of work.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[data-service]");
      if (!link?.dataset.service) return;
      setService(link.dataset.service);
      setStatus((s) => (s === "sent" ? "idle" : s));
      setErrors((er) => ({ ...er, service: undefined }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      return;
    }

    setStatus("sending");
    try {
      if (process.env.NODE_ENV !== "production") {
        // Netlify only accepts enquiries on the deployed site. Locally, pretend it worked.
        await new Promise((r) => setTimeout(r, 600));
      } else {
        const res = await fetch("/__forms.html", { method: "POST", body: data });
        if (!res.ok) throw new Error(String(res.status));
      }
      setStatus("sent");
      form.reset();
      setDirty(false);
      setService("");
      setPhotoNote("Optional, up to 5");
    } catch {
      setStatus("error");
    }
  }

  const field = (name: keyof Errors) => ({
    name,
    "aria-invalid": Boolean(errors[name]) || undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: keyof Errors) =>
    errors[name] ? (
      <span id={`${name}-error`} className={styles.error}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <section id="contact" className="light">
      <div className={`container ${s.section} ${styles.layout}`}>
        <div className={styles.info}>
          <h2 className="display display-section">
          <span className="reveal-line">Tell us about the job</span>
        </h2>
          <p className={styles.lede}>
            Photos and rough measurements help us give you a faster, more accurate answer. Sending an enquiry
            doesn’t commit you to anything.
          </p>
          <dl className={styles.details}>
            {business.phone && telHref && (
              <>
                <dt>Phone</dt>
                <dd>
                  <a href={telHref}>{business.phone}</a>
                </dd>
              </>
            )}
            {business.email && (
              <>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </dd>
              </>
            )}
            <dt>We cover</dt>
            <dd>{business.areas ?? "Perth, Western Australia"}</dd>
            {business.licence && (
              <>
                <dt>Licence</dt>
                <dd>{business.licence}</dd>
              </>
            )}
          </dl>
        </div>

        {status === "sent" ? (
          <div className={`${styles.done} on-dark`} role="status" tabIndex={-1} ref={(el) => el?.focus()}>
            <h3 className={styles.doneTitle}>Enquiry sent</h3>
            <p>
              Thanks. We’ll look over the details and photos and get back to you to talk about the next step.
            </p>
            <button type="button" className={styles.again} onClick={() => setStatus("idle")}>
              Send another enquiry
            </button>
          </div>
        ) : (
          <form
            ref={formRef}
            name="quote"
            method="POST"
            className={`${styles.form} on-dark`}
            onSubmit={onSubmit}
            onInput={() => setDirty(true)}
            noValidate
          >
            <input type="hidden" name="form-name" value="quote" />
            <p className="visually-hidden">
              <label>
                Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <label className={styles.label}>
              Your name
              <input className={styles.input} type="text" autoComplete="name" {...field("name")} />
              {error("name")}
            </label>
            <label className={styles.label}>
              Phone
              <input className={styles.input} type="tel" autoComplete="tel" inputMode="tel" {...field("phone")} />
              {error("phone")}
            </label>
            <label className={styles.label}>
              <span>
                Email <span className={styles.optional}>(optional)</span>
              </span>
              <input
                className={styles.input}
                type="email"
                autoComplete="email"
                spellCheck={false}
                {...field("email")}
              />
              {error("email")}
            </label>
            <label className={styles.label}>
              Suburb
              <input className={styles.input} type="text" autoComplete="address-level2" {...field("suburb")} />
              {error("suburb")}
            </label>
            <label className={`${styles.label} ${styles.full}`}>
              Type of work
              <select
                className={styles.input}
                value={service}
                onChange={(e) => setService(e.target.value)}
                {...field("service")}
              >
                <option value="" disabled>
                  Choose one
                </option>
                {services.map((sv) => (
                  <option key={sv.id}>{sv.name}</option>
                ))}
                <option>Not sure yet</option>
              </select>
              {error("service")}
            </label>
            <label className={`${styles.label} ${styles.full}`}>
              What needs doing?
              <textarea
                className={styles.input}
                rows={3}
                placeholder="For example: two cracked tiles in the shower, and the grout is going black…"
                {...field("details")}
              />
              {error("details")}
            </label>
            <label className={`${styles.upload} ${styles.full}`}>
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 16v4h16v-4M12 4v12M7 9l5-5 5 5" />
              </svg>
              <span>
                Add photos{" "}
                <span className={styles.optional} aria-live="polite">
                  ({photoNote})
                </span>
              </span>
              <input
                className="visually-hidden"
                type="file"
                multiple
                accept="image/*"
                {...field("photos")}
                onChange={(e) => {
                  const n = e.target.files?.length ?? 0;
                  setPhotoNote(n ? `${n} photo${n > 1 ? "s" : ""} added` : "Optional, up to 5");
                }}
              />
            </label>
            {errors.photos && <div className={styles.full}>{error("photos")}</div>}

            <button type="submit" className={`${styles.submit} ${styles.full}`} disabled={status === "sending"}>
              {status === "sending" ? "Sending enquiry…" : "Send enquiry"}
            </button>
            {status === "error" && (
              <p className={`${styles.error} ${styles.full}`} role="alert">
                Your enquiry didn’t send. Check your connection and try again
                {business.phone ? `, or call ${business.phone}` : ""}.
              </p>
            )}
            <p className={`${styles.note} ${styles.full}`}>
              An enquiry isn’t a booking or a fixed price. We’ll agree any inspection fee with you before we visit.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
