
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { CircleHelp, SquareTerminal } from "lucide-react";
import { animate, LayoutGroup, motion, useInView } from "motion/react";
import { profile, skillGroups, skills, stats, type Skill, type SkillGroup } from "../../data/portfolio";

function SkillMark({ mark }: { mark: string }) {
  let glyph;
  switch (mark) {
    case "react": glyph = <><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1" fill="currentColor" /></>; break;
    case "node": glyph = <path d="M12 2l9 5v10l-9 5-9-5V7zM9 9v6m0-6 6 6m0-6v6" />; break;
    case "leaf": glyph = <path d="M12 22V8m0 11C2 15 6 8 12 2c6 6 10 13 0 17Z" />; break;
    case "db": glyph = <><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0" /></>; break;
    case "waves": glyph = <path d="M2 9c3-5 6 5 10 0s7 5 10 0M2 15c3-5 6 5 10 0s7 5 10 0" />; break;
    case "nodes": glyph = <><path d="M7 7l10 10M7 17 17 7" /><circle cx="5" cy="5" r="2.5" /><circle cx="19" cy="5" r="2.5" /><circle cx="5" cy="19" r="2.5" /><circle cx="19" cy="19" r="2.5" /></>; break;
    case "boxes": glyph = <path d="M3 14h18l-3 4-4 2H8l-4-3-1-3zm3 0V9h5v5m0-5V5h5v9m0-5h4v5" />; break;
    case "git": glyph = <><path d="M12 2 22 12 12 22 2 12 12 2zm-4 6 8 8m-4-4v5" /><circle cx="8" cy="8" r="1" /><circle cx="16" cy="16" r="1" /></>; break;
    case "TS": glyph = <><rect x="2" y="2" width="20" height="20" rx="3" /><path d="M5.5 8h6m-3 0v8m9.5-8h-4v4h4v4h-4" /></>; break;
    case "JS": glyph = <><rect x="2" y="2" width="20" height="20" rx="3" /><path d="M10 8v7l-1 1H6l-1-1m13-7h-4v4h4v4h-4" /></>; break;
    case "ex": glyph = <path d="M10 16H7a3 3 0 0 1 0-6h3v3H4m9-3 6 6m0-6-6 6" />; break;
    case "py": glyph = <><path d="M12 3H8a3 3 0 0 0-3 3v3H3v5a3 3 0 0 0 3 3h4v-5h6a2 2 0 0 0 2-2V6a3 3 0 0 0-3-3h-3zm0 18h4a3 3 0 0 0 3-3v-3h2v-4a3 3 0 0 0-3-3m-8 9v2a2 2 0 0 0 2 2" /><circle cx="9" cy="6" r=".65" /><circle cx="15" cy="18" r=".65" /></>; break;
    default: glyph = <circle cx="12" cy="12" r="8" />;
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">{glyph}</svg>;
}

function SkillMatrix({ high }: { high: boolean }) {
  const [filter, setFilter] = useState<SkillGroup | "all">("all");
  const [selected, setSelected] = useState<Skill | null>(null);
  const [preview, setPreview] = useState<Skill | null>(null);
  const current = preview ?? selected;
  const visible = filter === "all" ? skills : skills.filter(({ group }) => group === filter);
  return (
    <div className="surface matrix">
      <div className="bento-heading"><h3>Skill matrix</h3><span>{visible.length} shown</span></div>
      <LayoutGroup id="skill-matrix">
        <div className="skill-filters" role="group" aria-label="Filter skills">
          {[{ id: "all", label: "All" } as const, ...skillGroups].map(({ id, label }) => (
            <button type="button" aria-pressed={filter === id} key={id} onClick={() => {
              setFilter(id);
              setPreview(null);
              setSelected(null);
            }}>
              {filter === id && (high ? <motion.span className="skill-selection" layoutId="skill-selection" /> : <span className="skill-selection" />)}
              <span>{label}</span>
            </button>
          ))}
        </div>
        <div className="skill-grid">
          {visible.map((skill, index) => (
            <motion.button layout={high ? "position" : false} key={skill.name} type="button" className="skill-tile"
              initial={high ? { opacity: 0.82, y: 6 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: high ? 0.26 : 0, delay: high ? Math.min(index, 5) * 0.028 : 0 }}
              data-connected={current?.name === skill.name || current?.related.includes(skill.name) || undefined}
              aria-pressed={selected?.name === skill.name} aria-label={skill.name + ", show connections"}
              style={{ "--skill-color": skill.color } as CSSProperties}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") setPreview(skill); }}
              onPointerLeave={(event) => { if (event.pointerType !== "touch" && !event.currentTarget.matches(":focus-visible")) setPreview(null); }}
              onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setPreview(skill); }}
              onBlur={() => setPreview(null)}
              onClick={() => setSelected((previous) => previous?.name === skill.name ? null : skill)}>
              <SkillMark mark={skill.mark} /><span>{skill.name}</span>
            </motion.button>
          ))}
        </div>
      </LayoutGroup>
      <p className="matrix-detail">
        {current ? <><strong>{current.name}</strong> connects with {current.related.join(", ")}.</>
          : <><CircleHelp size={15} /> Select a skill to see related tools.</>}
      </p>
    </div>
  );
}

