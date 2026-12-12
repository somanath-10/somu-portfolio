import { useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ArrowUpRight";
import { ArrowElbowDownLeftIcon } from "@phosphor-icons/react/ArrowElbowDownLeft";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/MagnifyingGlass";
import { XCircleIcon } from "@phosphor-icons/react/XCircle";
import { profile, type Position, type Project, type SectionId, type Skill } from "../../data/portfolio";
import { catalogue, filters, resultId, search, type Result, type SearchFilter } from "../../data/search";
import { SearchArt, Viewfinder } from "./SearchArt";
import Modal from "./Modal";

type Props = {
  high: boolean;
  system: boolean;
  cobalt: boolean;
  onClose: () => void;
  onNavigate: (section: SectionId, project?: Project) => void;
  onProfile: (role?: Position) => void;
  onSkill: (skill: Skill) => void;
  onMotion: () => void;
  onAccent: () => void;
};

function actionLabel(item: Result) {
  if (item.group === "Projects") return "Explore project";
  if (item.group === "Skills") return "Show in tech stack";
  if (item.group === "Roles") return "View experience";
  switch (item.shortcut) {
    case "github": case "linkedin": case "resume": return "Open in new tab";
    case "theme": case "motion": return "Apply setting";
    case "profile": return "Open recruiter view";
    default: return "Go to section";
  }
}

function Preview({ item, position, open }: { item: Result; position: number; open: () => void }) {
  const label = actionLabel(item);
  const external = item.group === "Shortcuts" && ["github", "linkedin", "resume"].includes(item.shortcut);
  return (
    <button className="search-preview" type="button" onClick={open} aria-label={label + ", " + item.label}>
      <span className="search-lens" aria-hidden="true">
        <Viewfinder position={position} />
        <span key={resultId(item)} className="search-object"><SearchArt item={item} /></span>
        <span className="lens-corners" />
      </span>
      <span className="search-caption" key={resultId(item)}>
        <span className="micro">{item.group === "Roles" ? item.role.dates : item.detail}</span>
        <strong>{item.label}</strong>
        <span className="search-description">{item.description}</span>
      </span>
      <span className="search-open">{label} {external ? <ArrowUpRightIcon size={18} /> : <ArrowRightIcon size={18} />}</span>
    </button>
  );
}

export default function Palette({ high, system, cobalt, onClose, onNavigate, onProfile, onSkill, onMotion, onAccent }: Props) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SearchFilter>("All");
  const [selected, setSelected] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const items = useMemo(() => catalogue(high, system, cobalt), [high, system, cobalt]);
  const matches = useMemo(() => search(items, query, filter), [items, query, filter]);
  const cursor = Math.min(selected, Math.max(0, matches.length - 1));
  const active = matches[cursor];

  function run(item: Result) {
    switch (item.group) {
      case "Projects": return onNavigate("work", item.project);
      case "Skills": return onSkill(item.skill);
      case "Roles": return onProfile(item.role);
      case "Shortcuts": {
        const id = item.shortcut;
        switch (id) {
          case "profile": return onProfile();
          case "theme": onAccent(); break;
          case "motion": onMotion(); break;
          case "github": case "linkedin": case "resume":
            window.open(profile[id], "_blank", "noopener,noreferrer");
            break;
          default: return onNavigate(id);
        }
        onClose();
      }
    }
  }

  // Keep the input and list inside the visible screen when a phone keyboard opens.
  useLayoutEffect(() => {
    const viewport = window.visualViewport;
    const dialog = input.current?.closest("dialog");
    if (!viewport || !dialog) return;
    const fit = () => {
      dialog.style.setProperty("--search-height", viewport.height + "px");
      dialog.style.setProperty("--search-top", viewport.offsetTop + "px");
    };
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
    };
  }, []);

  function refine(value: string, group: SearchFilter) {
    setQuery(value);
    setFilter(group);
    setSelected(0);
    if (list.current) list.current.scrollTop = 0;
    input.current?.focus({ preventScroll: true });
  }

  function handleKeys(event: KeyboardEvent<HTMLInputElement>) {
    if (!active || event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = (cursor + (event.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length;
      setSelected(next);
      list.current?.children[next]?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(active);
    }
  }

  const count = matches.length + (matches.length === 1 ? " result" : " results");
  const restricted = !active && filter !== "All" && search(items, query, "All").length > 0;

  return (
    <Modal label="palette-title" kind="palette" high={high} onClose={onClose}>
      <div className="palette-content">
        <h2 id="palette-title" className="sr-only">Search portfolio</h2>
        <div className="palette-search">
          <MagnifyingGlassIcon size={26} weight="bold" aria-hidden="true" />
          <input ref={input} size={1} data-autofocus aria-label="Search portfolio" placeholder="Search projects, skills, roles…"
            type="text" role="combobox" autoComplete="off" spellCheck={false} enterKeyHint="go"
            aria-expanded={Boolean(active)} aria-autocomplete="list" aria-controls="palette-results"
            aria-activedescendant={active ? "result-" + resultId(active) : undefined}
            value={query} onChange={event => refine(event.target.value, filter)} onKeyDown={handleKeys} />
          {query && <button type="button" aria-label="Clear search" onClick={() => refine("", filter)}>
            <XCircleIcon size={22} weight="fill" />
          </button>}
        </div>
        <div className="search-filters" role="group" aria-label="Filter search results">
          {filters.map(name => (
            <button type="button" key={name} aria-pressed={filter === name} onClick={() => refine(query, name)}>{name}</button>
          ))}
          <span className="search-count" role="status">{count}</span>
        </div>
        <div className="search-body" data-empty={!active}>
          <div id="palette-results" className="palette-results" role="listbox" aria-label="Search results" ref={list} data-lenis-prevent>
            {matches.map((item, index) => (
              <button type="button" role="option" tabIndex={-1} key={resultId(item)} id={"result-" + resultId(item)}
                aria-selected={index === cursor} onClick={() => run(item)}
                onPointerMove={event => { if (index !== cursor && event.pointerType === "mouse") setSelected(index); }}>
                <span className="search-thumb" aria-hidden="true"><SearchArt item={item} small /></span>
                <span className="search-label">{item.label}<small>{item.detail}</small></span>
                {index === cursor && <ArrowElbowDownLeftIcon size={18} aria-hidden="true" />}
              </button>
            ))}
          </div>
          {active ? <Preview item={active} position={cursor} open={() => run(active)} /> : (
            <div className="palette-empty">
              <MagnifyingGlassIcon size={32} />
              <p>{restricted ? "No matches in " + filter.toLowerCase() : "No results found"}</p>
              <button type="button" onClick={() => refine(restricted ? query : "", "All")}>
                {restricted ? "Search all categories" : "Clear search"} <ArrowRightIcon size={16} />
              </button>
            </div>
          )}
        </div>
        <div className="palette-help" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
          <span><kbd>Enter</kbd> Open</span>
          <span><kbd>Esc</kbd> Close</span>
        </div>
      </div>
    </Modal>
  );
}
