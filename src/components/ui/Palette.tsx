
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Code2, Compass, FileText, Gauge, Palette as PaletteIcon, Search } from "lucide-react";
import { profile, sections, type SectionId } from "../../data/portfolio";
import Modal from "./Modal";

export default function Palette({ high, system, cobalt, onClose, onNavigate, onMotion, onAccent }: {
  high: boolean; system: boolean; cobalt: boolean; onClose: () => void;
  onNavigate: (id: SectionId) => void; onMotion: () => void; onAccent: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const results = useRef<HTMLDivElement>(null);
  const exec = (action: () => void) => { action(); onClose(); };
  const external = (url: string) => exec(() => { window.open(url, "_blank", "noopener,noreferrer"); });
  const commands = [
    ...sections.map(({ id, label }) => ({ id, label: "Go to " + label, icon: Compass, run: () => onNavigate(id) })),
    { id: "theme", label: cobalt ? "Use acid lime accent" : "Use cobalt accent", icon: PaletteIcon, run: onAccent },
    ...(system ? [] : [{ id: "motion", label: high ? "Reduce motion" : "Enable high motion", icon: Gauge, run: onMotion }]),
    { id: "github", label: "Open GitHub", icon: Code2, run: () => external(profile.github) },
    { id: "resume", label: "Open résumé", icon: FileText, run: () => external(profile.resume) },
  ];
  const normalized = query.trim().toLocaleLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const filtered = commands.filter(({ label }) => label.toLocaleLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").includes(normalized));
  const cursor = Math.min(selected, Math.max(0, filtered.length - 1));
  const active = filtered[cursor];

  useEffect(() => {
    const item = results.current?.querySelector<HTMLElement>("[aria-selected=true]");
    item?.scrollIntoView({ block: "nearest" });
  }, [active?.id, cursor]);

  function handleKeys(event: KeyboardEvent<HTMLInputElement>) {
    if (!filtered.length || event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setSelected((cursor + direction + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      active.run();
    }
  }

  return (
    <Modal label="palette-title" kind="palette" high={high} onClose={onClose}>
      <div className="palette-content">
        <h2 id="palette-title" className="sr-only">Command palette</h2>
        <div className="palette-search"><Search size={20} />
          <input type="text" data-autofocus aria-label="Search commands" placeholder="Search commands…" role="combobox"
            autoComplete="off" aria-expanded="true" aria-autocomplete="list" aria-controls="palette-results"
            aria-activedescendant={active ? "command-" + active.id : undefined}
            value={query} onChange={(event) => { setQuery(event.target.value); setSelected(0); }} onKeyDown={handleKeys} />
        </div>
        <div className="palette-results" id="palette-results" role="listbox" aria-label="Commands" ref={results} data-lenis-prevent>
          {filtered.map(({ id, label, icon: Icon, run }, index) => (
            <button type="button" role="option" tabIndex={-1} key={id} id={"command-" + id} aria-selected={index === cursor}
              onClick={run} onMouseEnter={() => setSelected(index)}><Icon size={17} />{label}</button>
          ))}
        </div>
        {!filtered.length && <p className="palette-empty" role="status">No matching commands.</p>}
        <div className="palette-help"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>Enter</kbd> Run</span><span><kbd>Esc</kbd> Close</span></div>
      </div>
    </Modal>
  );
}
