import { useEffect, useRef, useState, type FormEvent } from "react";
import { TerminalWindowIcon } from "@phosphor-icons/react/TerminalWindow";
import { experience, profile, projects, skillGroups, skills, stats, type Skill } from "../../data/portfolio";
import Modal from "./Modal";

const responses = {
  help: "Try whoami, projects, stack, stats, contact, clear or inspect React.",
  whoami: profile.name + " · " + profile.role + " in " + profile.location + ".\n" + profile.tagline,
  projects: projects.map(({name, kind}) => name + " / " + kind).join("\n"),
  stack: skills.map(({ name }) => name).join(" · "),
  stats: stats.map(({ value, label }) => value + " " + label.toLowerCase()).join("\n"),
  contact: "Send a message through the contact form or connect on LinkedIn.",
};

function describe(command: string) {
  const value = command.toLowerCase();
  if (Object.hasOwn(responses, value)) return responses[value as keyof typeof responses];
  if (!value.startsWith("inspect ")) return "Unknown command. Type help to see commands.";
  const tool = skills.find(s => s.name.toLowerCase() === value.slice(8).trim());
  if (!tool) return "Unknown tool. Use stack to see all tools.";
  const group = skillGroups.find(g => g.id === tool.group);
  const uses = [
    ...projects.filter(p => p.stack.includes(tool.name)).map(p => p.name),
    ...experience.filter(e => e.stack.includes(tool.name)).map(e => e.company),
  ];
  return [
    tool.name + " / " + group?.label,
    uses.length ? "Used in " + uses.join(", ") : "",
    "Related tools · " + tool.related.join(", "),
  ].filter(Boolean).join("\n");
}

export default function StackTerminal({ high, skill, onClose }: { high: boolean; skill: Skill; onClose: () => void }) {
  const [command, setCommand] = useState("");
  const [lines, setLines] = useState(() => {
    const initial = "inspect " + skill.name;
    return [{ id: 0, command: initial, text: describe(initial) }];
  });
  const history = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const execute = (input: string) => {
    const value = input.trim();
    if (!value) return;
    if (input === command) setCommand("");
    if (value.toLowerCase() === "clear") { setLines([]); return; }
    const id = nextId.current++;
    setLines(previous => [...previous.slice(-19), { id, command: value, text: describe(value) }]);
  };
  const submit = (event: FormEvent) => { event.preventDefault(); execute(command); };
  useEffect(() => {
    if (history.current) history.current.scrollTop = history.current.scrollHeight;
  }, [lines]);

  return (
    <Modal kind="terminal" label="terminal-title" high={high} onClose={onClose}>
      <div className="terminal">
        <h2 className="title-3" id="terminal-title"><TerminalWindowIcon size={20} /> Terminal</h2>
        <div className="terminal-history" ref={history} role="log" aria-label="Terminal output" data-lenis-prevent>
          {!lines.length && <p>Type <strong>help</strong> to see commands.</p>}
          {lines.map(line => <div className="terminal-entry" key={line.id}>
            <p className="terminal-command">$ {line.command}</p><p>{line.text}</p>
          </div>)}
        </div>
        <form className="terminal-input" onSubmit={submit}>
          <span aria-hidden="true">$</span>
          <input data-autofocus aria-label="Terminal command" autoComplete="off" spellCheck={false} maxLength={48}
            placeholder="Enter a command" value={command} onChange={event => setCommand(event.target.value)} />
          <button type="submit" disabled={!command.trim()}>Run</button>
        </form>
        <div className="terminal-presets" role="group" aria-label="Preset commands">
          {["help", "whoami", "projects", "stats", "clear"].map(preset =>
            <button type="button" key={preset} onClick={() => execute(preset)}>{preset}</button>)}
        </div>
      </div>
    </Modal>
  );
}