const commands = ["help", "whoami", "stack", "contact", "clear"] as const;
type Command = typeof commands[number];
const output: Record<Exclude<Command, "clear">, string> = {
  help: "Commands: whoami, stack, contact, clear",
  whoami: profile.name + " — " + profile.role + " in " + profile.location + ".",
  stack: skills.map(({ name }) => name).join(" · "),
  contact: "Use the form in #contact or connect on LinkedIn.",
};

function Terminal() {
  const [command, setCommand] = useState("");
  const [lines, setLines] = useState<{ id: number; command: string; text: string }[]>([]);
  const history = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  const execute = (input: string) => {
    const value = input.trim().toLowerCase();
    if (!value) return;
    setCommand("");
    if (value === "clear") { setLines([]); return; }
    const text = Object.hasOwn(output, value) ? output[value as keyof typeof output] : "Unknown command. Type help to list commands.";
    const id = nextId.current++;
    setLines((previous) => [...previous.slice(-19), { id, command: value, text }]);
  };
  const submit = (event: FormEvent) => { event.preventDefault(); execute(command); };
  useEffect(() => {
    if (history.current) history.current.scrollTop = history.current.scrollHeight;
  }, [lines]);

  return (
    <div className="surface terminal">
      <div className="bento-heading"><h3><SquareTerminal size={18} /> Terminal</h3></div>
      <div className="terminal-history" ref={history} role="log" aria-label="Terminal output" data-lenis-prevent>
        {!lines.length && <p>Type <strong>help</strong> to get started.</p>}
        {lines.map((line) => <div className="terminal-entry" key={line.id}><p className="terminal-command">$ {line.command}</p><p>{line.text}</p></div>)}
      </div>
      <form className="terminal-input" onSubmit={submit}>
        <span aria-hidden="true">$</span>
        <input aria-label="Terminal command" autoComplete="off" spellCheck={false} maxLength={48} placeholder="Enter a command" value={command} onChange={(event) => setCommand(event.target.value)} />
        <button type="submit">Run</button>
      </form>
      <div className="terminal-presets" role="group" aria-label="Preset commands">
        {commands.map((preset) => <button type="button" key={preset} onClick={() => execute(preset)}>{preset}</button>)}
      </div>
    </div>
  );
}

function Stats({ high }: { high: boolean }) {
  const tile = useRef<HTMLDivElement>(null);
  const inView = useInView(tile, { once: true, amount: 0.4 });
  useEffect(() => {
    const element = tile.current;
    if (!high || !inView || !element) return;
    const counters = Array.from(element.querySelectorAll<HTMLElement>(".stat-number"));
    const animations = counters.map((counter, index) => animate(0, stats[index].value, {
      duration: 0.78, delay: index * 0.11, ease: "easeOut",
      onUpdate: (value) => { counter.textContent = String(Math.round(value)).padStart(2, "0"); },
    }));
    return () => {
      animations.forEach((animation) => animation.stop());
      counters.forEach((counter, index) => { counter.textContent = String(stats[index].value).padStart(2, "0"); });
    };
  }, [high, inView]);
  return (
    <div className="surface core-stats" ref={tile}>
      <h3>Portfolio stats</h3>
      <dl>{stats.map(({ value, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd><span className="sr-only">{value}</span><span className="stat-number" aria-hidden="true">{String(value).padStart(2, "0")}</span></dd>
        </div>
      ))}</dl>
    </div>
  );
}

export default function Stack({ high }: { high: boolean }) {
  return (
    <section className="section container" id="stack" tabIndex={-1} aria-labelledby="stack-title">
      <div className="section-header">
        <h2 className="section-title" id="stack-title">Toolkit<span>.</span></h2>
      </div>
      <div className="stack-bento"><SkillMatrix high={high} /><Terminal /><Stats high={high} /></div>
    </section>
  );
}
