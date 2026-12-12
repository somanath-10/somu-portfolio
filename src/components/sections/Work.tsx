
import { useLayoutEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, ScanLine } from "lucide-react";
import { projects, type Project } from "../../data/portfolio";
import { gsap, ScrollTrigger, scrollToY } from "../motion/engine";
import ProjectPreview from "../ui/ProjectPreview";

function spotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;
  const style = event.currentTarget.style;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  style.setProperty("--light-x", x * 100 + "%");
  style.setProperty("--light-y", y * 100 + "%");
  style.setProperty("--tilt-x", ((0.5 - y) * 5).toFixed(2) + "deg");
  style.setProperty("--tilt-y", ((x - 0.5) * 6).toFixed(2) + "deg");
}

function WorkCard({ project, high, open }: { project: Project; high: boolean; open: (project: Project) => void }) {
  const [previewActive, setPreviewActive] = useState(false);
  return (
    <article className="surface project-card" data-cursor="VIEW" onPointerMove={high ? spotlight : undefined}
      onPointerEnter={(event) => { if (high && event.pointerType !== "touch") setPreviewActive(true); }}
      onPointerLeave={(event) => {
        setPreviewActive(false);
        event.currentTarget.style.removeProperty("--tilt-x");
        event.currentTarget.style.removeProperty("--tilt-y");
      }}>
      <div className="project-card-visual">
        <ProjectPreview id={project.id} active={high && previewActive} decorative />
        <div className="project-impact z-30"><strong>{project.metric.value}</strong><span>{project.metric.label}</span></div>
      </div>
      <div className="project-card-info">
        <p className="project-kind">{project.kind} <span>·</span> {project.year}</p>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className="tags" aria-label={project.name + " technologies"}>{project.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        <button type="button" className="case-trigger" aria-label={"Inspect case study: " + project.name} onClick={() => open(project)}>
          <ScanLine size={16} /> Inspect case study
        </button>
      </div>
    </article>
  );
}

export default function Work({ high, onOpen }: { high: boolean; onOpen: (project: Project) => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [progress, setProgress] = useState(0);

  useLayoutEffect(() => {
    const group = stage.current;
    const viewport = windowRef.current;
    const rail = track.current;
    if (!high || !group || !viewport || !rail) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 1020px) and (min-height: 690px) and (pointer: fine)", () => {
      group.dataset.pinned = "true";
      const travel = () => Math.max(0, rail.scrollWidth - viewport.clientWidth);
      const animation = gsap.to(rail, {
        x: () => -travel(),
        ease: "none",
        scrollTrigger: {
          trigger: group,
          start: "top 87px",
          end: () => "+=" + Math.max(1, travel()),
          pin: true,
          scrub: 0.48,
          invalidateOnRefresh: true,
          onUpdate: ({ progress: next }) => setProgress(Math.round(next * 100)),
          onRefresh: ({ progress: next }) => setProgress(Math.round(next * 100)),
        },
      });
      trigger.current = animation.scrollTrigger ?? null;
      return () => {
        delete group.dataset.pinned;
        trigger.current = null;
        setProgress(0);
      };
    }, group);
    return () => media.revert();
  }, [high]);

  const current = Math.round(progress / 100 * (projects.length - 1));
  const seek = (ratio: number, immediate = false) => {
    const controller = trigger.current;
    if (!controller) return;
    scrollToY(controller.start + (controller.end - controller.start) * Math.max(0, Math.min(1, ratio)), immediate);
    if (immediate) controller.getTween()?.progress(1);
  };
  const revealFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (!trigger.current || !event.target.matches(":focus-visible")) return;
    const rail = track.current;
    const viewport = windowRef.current;
    const card = event.target.closest<HTMLElement>(".project-card");
    if (!rail || !viewport || !card) return;
    const view = viewport.getBoundingClientRect();
    const focused = event.target.getBoundingClientRect();
    if (focused.left >= view.left && focused.right <= view.right) return;
    const total = rail.scrollWidth - viewport.clientWidth;
    if (total > 0) seek(card.offsetLeft / total, true);
  };

  return (
    <section className="work-section" id="work" tabIndex={-1} aria-labelledby="work-title">
      <div className="work-stage container" ref={stage}>
        <div className="section-header work-header">
          <h2 className="section-title" id="work-title">Selected work<span>.</span></h2>
          <div className="work-controls">
            <span className="work-position">{String(current + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
            <input type="range" min={0} max={100} value={progress} aria-label="Project showcase position" data-cursor="DRAG"
              aria-valuetext={projects[current].name + ", " + (current + 1) + " of " + projects.length}
              onChange={(event) => seek(Number(event.target.value) / 100, true)} />
            <button className="icon-button" type="button" aria-label="Previous project" disabled={current === 0} onClick={() => seek((current - 1) / (projects.length - 1))}><ChevronLeft size={19} /></button>
            <button className="icon-button" type="button" aria-label="Next project" disabled={current === projects.length - 1} onClick={() => seek((current + 1) / (projects.length - 1))}><ChevronRight size={19} /></button>
          </div>
        </div>
        <div className="work-window" ref={windowRef} onFocusCapture={revealFocus}>
          <div className="project-track" ref={track}>
            {projects.map((project) => <WorkCard key={project.id} project={project} high={high} open={onOpen} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
