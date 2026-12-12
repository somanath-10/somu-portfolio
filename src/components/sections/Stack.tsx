import { forwardRef, useImperativeHandle, useState, type KeyboardEvent } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ArrowUpRight";
import { ArrowRightIcon } from "@phosphor-icons/react/ArrowRight";
import { TerminalWindowIcon } from "@phosphor-icons/react/TerminalWindow";
import { HandTapIcon } from "@phosphor-icons/react/HandTap";
import { experience, projects, skills, skillGroups, type Position, type Project, type Skill, type SkillGroup } from "../../data/portfolio";
import { Monogram } from "../motion/Effects";
import { ProjectArt } from "../ui/ProjectArt";
import SkillMark from "../ui/SkillMark";

type StackProps = {
  onProject: (project: Project, tool: string) => void;
  onProfile: (position: Position) => void;
  onTerminal: (skill: Skill) => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

const compactLabels: Partial<Record<Skill["mark"], string>> = {
  native: "Native", db: "Postgres", leaf: "Mongo",
};

function Readout({ index }: { index: number }) {
  return (
    <div className="pad-rail" aria-hidden="true">
      <Monogram />
      <div className="pad-grille">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>
      <div className="pad-screen">
        <span>{pad(index + 1)} / {pad(skills.length)}</span>
        <div className="pad-meter">{skills.map((tool, i) => <i key={tool.name} data-lit={i <= index} />)}</div>
      </div>
    </div>
  );
}

function ToolDetails({ skill, onProject, onProfile, onSelect }: Pick<StackProps, "onProject" | "onProfile"> & {
  skill: Skill;
  onSelect: (skill: Skill) => void;
}) {
  const work = projects.filter(item => item.stack.includes(skill.name));
  const roles = experience.filter(item => item.stack.includes(skill.name));
  const group = skillGroups.find(item => item.id === skill.group);
  const showWork = work.length + roles.length > 0;

  return (
    <div className="tool-details" id="tool-details" aria-labelledby="tool-title">
      <div aria-live="polite" aria-atomic="true">
        <div className="tool-summary" key={skill.name}>
          <p className="micro">{group?.label}</p>
          <h3 id="tool-title" className="heading-1">
            <span style={{ color: skill.color }}><SkillMark mark={skill.mark} /></span>{skill.name}
          </h3>
          <p>{skill.description}</p>
        </div>
      </div>
      {!showWork && skill.example && (
        <div className="tool-example">
          <h4 className="micro">Code example</h4>
          <pre><code>{skill.example}</code></pre>
        </div>
      )}
      {showWork && (
        <div className="tool-examples">
          <h4 className="micro">Used in</h4>
          {work.map(item => (
            <button type="button" key={item.id} data-project={item.id} onClick={() => onProject(item, skill.name)} aria-haspopup="dialog">
              <ProjectArt project={item.id} />
              {item.name}<span>{item.kind}</span><ArrowUpRightIcon size={18} />
            </button>
          ))}
          {roles.map(role => (
            <button type="button" key={role.id} onClick={() => onProfile(role)} aria-haspopup="dialog">
              <img src={role.logo} alt="" width={36} height={36} />
              {role.company}<span>{role.focus}</span><ArrowUpRightIcon size={18} />
            </button>
          ))}
        </div>
      )}
      {work.length + roles.length < 3 && (
        <div className="related-tools">
          <h4 className="micro">Related tools</h4>
          <div>
            {skill.related.map(name => {
              const item = skills.find(tool => tool.name === name);
              return item && <button type="button" key={item.name} onClick={() => onSelect(item)}>
                <SkillMark mark={item.mark} />{item.name}<ArrowRightIcon size={15} />
              </button>;
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export type StackControls = { select: (skill: Skill) => void };

const Stack = forwardRef<StackControls, StackProps>(function Stack({ onProject, onProfile, onTerminal }, ref) {
  const [active, setActive] = useState(skills[0]);
  const [filter, setFilter] = useState<SkillGroup | "all">("all");
  const [tabStop, setTabStop] = useState(0);
  const index = skills.indexOf(active);

  function select(skill: Skill) {
    setActive(skill);
    setTabStop(skills.indexOf(skill));
    if (filter !== "all" && filter !== skill.group) setFilter("all");
  }

  useImperativeHandle(ref, () => ({ select }));

  function highlight(group: SkillGroup | "all") {
    setFilter(group);
    if (group === "all" || active.group === group) return;
    const groupSkills = skills.filter(tool => tool.group === group);
    const first = groupSkills.find(tool => [...projects, ...experience].some(item => item.stack.includes(tool.name))) ?? groupSkills[0];
    if (first) {
      setActive(first);
      setTabStop(skills.indexOf(first));
    }
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const count = skills.length + 1;
    const targets: Record<string, number> = {
      ArrowRight: tabStop + 1, ArrowLeft: tabStop - 1,
      ArrowUp: tabStop - 4, ArrowDown: tabStop + 4, Home: 0, End: count - 1,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    const next = (targets[event.key] + count) % count;
    if (next < skills.length) select(skills[next]);
    else setTabStop(next);
    event.currentTarget.querySelectorAll("button")[next]?.focus();
  }

  return (
    <section className="section container stack-section" id="stack" tabIndex={-1} aria-labelledby="stack-title">
      <div className="section-header">
        <h2 className="section-title" id="stack-title">Tech stack<span>.</span></h2>
        <div className="stack-filters" role="group" aria-label="Highlight tools by category">
          {[{ id: "all", label: "All" } as const, ...skillGroups].map(group => (
            <button key={group.id} type="button" aria-pressed={filter === group.id} onClick={() => highlight(group.id)}>
              {group.label}
            </button>
          ))}
        </div>
      </div>
      <div className="stack-studio">
        <div className="pad-stage">
          <div className="keypad">
            <Readout index={index} />
            <div className="pad-tray" role="toolbar" aria-label="Technology keys" aria-describedby="pad-help" onKeyDown={navigate}>
              {skills.map((skill, i) => (
                <button key={skill.name} type="button" className="tool-key" data-mark={skill.mark} tabIndex={tabStop === i ? 0 : -1}
                  data-muted={filter !== "all" && skill.group !== filter}
                  aria-pressed={skill === active} aria-controls="tool-details" aria-label={skill.name}
                  onClick={() => select(skill)}>
                  <span className="keycap">
                    <SkillMark mark={skill.mark} />
                    {compactLabels[skill.mark] ? <>
                      <span className="full-label">{skill.name}</span>
                      <span className="short-label">{compactLabels[skill.mark]}</span>
                    </> : <span>{skill.name}</span>}
                  </span>
                </button>
              ))}
              <button className="tool-key terminal-key" type="button" tabIndex={tabStop === skills.length ? 0 : -1}
                aria-label="Open terminal" aria-haspopup="dialog" onClick={() => { setTabStop(skills.length); onTerminal(active); }}>
                <span className="keycap"><TerminalWindowIcon weight="bold" /><span>Terminal</span></span>
              </button>
            </div>
            <div className="pad-feet" aria-hidden="true"><i /><i /></div>
          </div>
          <p className="pad-help" id="pad-help"><HandTapIcon size={16} /> Select a key or use the arrow keys</p>
        </div>
        <ToolDetails skill={active} onProject={onProject} onProfile={onProfile} onSelect={select} />
      </div>
    </section>
  );
});

export default Stack;
