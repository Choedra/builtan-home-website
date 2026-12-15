import s from "./Sections.module.css";

const values = [
  { title: "Care", text: "Respect for your home on every job, big or small." },
  { title: "Clear communication", text: "You know the plan, the price and the timing before we start." },
  { title: "Quality workmanship", text: "A finish you won’t need to call us back about." },
];

export function About() {
  return (
    <section id="about" className="light">
      <div className={`container ${s.section} ${s.about}`}>
        <h2 className={`display display-section ${s.aboutTitle}`}>We measure before we quote.</h2>
        <div className={s.aboutBody}>
          <p className={s.aboutLede}>
            Builtan Home looks after Perth homes for owners and property managers. We come out, measure the job
            properly, and give you a quote you can read. Then we do the work the way we said we would.
          </p>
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
