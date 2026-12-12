import { useEffect, useRef, useState } from "react";
import { ArrowDownRightIcon } from "@phosphor-icons/react/ArrowDownRight";
import { GithubLogoIcon } from "@phosphor-icons/react/GithubLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/LinkedinLogo";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ArrowUpRight";
import { PlusIcon } from "@phosphor-icons/react/Plus";
import { BracketsAngleIcon } from "@phosphor-icons/react/BracketsAngle";
import { MapPinIcon } from "@phosphor-icons/react/MapPin";
import { experience, profile, type Position } from "../../data/portfolio";
import Sculpture from "../canvas/Sculpture";
import Portrait from "../canvas/Portrait";
import { gsap, navigateTo } from "../motion/engine";

const links = [
  { name: "GitHub", url: profile.github, icon: GithubLogoIcon },
  { name: "LinkedIn", url: profile.linkedin, icon: LinkedinLogoIcon },
];

function ExploreWork() {
  return (
    <a className="button button-md button-primary" href="#work" onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigateTo("work");
    }}>View projects <ArrowDownRightIcon weight="bold" size={18} aria-hidden="true" /></a>
  );
}

function Dial() {
  return (
    <svg className="dial" viewBox="0 0 600 600" fill="none" aria-hidden="true">
      <circle cx="300" cy="300" r="279" stroke="currentColor" opacity=".22" />
      <circle cx="300" cy="300" r="247" stroke="currentColor" opacity=".32" strokeDasharray="1 6" />
      {Array.from({ length: 120 }, (_, i) => (
        <path key={i} transform={"rotate(" + i * 3 + " 300 300)"} d={i % 10 ? "M300 15v3" : "M300 8v10"}
          stroke={i % 30 ? "currentColor" : "var(--accent)"} opacity={i % 10 ? .32 : .9} />
      ))}
      <g stroke="var(--accent)">
        <path d="M36 116h14m-7 -7v14M543 450h14m-7 -7v14" />
        <circle cx="481" cy="88" r="4" fill="var(--base)" />
        <circle cx="26" cy="351" r="3" fill="var(--accent)" />
      </g>
    </svg>
  );
}

export default function Hero({ high, onProfile }: { high: boolean; onProfile: (position: Position) => void }) {
  const section = useRef<HTMLElement>(null);
  const [ascii, setAscii] = useState(false);
  const [highlight, setHighlight] = useState("");
  function roleControls(position: Position) {
    return {
      type: "button" as const,
      "aria-haspopup": "dialog" as const,
      "data-lit": highlight === position.id,
      onClick: () => { setHighlight(""); onProfile(position); },
      onPointerEnter: () => setHighlight(position.id),
      onPointerLeave: () => setHighlight(""),
      onFocus: () => setHighlight(position.id),
      onBlur: () => setHighlight(""),
    };
  }

  useEffect(() => {
    if (!high || !section.current) return;
    const context = gsap.context(() => {
      gsap.timeline({
        defaults: { duration: 1, ease: "none" },
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: 0.45 },
      })
        .to(".hero-portrait", { yPercent: 3 }, 0)
        .to(".dial", { rotation: -24 }, 0)
        .to(".sculpture-knot", { rotation: 86 }, 0);
    }, section);
    return () => context.revert();
  }, [high]);

  return (
    <section className="hero container" id="home" ref={section} tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero-body">
        <div className="hero-copy">
          <div className="hero-meta">
            <p className="availability micro"><span />{profile.availability}</p>
            <p className="hero-location micro"><MapPinIcon size={15} />{profile.location}</p>
          </div>
          <h1 id="hero-title" className="heading-display">Somanath<br />Reddy<span aria-hidden="true" /></h1>
          <p className="hero-role">Full stack <span>&amp;</span> AI engineer</p>
          <p className="hero-summary">{profile.tagline}</p>
          <div className="hero-links">
            <ExploreWork />
            <a className="resume-link" href={profile.resume} target="_blank" rel="noreferrer">Résumé <ArrowUpRightIcon size={16} /></a>
            <div className="profile-links">{links.map(({ name, url, icon: Icon }) => (
              <a key={name} aria-label={name} title={name} href={url} target="_blank" rel="noreferrer"><Icon size={23} /></a>
            ))}</div>
          </div>
        </div>
        <div className="hero-art" data-ascii={ascii}>
          <Dial />
          <div className="hero-visual" aria-hidden="true"><Sculpture enabled={high} /></div>
          <Portrait ascii={ascii} />
          {experience.map(position => (
            <button key={position.id} className={"role-pin pin-" + position.id} {...roleControls(position)}
              aria-label={"Explore " + position.focus + " experience"}>
              <svg className="pin-trace" viewBox="0 0 88 44" aria-hidden="true" fill="none">
                <path d="M0 2H44L82 40" stroke="currentColor" />
                <circle cx="82" cy="40" r="5" fill="black" stroke="currentColor" />
                <circle cx="82" cy="40" r="2" fill="currentColor" />
              </svg>
              <span>{position.focus}<PlusIcon size={14} weight="bold" /></span>
            </button>
          ))}
          <button type="button" className="ascii-toggle" aria-pressed={ascii} onClick={() => setAscii(!ascii)}
            aria-label="ASCII portrait" title="Switch between photo and ASCII portrait">
            <BracketsAngleIcon size={16} /> ASCII <span />
          </button>
        </div>
      </div>
      <aside className="proof" aria-label="Engineering experience">
        <p className="micro">Experience at</p>
        <ul>{experience.map(position => (
          <li key={position.id}>
            <button {...roleControls(position)}>
              <img src={position.logo} alt="" width={32} height={32} />
              <span>{position.company}<small>{position.focus}</small></span>
              <ArrowUpRightIcon size={16} />
            </button>
          </li>
        ))}</ul>
      </aside>
    </section>
  );
}
