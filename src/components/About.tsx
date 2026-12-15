import s from "./Sections.module.css";
import { ScrollFill } from "./ScrollFill";

const lede =
  "Builtan Home looks after Perth homes for owners and property managers. We come out, measure the job properly, and give you a quote you can read. Then we do the work the way we said we would.";

const values = [
  { title: "Care", text: "Respect for your home on every job, big or small." },
  { title: "Clear communication", text: "You know the plan, the price and the timing before we start." },
  { title: "Quality workmanship", text: "A finish you won’t need to call us back about." },
];

export function About() {
  return (
    <section id="about" className="light">
      <div className={`container ${s.section} ${s.about}`}>
        <h2 className={`display display-section ${s.aboutTitle}`}>
          <span className="reveal-line">We measure before we quote.</span>
        </h2>
        <div className={s.aboutBody}>
          <ScrollFill text={lede} className={s.aboutLede} />
          <dl className={s.values}>
            {values.map((v) => (
              <div key={v.title}>
                <dt>{v.title}</dt>
                <dd>{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
