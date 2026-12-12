
import { useEffect, useRef } from "react";
import { Mouse } from "lucide-react";
import { profile } from "../../data/portfolio";
import { useSceneQuality } from "../canvas/DeepField";
import Sculpture from "../canvas/Sculpture";
import { Magnet } from "../motion/Effects";
import { gsap, navigateTo } from "../motion/engine";

export default function Hero({ high, ready }: { high: boolean; ready: boolean }) {
  const section = useRef<HTMLElement>(null);
  const liveArtwork = useSceneQuality(high);

  useEffect(() => {
    if (!high || !section.current) return;
    const context = gsap.context(() => {
      gsap.timeline({
        defaults: { duration: 1, ease: "sine.inOut" },
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: 0.65 },
      })
        .to(".hero-copy", { yPercent: -10, scale: 0.96 }, 0)
        .to(".hero-line:nth-child(2)", { xPercent: 3 }, 0)
        .to(".hero-portrait", { yPercent: -4 }, 0)
        .to(".hero-visual", { yPercent: -10, scale: 1.06, opacity: 0.25 }, 0)
        .to(".sculpture-knot", { rotation: 38, duration: 0.26, ease: "sine.out" }, 0);
    }, section);
    return () => context.revert();
  }, [high]);

  return (
    <section className="hero container" id="home" ref={section} tabIndex={-1} aria-labelledby="hero-title" data-ready={ready} data-high={high}>
      <div className="hero-body">
        <div className="hero-visual" aria-hidden="true"><Sculpture enabled={liveArtwork} /></div>
        <div className="hero-copy">
          <p className="availability"><span />{profile.availability}</p>
          <h1 id="hero-title">
            {profile.name.split(" ").map((word, index, names) => (
              <span className="hero-line" key={index}>
                <span>{word}{index === names.length - 1 && <span className="title-dot">.</span>}</span>
                {index < names.length - 1 && " "}
              </span>
            ))}
          </h1>
          <h2 className="hero-role">{profile.role}</h2>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="hero-actions">
            <Magnet high={high}>
              <a className="button button-primary" href="#work" onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                navigateTo("work");
              }}>Explore work</a>
            </Magnet>
          </div>
        </div>
        <div className="hero-portrait">
          <img src={profile.portrait} alt={"Portrait of " + profile.name} width={1056} height={1056} fetchPriority="high" />
        </div>
      </div>
      <div className="hero-footer">
        <a href="#work" className="explore-link" onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          navigateTo("work");
        }}><Mouse size={17} /> Scroll to explore</a>
        <span className="hero-location">{profile.location} · Remote-friendly</span>
      </div>
    </section>
  );
}
