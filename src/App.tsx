
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { sections, type Project, type SectionId } from "./data/portfolio";
import DeepField from "./components/canvas/DeepField";
import { Atmosphere, Cursor, Intro, readPreference, savePreference, useSystemMotion } from "./components/motion/Effects";
import ScrollEngine from "./components/motion/ScrollEngine";
import { navigateTo, ScrollTrigger } from "./components/motion/engine";
import Hero from "./components/sections/Hero";
import Work from "./components/sections/Work";
import Stack from "./components/sections/Stack";
import Experience from "./components/sections/Experience";
import Contact, { Footer } from "./components/sections/Contact";
import Hud from "./components/ui/Hud";
import Palette from "./components/ui/Palette";
import CaseStudy from "./components/ui/CaseStudy";

type Overlay = { type: "palette" } | { type: "case"; project: Project } | null;

function showIntro() {
  if (window.location.hash) return false;
  try { return sessionStorage.getItem("portfolio-intro") !== "seen"; } catch { return true; }
}

export default function App() {
  const system = useSystemMotion();
  const [manualReduced, setManualReduced] = useState(() => readPreference("portfolio-motion") === "reduced");
  const [cobalt, setCobalt] = useState(() => readPreference("portfolio-accent") === "cobalt");
  const [intro, setIntro] = useState(showIntro);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const pendingNavigation = useRef<SectionId | null>(null);
  const high = !system && !manualReduced;
  const showShutter = high && intro;

  const finishIntro = useCallback(() => {
    setIntro(false);
    try { sessionStorage.setItem("portfolio-intro", "seen"); } catch { /* Storage is optional. */ }
  }, []);

  useEffect(() => {
    if (!high && intro) finishIntro();
  }, [finishIntro, high, intro]);

  const toggleMotion = () => {
    if (system) return;
    const next = !manualReduced;
    setManualReduced(next);
    savePreference("portfolio-motion", next ? "reduced" : "high");
  };
  const toggleAccent = () => {
    const next = !cobalt;
    setCobalt(next);
    savePreference("portfolio-accent", next ? "cobalt" : "lime");
  };
  const close = () => setOverlay(null);
  const palette = () => setOverlay({ type: "palette" });

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if ((!event.metaKey && !event.ctrlKey) || event.key.toLowerCase() !== "k" || event.isComposing) return;
      event.preventDefault();
      setOverlay((current) => current?.type === "palette" ? null : { type: "palette" });
    };
    document.addEventListener("keydown", press);
    return () => document.removeEventListener("keydown", press);
  }, []);

  useEffect(() => {
    let active = true;
    void document.fonts.ready.then(() => {
      if (!active) return;
      ScrollTrigger.refresh();
      if (window.location.hash === "#identity") window.history.replaceState(window.history.state, "", "#work");
      const target = sections.find(({ id }) => "#" + id === window.location.hash);
      if (target) navigateTo(target.id, true);
    });
    return () => { active = false; };
  }, []);

  const completeExit = () => {
    const section = pendingNavigation.current;
    pendingNavigation.current = null;
    if (section) requestAnimationFrame(() => navigateTo(section));
  };

  return (
    <MotionConfig reducedMotion={high ? "never" : "always"}>
      <div className="app isolate" data-motion={high ? "high" : "reduced"} data-theme={cobalt ? "cobalt" : "lime"}>
        <a className="skip-link" href="#main">Skip to content</a>
        <ScrollEngine high={high} />
        <DeepField high={high} cobalt={cobalt} />
        <Atmosphere high={high} />
        <Hud high={high} system={system} toggleMotion={toggleMotion} openPalette={palette} />
        <main className="site-content relative z-20" id="main" tabIndex={-1}>
          <Hero high={high} ready={!showShutter} />
          <Work high={high} onOpen={(project) => setOverlay({ type: "case", project })} />
          <Stack high={high} />
          <Experience high={high} />
          <Contact high={high} />
        </main>
        <Footer high={high} />
        <Cursor high={high} />
        <Intro show={showShutter} onDone={finishIntro} />
        <AnimatePresence mode="wait" onExitComplete={completeExit}>
          {overlay?.type === "palette" && <Palette key="palette" high={high} system={system} cobalt={cobalt}
            onClose={close} onMotion={toggleMotion} onAccent={toggleAccent}
            onNavigate={(id) => { pendingNavigation.current = id; close(); }} />}
          {overlay?.type === "case" && <CaseStudy key={overlay.project.id} high={high} project={overlay.project} onClose={close} />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
