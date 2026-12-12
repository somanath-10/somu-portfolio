
import { useEffect, useState } from "react";
import { Command, Gauge } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import { profile, sections, type SectionId } from "../../data/portfolio";
import { Monogram } from "../motion/Effects";
import { navigateTo } from "../motion/engine";

function useProgress() {
  const [active, setActive] = useState<SectionId>("home");
  const [percent, setPercent] = useState(0);
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const scroll = window.scrollY;
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setPercent(available > 0 ? Math.min(100, Math.max(0, Math.round(scroll / available * 100))) : 0);
      const line = Math.min(172, window.innerHeight * 0.26);
      let current: SectionId = "home";
      for (const { id } of sections) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line) current = id;
      }
      if (available > 0 && scroll >= available - 4) current = "contact";
      setActive(current);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(read); };
    const observer = new ResizeObserver(queue);
    const main = document.querySelector("main");
    if (main) observer.observe(main);
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return { active, percent };
}

export default function Hud({ high, system, toggleMotion, openPalette }: {
  high: boolean; system: boolean;
  toggleMotion: () => void; openPalette: () => void;
}) {
  const { active, percent } = useProgress();
  const apple = /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <header className="hud z-50">
      <div className="hud-inner container">
        <a className="brand" href="#home" aria-label={profile.shortName + ", home"} onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          navigateTo("home");
        }}>
          <Monogram /><span>{profile.shortName}</span>
        </a>
        <LayoutGroup id="main-dock">
          <nav className="nav-dock" aria-label="Primary">
            {sections.filter(({ id }) => id !== "home").map(({ id, label }) => (
              <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                navigateTo(id);
              }}>
                {active === id && (high
                  ? <motion.span className="nav-indicator" layoutId="dock-indicator" transition={{ type: "spring", stiffness: 420, damping: 35 }} />
                  : <span className="nav-indicator" />)}
                <span>{label}</span>
              </a>
            ))}
          </nav>
        </LayoutGroup>
        <div className="hud-actions">
          <button type="button" className="hud-motion" aria-label={"Motion: " + (high ? "High" : "Reduced")}
            title={system ? "Reduced motion follows your system settings" : undefined} disabled={system} onClick={toggleMotion}>
            <Gauge size={16} /><span><span className="motion-label">Motion: </span>{high ? "High" : "Reduced"}</span>
          </button>
          <button type="button" className="command-trigger" aria-label={"Open command palette, " + (apple ? "Command K" : "Ctrl K")} aria-keyshortcuts="Meta+K Control+K" onClick={openPalette}>
            {apple ? <Command size={14} /> : <span className="control-key">Ctrl</span>}{" "}<span>K</span>
          </button>
        </div>
      </div>
      <div className="scroll-hud" aria-hidden="true"><span>{String(percent).padStart(2, "0")}%</span><i><b style={{ transform: "scaleY(" + percent / 100 + ")" }} /></i></div>
    </header>
  );
}
