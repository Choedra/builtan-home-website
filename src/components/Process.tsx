import { steps } from "@/content/site";
import s from "./Sections.module.css";

export function Process() {
  return (
    <section id="process" className="light">
      <div className={`container ${s.section}`}>
        <div className={s.head}>
          <h2 className="display display-section">How a job runs</h2>
          <p className={s.intro}>Every job follows the same 5 steps, so you always know where yours is up to.</p>
        </div>
        <ol className={s.steps}>
          {steps.map((step, i) => (
            <li key={step.title} className={s.step}>
              <span className={s.stepNumber} aria-hidden="true">
                {i + 1}
              </span>
              <h3 className={s.stepTitle}>
                <span className="visually-hidden">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className={s.stepText}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
