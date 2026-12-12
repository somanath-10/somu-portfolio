import { useState } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ArrowUpRight";
import { ArrowRightIcon } from "@phosphor-icons/react/ArrowRight";
import { GithubLogoIcon } from "@phosphor-icons/react/GithubLogo";
import type { Project } from "../../data/portfolio";
import Modal from "./Modal";
import { ProjectArt } from "./ProjectArt";

export default function CaseStudy({ project, tool, high, onClose }: {
  project: Project; tool?: string; high: boolean; onClose: () => void;
}) {
  const [active, setActive] = useState(() => Math.max(0, project.steps.findIndex(step => step.tool === tool)));
  const step = project.steps[active];
  return (
    <Modal label="case-title" kind="case" high={high} onClose={onClose}>
      <div className="case-content" data-project={project.id}>
        <div className="case-heading">
          <ProjectArt project={project.id} />
          <div>
            <p className="section-kicker">{project.kind} · {project.year}</p>
            <h2 id="case-title" tabIndex={-1} data-autofocus>{project.name}</h2>
          </div>
        </div>
        <p className="case-question">{project.problem}</p>
        <h3 className="title-2" id="case-steps">Engineering walkthrough</h3>
        <ol className="case-flow" aria-labelledby="case-steps">
          {project.steps.map(({ action }, index) => (
            <li key={action}>
              {index > 0 && <ArrowRightIcon aria-hidden="true" size={18} />}
              <button type="button" aria-pressed={active === index} aria-controls="step-detail" onClick={() => setActive(index)}>
                <span>0{index + 1}</span>{action}
              </button>
            </li>
          ))}
        </ol>
        <div id="step-detail" aria-live="polite">
          <div key={step.action}>
            <h4 className="title-3">{step.tool}</h4>
            <p>{step.detail}</p>
          </div>
        </div>
        <ul className="tags" aria-label="Built with">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
        <div className="case-actions">
          <a className="button button-primary" href={project.repo} target="_blank" rel="noreferrer">
            <GithubLogoIcon size={19} />Source on GitHub
          </a>
          {project.demo && <a className="button button-secondary" href={project.demo} target="_blank" rel="noreferrer">
            Live demo <ArrowUpRightIcon size={16} />
          </a>}
        </div>
      </div>
    </Modal>
  );
}
