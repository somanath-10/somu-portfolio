
import { useState } from "react";
import { Box, Code2, Network, Play, Pause } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "../../data/portfolio";
import Modal from "./Modal";
import ProjectPreview from "./ProjectPreview";

const architectureIcons = [Box, Network, Code2];

function Architecture({ flow, high }: { flow: Project["flow"]; high: boolean }) {
  return (
    <ol className="architecture" role="list" aria-label="Architecture flow">
      {flow.map((part, index) => {
        const Icon = architectureIcons[index];
        return (
          <li key={part}>
            <span className="architecture-node"><Icon size={18} />{part}</span>
            {index < flow.length - 1 && (
              <svg className="architecture-wire" width="32" height="12" viewBox="0 0 32 12" fill="none" aria-hidden="true">
                <motion.path d="M1 6h29m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"
                  initial={high ? { pathLength: 0 } : false} whileInView={high ? { pathLength: 1 } : undefined}
                  viewport={{ once: true }} transition={{ duration: 0.42, delay: index * 0.14 }} />
              </svg>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export default function CaseStudy({ project, high, onClose }: { project: Project; high: boolean; onClose: () => void }) {
  const [playing, setPlaying] = useState(false);
  return (
    <Modal label="case-title" kind="case" high={high} onClose={onClose}>
      <div className="case-content">
        <p className="section-kicker">{project.kind} · {project.year}</p>
        <h2 id="case-title" tabIndex={-1} data-autofocus>{project.name}</h2>
        <div className="case-preview-head">
          <span>Sample data</span>
          <button type="button" className="button button-secondary" aria-pressed={playing} onClick={() => setPlaying((value) => !value)}>
            {playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Reset preview" : "Run preview"}
          </button>
        </div>
        <ProjectPreview id={project.id} active={playing} />
        <div className="case-details">
          <div><h3>Problem</h3><p>{project.problem}</p></div>
          <div><h3>Architecture</h3><Architecture flow={project.flow} high={high} /></div>
          <div><h3>Engineering decisions</h3><ul className="experience-points">{project.decisions.map((decision) => <li key={decision}>{decision}</li>)}</ul></div>
        </div>
        <div className="case-actions">
          {project.demo && <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">Live demo</a>}
          <a className="button button-secondary" href={project.repo} target="_blank" rel="noreferrer">Source on GitHub</a>
        </div>
      </div>
    </Modal>
  );
}
