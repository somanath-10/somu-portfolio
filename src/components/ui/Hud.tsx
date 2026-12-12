import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { ArrowDownRightIcon } from "@phosphor-icons/react/ArrowDownRight";
import { LockKeyIcon } from "@phosphor-icons/react/LockKey";
import { PauseIcon } from "@phosphor-icons/react/Pause";
import { IdentificationCardIcon } from "@phosphor-icons/react/IdentificationCard";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/MagnifyingGlass";
import { profile, sections, type SectionId } from "../../data/portfolio";
import { Monogram } from "../motion/Effects";
import { navigateTo, scene } from "../motion/engine";
import NavMiniature from "./NavMiniature";
import MotionDial from "./MotionDial";

function useActiveSection(high: boolean) {
  const [active, setActive] = useState<SectionId>("home");
  const [scrolled, setScrolled] = useState(false);
  const gauge = useRef<SVGSVGElement>(null);
  const needle = useRef<SVGGElement>(null);

  useEffect(() => {
    let frame = 0;
    let idle = 0;
    let lastY = window.scrollY;
    let lastTime = performance.now();
    const pointer = needle.current;
    const rest = () => pointer?.style.removeProperty("--sweep");
    const targets = sections.map(({ id }) => ({ id, element: document.getElementById(id) }));
    const read = () => {
      frame = 0;
      const range = document.documentElement.scrollHeight - innerHeight;
      const position = window.scrollY;
      const threshold = Math.max(144, Math.min(240, innerHeight * .27));
      let current: SectionId = "home";
      for (const { id, element } of targets) {
        if (element && element.getBoundingClientRect().top <= threshold) current = id;
      }
      setScrolled(position > 24);
      setActive(range > 0 && position >= range - 4 ? "contact" : current);
      // The brand tracks distance. The switch reads speed from the very same frame.
      const progress = range > 0 ? Math.min(1, Math.max(0, position / range)) : 0;
      gauge.current?.style.setProperty("--read", String(progress));
      if (high && pointer && position !== lastY) {
        const now = performance.now();
        const elapsed = Math.min(50, Math.max(8, now - lastTime));
        const speed = Math.abs(position - lastY) / elapsed;
        pointer.style.setProperty("--sweep", Math.min(125, speed * 48) + "deg");
        lastY = position;
        lastTime = now;
        window.clearTimeout(idle);
        idle = window.setTimeout(rest, 120);
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(read); };
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(idle);
      rest();
    };
  }, [high]);
  return { active, scrolled, gauge, needle };
}

