import { useRef, type KeyboardEvent } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/ArrowRight";
import { ArrowLeftIcon } from "@phosphor-icons/react/ArrowLeft";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ArrowUpRight";
import { GithubLogoIcon } from "@phosphor-icons/react/GithubLogo";
import { projects, type Project } from "../../data/portfolio";
import { ProjectArt } from "../ui/ProjectArt";
import ProjectPreview from "../ui/ProjectPreview";

const number = (value: number) => String(value).padStart(2, "0");

export default function Work({ project, onSelect, onOpen }: {
  project: Project; onSelect: (project: Project) => void; onOpen: (project: Project) => void;
}) {
  const index = projects.findIndex(item => item.id === project.id);
  const tabs = useRef<HTMLDivElement>(null);
  const select = (to: number, focus = false) => {
    const next = (to + projects.length) % projects.length;
    onSelect(projects[next]);
    if (focus) tabs.current?.querySelectorAll("button")[next].focus({ preventScroll: true });
  };
  const keys = (event: KeyboardEvent) => {
    const destinations: Record<string, number> = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: projects.length - 1 };
    if (event.altKey || event.ctrlKey || event.metaKey || !Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    select(destinations[event.key], true);
  };

  return (
    <section className="section container work-section" id="work" tabIndex={-1} aria-labelledby="work-title" data-project={project.id}>
      <div className="section-header">
        <h2 className="section-title" id="work-title">Selected work<span>.</span></h2>
        <div className="work-pager">
          <span aria-live="polite"><b>{number(index + 1)}</b> / {number(projects.length)}<span className="sr-only"> {project.name}</span></span>
          <button type="button" aria-label="Previous project" onClick={() => select(index - 1)}><ArrowLeftIcon size={19} /></button>
          <button type="button" aria-label="Next project" onClick={() => select(index + 1)}><ArrowRightIcon size={19} /></button>
        </div>
      </div>
      <div className="project-index" ref={tabs} role="tablist" aria-label="Choose a project" onKeyDown={keys}>
        {projects.map((item, i) => (
          <button key={item.id} data-project={item.id} role="tab" id={"tab-" + item.id} type="button"
            aria-selected={item.id === project.id} tabIndex={index === i ? 0 : -1} aria-controls="project-overview"
            onClick={() => select(i)}>
            <ProjectArt project={item.id} />
            <span>{item.name}<small>{item.kind}</small></span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id="project-overview" aria-labelledby={"tab-" + project.id}>
        <div key={project.id} className="work-display">
          <div className="project-info">
            <p className="work-kind micro">{project.kind} <span /> {project.year}</p>
            <h3>{project.name}</h3>
            <p className="project-summary">{project.summary}</p>
            <ul className="tags" aria-label="Built with">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
            <div className="project-links">
              <button type="button" className="button case-trigger" aria-haspopup="dialog" onClick={() => onOpen(project)}>
                Case study <ArrowUpRightIcon size={18} weight="bold" />
              </button>
              <a href={project.repo} target="_blank" rel="noreferrer"><GithubLogoIcon size={19} />Source</a>
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRightIcon size={16} /></a>}
            </div>
          </div>
          <ProjectPreview id={project.id} />
        </div>
      </div>
    </section>
  );
}
