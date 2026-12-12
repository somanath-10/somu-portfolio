
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { profileEntries, sections, projects, type Project, type Skill, type ProfileEntry, type Position, type SectionId } from "./data/portfolio";
import Reveals from "./components/motion/Reveals";
import Questions from "./components/sections/Questions";
import { Story, NotFound } from "./components/sections/Story";
import { readPreference, savePreference, useSystemMotion } from "./components/motion/Effects";
import ScrollEngine from "./components/motion/ScrollEngine";
import { navigateTo, ScrollTrigger } from "./components/motion/engine";
import Hero from "./components/sections/Hero";
import Work from "./components/sections/Work";
import StackTerminal from "./components/ui/StackTerminal";
import Stack, { type StackControls } from "./components/sections/Stack";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import Hud from "./components/ui/Hud";
import Palette from "./components/ui/Palette";
import CaseStudy from "./components/ui/CaseStudy";
import RecruiterView from "./components/ui/RecruiterView";

type Overlay =
  | { type: "palette" }
  | { type: "terminal"; skill: Skill }
  | { type: "case"; project: Project; tool?: string }
  | { type: "profile"; entry?: ProfileEntry }
  | null;

function sharedProfile(): Overlay {
  const hash = window.location.hash;
  if (hash === "#profile") return { type: "profile" };
  const entry = profileEntries.find(item => hash === "#profile/" + item.id);
  return entry ? { type: "profile", entry } : null;
}

export default function App() {
  const system = useSystemMotion();
  const [manualReduced, setManualReduced] = useState(() => readPreference("portfolio-motion") === "reduced");
  const [cobalt, setCobalt] = useState(() => readPreference("portfolio-accent") === "cobalt");
  const [featured, setFeatured] = useState(projects[0]);
  const [overlay, setOverlay] = useState<Overlay>(sharedProfile);
  const pendingNavigation = useRef<SectionId | null>(null);
  const stack = useRef<StackControls>(null);
  const high = !system && !manualReduced;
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
  const close = () => {
    if (sharedProfile()) window.history.replaceState(window.history.state, "", "#home");
    setOverlay(null);
  };

  useEffect(() => {
    const showLinkedProfile = () => {
      const linked = sharedProfile();
      setOverlay(current => linked ?? (current?.type === "profile" ? null : current));
    };
    window.addEventListener("hashchange", showLinkedProfile);
    return () => window.removeEventListener("hashchange", showLinkedProfile);
  }, []);
  const openProfile = (entry?: Position) => setOverlay({ type: "profile", entry });
  const palette = () => setOverlay({ type: "palette" });

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if ((!event.metaKey && !event.ctrlKey) || event.key.toLowerCase() !== "k" || event.isComposing) return;
      event.preventDefault();
      if (event.repeat) return;
      document.querySelector<HTMLDialogElement>("#mobile-menu[open]")?.close();
      if (sharedProfile()) window.history.replaceState(window.history.state, "", "#home");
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
      else if (window.location.hash === "#footer") document.getElementById("footer")?.scrollIntoView({ block: "end" });
    });
    return () => { active = false; };
  }, []);

  const visitSection = (id: SectionId, project?: Project) => {
    if (project) setFeatured(project);
    pendingNavigation.current = id;
    close();
  };

  const completeExit = () => {
    const section = pendingNavigation.current;
    pendingNavigation.current = null;
    if (section) requestAnimationFrame(() => navigateTo(section));
  };

  if (!["/", "/index.html"].includes(window.location.pathname)) return <NotFound />;

  return (
    <MotionConfig reducedMotion={high ? "never" : "always"}>
      <div className="app isolate" data-motion={high ? "high" : "reduced"} data-theme={cobalt ? "cobalt" : "lime"}>
        <a className="skip-link" href="#main">Skip to content</a>
        <ScrollEngine high={high} />
        <Reveals high={high} />
        <Hud high={high} system={system} toggleMotion={toggleMotion} openPalette={palette} openProfile={() => openProfile()} />
        <main className="site-content relative z-20" id="main" tabIndex={-1}>
          <Hero high={high} onProfile={openProfile} />
          <Work project={featured} onSelect={setFeatured} onOpen={(project) => setOverlay({ type: "case", project })} />
          <Story high={high} />
          <Stack ref={stack} onProject={(project, tool) => setOverlay({ type: "case", project, tool })} onProfile={openProfile}
            onTerminal={skill => setOverlay({ type: "terminal", skill })} />
          <Experience high={high} onProfile={openProfile} />
          <Questions onProfile={openProfile} />
          <Contact />
        </main>
        <Footer high={high} />
        <AnimatePresence mode="wait" onExitComplete={completeExit}>
          {overlay?.type === "palette" && <Palette key="palette" high={high} system={system} cobalt={cobalt}
            onClose={close} onMotion={toggleMotion} onAccent={toggleAccent}
            onNavigate={visitSection} onProfile={openProfile} onSkill={skill => {
              stack.current?.select(skill);
              visitSection("stack");
            }} />}
          {overlay?.type === "profile" && <RecruiterView key={overlay.entry?.id ?? "profile"} initial={overlay.entry} high={high}
            onClose={close} onNavigate={visitSection} />}
          {overlay?.type === "terminal" && <StackTerminal key="terminal" high={high} skill={overlay.skill} onClose={close} />}
          {overlay?.type === "case" && <CaseStudy key={overlay.project.id} high={high} project={overlay.project}
            tool={overlay.tool} onClose={close} />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
