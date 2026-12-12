
import { useEffect, useRef } from "react";
import { experience, profile } from "../../data/portfolio";
import { gsap } from "../motion/engine";

export default function Experience({ high }: { high: boolean }) {
  const timeline = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = timeline.current;
    if (!high || !element) return;
    const context = gsap.context(() => {
      gsap.fromTo(".timeline-fill", { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: element, start: "top 70%", end: "bottom 70%", scrub: true },
      });
      element.querySelectorAll<HTMLElement>(".timeline-step").forEach((item) => {
        const arrival = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: { trigger: item, start: "top 80%", once: true },
        });
        arrival
          .fromTo(item.querySelector(".timeline-node"), { scale: 0.65 }, { scale: 1, duration: 0.48, ease: "back.out(2)" })
          .fromTo(item.querySelector(".timeline-date"), { y: 8 }, { y: 0, duration: 0.46 }, 0.05)
          .fromTo(item.querySelector(".timeline-card"), { x: 14, y: 8, opacity: 0.88 }, { x: 0, y: 0, opacity: 1, duration: 0.58 }, 0.12);
      });
    }, element);
    return () => context.revert();
  }, [high]);

  return (
    <section className="section container experience-section" id="experience" tabIndex={-1} aria-labelledby="experience-title">
      <div className="section-header">
        <h2 className="section-title" id="experience-title">Experience<span>.</span></h2>
        <a className="button button-secondary" href={profile.resume} target="_blank" rel="noreferrer">View résumé</a>
      </div>
      <div className="timeline" ref={timeline}>
        <div className="timeline-rail" aria-hidden="true"><i className="timeline-fill" /></div>
        {experience.map((item) => (
          <article key={item.company} className="timeline-step">
            <p className="timeline-date">{item.dates}</p>
            <span className="timeline-node" aria-hidden="true" />
            <div className="surface timeline-card">
              <div className="timeline-heading">
                <img src={item.logo} alt="" width={46} height={46} loading="lazy" />
                <div><h3>{item.role}</h3><p>{item.company}</p></div>
              </div>
              <ul className="experience-points">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <ul className="tags" aria-label="Tools and methods">{item.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
