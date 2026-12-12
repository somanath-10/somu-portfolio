import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ArrowUpRight";
import { ArrowLeftIcon } from "@phosphor-icons/react/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/ArrowRight";
import { CheckIcon } from "@phosphor-icons/react/Check";
import { LinkIcon } from "@phosphor-icons/react/Link";
import { FileTextIcon } from "@phosphor-icons/react/FileText";
import { GithubLogoIcon } from "@phosphor-icons/react/GithubLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/LinkedinLogo";
import { IdentificationCardIcon } from "@phosphor-icons/react/IdentificationCard";
import { StackIcon } from "@phosphor-icons/react/Stack";
import {
  experience, profile, profileEntries, projects,
  type ProfileEntry, type Project, type SectionId,
} from "../../data/portfolio";
import Modal from "./Modal";
import ProfileArt from "./ProfileArt";
import ProfilePass from "./ProfilePass";
import { ProjectArt } from "./ProjectArt";

type Props = {
  initial?: ProfileEntry;
  high: boolean;
  onClose: () => void;
  onNavigate: (section: SectionId, project?: Project) => void;
};

function ProfileLink({ entry }: { entry?: ProfileEntry }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const url = new URL(window.location.pathname, window.location.origin);
  url.hash = entry ? "profile/" + entry.id : "profile";

  useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url.href);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  const label = status === "copied" ? "Link copied" : "Copy profile link";
  return status === "manual"
    ? <input className="profile-url" readOnly autoFocus aria-label="Select and copy this profile link" value={url.href}
        onFocus={event => event.currentTarget.select()} />
    : <button type="button" className="profile-share" onClick={copy} title={label} aria-label={label}>
        {status === "copied" ? <CheckIcon size={18} /> : <LinkIcon size={18} />}
        <span aria-live="polite">{label}</span>
      </button>;
}

function Overview({ select }: { select: (item: ProfileEntry) => void }) {
  return (
    <div className="profile-index">
      <h3>Experience</h3>
      <ul className="profile-roles">
        {experience.map(role => (
          <li key={role.id}>
            <button type="button" data-entry={role.id} onClick={() => select(role)}>
              <img src={role.logo} alt="" width={40} height={40} />
              <span><strong>{role.company}</strong><small>{role.role}</small></span>
              <span className="profile-dates">{role.dates}</span>
              <ArrowRightIcon size={18} />
            </button>
          </li>
        ))}
      </ul>
      <h3>Selected projects</h3>
      <ul className="profile-projects">
        {projects.map(item => (
          <li key={item.id} data-project={item.id}>
            <button type="button" data-entry={item.id} onClick={() => select(item)}>
              <ProjectArt project={item.id} />
              <strong>{item.name}</strong>
              <small>{item.kind}</small>
              <ArrowRightIcon size={16} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Detail({ entry, onNavigate }: { entry: ProfileEntry; onNavigate: Props["onNavigate"] }) {
  const isRole = "company" in entry;
  return (
    <article className="profile-detail" data-entry={entry.id} data-project={isRole ? undefined : entry.id}>
      <div className="profile-visual">
        {isRole ? <ProfileArt area={entry.id} /> : <ProjectArt project={entry.id} />}
      </div>
      <div className="profile-credit">
        {isRole && <img src={entry.logo} width={40} height={40} alt="" />}
        <div>
          <p>{isRole ? entry.company : entry.kind} · {isRole ? entry.dates : entry.year}</p>
          {isRole && <p>{entry.role}</p>}
        </div>
      </div>
      <h3>{isRole ? entry.headline : entry.name}</h3>
      <p>{isRole ? entry.contribution : entry.summary}</p>
      <ul aria-label="Skills and tools" className="profile-skills">
        {entry.stack.map(tool => <li key={tool}>{tool}</li>)}
      </ul>
      {!isRole && (
        <div className="profile-project-actions">
          <button type="button" onClick={() => onNavigate("work", entry)}>
            Explore project <ArrowRightIcon size={16} />
          </button>
          <a href={entry.repo} target="_blank" rel="noreferrer"><GithubLogoIcon size={18} />Source</a>
          {entry.demo && <a href={entry.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRightIcon size={16} /></a>}
        </div>
      )}
    </article>
  );
}

export default function RecruiterView({ initial, high, onClose, onNavigate }: Props) {
  const [entry, setEntry] = useState(initial);
  const body = useRef<HTMLDivElement>(null);
  const previous = useRef(initial);
  const back = useRef<HTMLButtonElement>(null);
  const index = entry ? profileEntries.indexOf(entry) : -1;
  const count = profileEntries.length;

  // Keep focus in the open folder when the button that launched a detail disappears.
  useLayoutEffect(() => {
    const last = previous.current;
    if (entry === last) return;
    previous.current = entry;
    if (!entry) {
      body.current?.querySelector<HTMLButtonElement>(`button[data-entry="${last?.id}"]`)?.focus();
    } else {
      if (!last || !body.current?.contains(document.activeElement)) back.current?.focus({ preventScroll: true });
      if (body.current) body.current.scrollTop = 0;
    }
  }, [entry]);

  function step(direction: number) {
    setEntry(profileEntries[(index + direction + count) % count]);
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (!entry || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <Modal high={high} kind="profile" label="profile-label profile-title" onClose={onClose}>
      <div className="profile-head">
        <p id="profile-label" className="micro"><IdentificationCardIcon size={22} />Recruiter view</p>
        <ProfileLink key={entry?.id ?? "overview"} entry={entry} />
      </div>
      <div className="profile-body" ref={body} onKeyDown={handleKeys}>
        <ProfilePass high={high} />
        <div className="profile-pages">
          {entry ? (
            <>
              <div className="profile-pager">
                <button type="button" ref={back} onClick={() => setEntry(undefined)}><ArrowLeftIcon size={18} />Overview</button>
                <span aria-live="polite">
                  <span className="sr-only">{"company" in entry ? entry.company : entry.name}, </span>
                  {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
                <button type="button" className="icon-button" onClick={() => step(-1)} aria-label="Previous entry"
                  aria-keyshortcuts="ArrowLeft"><ArrowLeftIcon size={18} /></button>
                <button type="button" className="icon-button" onClick={() => step(1)} aria-label="Next entry"
                  aria-keyshortcuts="ArrowRight"><ArrowRightIcon size={18} /></button>
              </div>
              <Detail key={entry.id} entry={entry} onNavigate={onNavigate} />
            </>
          ) : <Overview select={setEntry} />}
        </div>
      </div>
      <div className="profile-actions">
        <div className="profile-shortcuts">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
            <GithubLogoIcon size={21} /><span>GitHub</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <LinkedinLogoIcon size={21} /><span>LinkedIn</span>
          </a>
          <button type="button" aria-label="Tech stack" title="Tech stack" onClick={() => onNavigate("stack")}>
            <StackIcon size={21} /><span>Tech stack</span>
          </button>
        </div>
        <button type="button" className="button button-secondary" onClick={() => onNavigate("contact")}>
          Get in touch <ArrowRightIcon size={16} />
        </button>
        <a className="button button-primary" href={profile.resume} target="_blank" rel="noreferrer">
          <FileTextIcon size={18} />View résumé<ArrowUpRightIcon size={16} />
        </a>
      </div>
    </Modal>
  );
}