export default function Hud({ high, system, toggleMotion, openPalette, openProfile }: {
  high: boolean; system: boolean;
  toggleMotion: () => void; openPalette: () => void; openProfile: () => void;
}) {
  const { active, scrolled, gauge, needle } = useActiveSection(high);
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const apple = /Mac|iPhone|iPad/.test(navigator.platform);
  const index = sections.findIndex(item => item.id === active);

  useEffect(() => {
    const dialog = menu.current;
    const desktop = matchMedia("(min-width: 55.001rem)");
    const close = () => dialog?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  function go(event: MouseEvent<HTMLAnchorElement>, id: SectionId) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (menu.current?.open) {
      menu.current.close();
      scene.lenis?.start();
    }
    navigateTo(id);
  }

  function links(mobile: boolean) {
    return sections.map(({ id, label }, i) => (
      <a key={id} className="nav-stop" href={"#" + id} aria-current={active === id ? "location" : undefined}
        style={mobile ? { animationDelay: i * 60 + "ms" } : undefined} onClick={event => go(event, id)}>
        <NavMiniature id={id} />
        <span>{label}</span>
        {mobile && <ArrowDownRightIcon className="menu-arrow" size={24} aria-hidden="true" />}
      </a>
    ));
  }

  const recruiterButton = (
    <button type="button" className="recruiter-button" aria-haspopup="dialog" aria-label="Recruiter view"
      onClick={() => { menu.current?.close(); openProfile(); }}>
      <IdentificationCardIcon size={20} weight="bold" aria-hidden="true" />
      <span>Recruiter<span> view</span></span>
    </button>
  );

  const motionButton = (mobile: boolean) => (
    <button className="motion-toggle" type="button" role="switch" aria-checked={high}
      aria-label={system ? "Motion, reduced by your device" : "Motion effects"}
      aria-disabled={system} onClick={system ? undefined : toggleMotion}>
      {mobile && <span className="motion-label">Motion <span>{system ? "Reduced by device" : high ? "Full" : "Reduced"}</span></span>}
      <span className="motion-track" aria-hidden="true">
        <svg viewBox="0 0 24 20" className="motion-trails" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M7 5h9" /><path d="M2 10h18" /><path d="M7 15h9" />
        </svg>
        <span className="motion-brake">{system ? <LockKeyIcon size={18} weight="fill" /> : <PauseIcon size={18} weight="fill" />}</span>
        <span className="motion-thumb"><MotionDial needle={mobile ? undefined : needle} /></span>
      </span>
      {!mobile && <span className="motion-tip" aria-hidden="true">
        <svg viewBox="0 0 144 44" fill="none" className="motion-arc">
          <path d="M8.36 34.36A90 90 0 0 1 135.64 34.36" stroke="currentColor" strokeDasharray="2 3" opacity=".5" />
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={i} cx="72" cy="8" r="3.5" transform={`rotate(${i * 11.25 - 45} 72 98)`}
              stroke="currentColor" opacity={.18 + i * .07} />
          ))}
          <circle className="motion-ball" cx="72" cy="8" r="6" fill="var(--accent)" />
        </svg>
        {system ? "Reduced by your device" : high ? "Reduce motion" : "Enable motion"}
      </span>}
    </button>
  );

  return (
    <header className="hud" data-scrolled={scrolled}>
      <div className="nav-bar">
        <a className="brand" href="#home" aria-label={profile.name + ", home"}
          aria-current={active === "home" ? "location" : undefined} onClick={event => go(event, "home")}>
          <span className="brand-dial">
            <Monogram />
            <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className="brand-progress" ref={gauge}>
              <circle cx="24" cy="24" r="21" stroke="#515154" strokeWidth="2" strokeDasharray="1.32 1.98" />
              <circle className="brand-arc" cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="2"
                pathLength="1" strokeDasharray="1" transform="rotate(-90 24 24)" />
              <circle className="brand-pin" cx="24" cy="3" r="2.5" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <nav className="nav-dock" aria-label="Primary">
          <div className="dock-track" style={{ "--stop": index, "--stops": sections.length } as CSSProperties}>
            <span className="dock-selection" aria-hidden="true" />
            {links(false)}
          </div>
        </nav>
        <div className="hud-actions">
          {motionButton(false)}
          <button className="hud-tool command-button" type="button" onClick={openPalette} aria-haspopup="dialog"
            aria-label="Search portfolio" aria-keyshortcuts="Meta+K Control+K">
            <span className="search-key" aria-hidden="true"><MagnifyingGlassIcon size={22} weight="bold" /></span>
            <span className="search-tip" aria-hidden="true">Search <kbd>{apple ? "⌘ K" : "Ctrl K"}</kbd></span>
          </button>
          {recruiterButton}
          <button className="menu-toggle" type="button" aria-label={"Open menu, current section " + sections[index].label}
            aria-controls="mobile-menu" aria-haspopup="dialog" aria-expanded={open} onClick={() => {
              menu.current?.showModal();
              scene.lenis?.stop();
              setOpen(true);
            }}>
            <span className="menu-current" key={active}><NavMiniature id={active} />{sections[index].label}</span>
            <span className="menu-bars" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </div>
      <dialog ref={menu} id="mobile-menu" className="mobile-menu" aria-label="Site menu" data-lenis-prevent
        onClose={() => {
          setOpen(false);
          if (!document.querySelector("dialog[open]")) scene.lenis?.start();
        }}>
        <div className="menu-panel">
          <div className="menu-head">
            <a className="brand" href="#home" onClick={event => go(event, "home")}><Monogram />{profile.name}</a>
            <button className="menu-close" type="button" aria-label="Close menu" onClick={() => menu.current?.close()}>
              <span className="menu-bars" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
          <nav aria-label="Mobile">{links(true)}</nav>
          {motionButton(true)}
          {recruiterButton}
        </div>
      </dialog>
    </header>
  );
}
