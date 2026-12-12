import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { motion, useSpring } from "motion/react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ArrowUpRight";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/ArrowsClockwise";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/ArrowCounterClockwise";
import { ListBulletsIcon } from "@phosphor-icons/react/ListBullets";
import { experience, profile, type Position } from "../../data/portfolio";
import { BadgeBarcode, BadgePrint, Lanyard } from "../ui/BadgeArt";

interface ExperienceProps {
  high: boolean;
  onProfile: (item: Position) => void;
}

interface BadgeProps extends ExperienceProps {
  role: Position;
  number: number;
  open: boolean;
  flip: () => void;
}

function RoleBadge({ role, number, high, open, flip, onProfile }: BadgeProps) {
  const front = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const swing = useSpring(0, { stiffness: 90, damping: 10, mass: .9 });

  useEffect(() => {
    if (open || !high) swing.set(0);
  }, [high, open, swing]);

  function lean(event: PointerEvent<HTMLElement>) {
    if (!high || open || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    swing.set((.5 - (event.clientX - bounds.left) / bounds.width) * 7);
  }

  function turn() {
    const focused = document.activeElement;
    if (focused instanceof HTMLElement && front.current?.parentElement?.contains(focused)) focused.blur();
    flip();
    // Keep keyboard focus on the same badge when it turns over.
    requestAnimationFrame(() => (open ? front : back).current?.focus({ preventScroll: true }));
  }

  return (
    <article className="role-badge" data-role={role.id} id={"badge-" + role.id} aria-label={role.company}
      onPointerMove={lean} onPointerLeave={() => swing.set(0)}
      onKeyDown={event => { if (open && event.key === "Escape") turn(); }}>
      <motion.div className="badge-pivot" style={{ rotate: high ? swing : 0 }}>
        <div className="badge-hanger" data-open={open}>
          <Lanyard />
          <div className="badge-sleeve">
            <button className="badge-face badge-front" type="button" ref={front} aria-hidden={open}
              tabIndex={open ? -1 : 0} onClick={turn} aria-controls={"details-" + role.id}>
              <span className="badge-shoulders">
                <span>{role.focus}</span><span className="badge-ordinal">{String(number).padStart(2, "0")}</span>
              </span>
              <BadgePrint area={role.id} />
              <span className="badge-caption">
                <span className="badge-dates">{role.dates}</span>
                <strong>{role.company}</strong>
                <span className="badge-role">{role.role}</span>
              </span>
              <span className="badge-footer">
                <BadgeBarcode />
                <span>View work <ArrowsClockwiseIcon size={18} weight="bold" /></span>
              </span>
            </button>
            <div className="badge-face badge-back" id={"details-" + role.id} aria-hidden={!open}>
              <div className="badge-shoulders">
                <span>{role.focus}</span><img src={role.logo} alt="" width={32} height={32} loading="lazy" />
              </div>
              <div className="badge-caption">
                <span className="badge-dates">{role.dates}</span>
                <h3>{role.company}</h3>
                <p className="badge-role">{role.role}</p>
              </div>
              <ul className="badge-points">{role.points.map(point => <li key={point}>{point}</li>)}</ul>
              <ul className="badge-tools" aria-label="Tools and methods">{role.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
              <div className="badge-footer">
                <button type="button" ref={back} tabIndex={open ? 0 : -1} onClick={turn} aria-label={"Flip back to " + role.company}>
                  <ArrowCounterClockwiseIcon size={17} weight="bold" /> Back
                </button>
                <button type="button" tabIndex={open ? 0 : -1} aria-haspopup="dialog" onClick={() => onProfile(role)}
                  aria-label={"Open recruiter view for " + role.company}>
                  Recruiter view <ArrowUpRightIcon size={17} weight="bold" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </article>
  );
}

export default function Experience({ high, onProfile }: ExperienceProps) {
  const [open, setOpen] = useState<string[]>([]);
  const [visible, setVisible] = useState(0);
  const [compare, setCompare] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const allOpen = open.length === experience.length;

  useEffect(() => {
    const track = rail.current;
    if (!track) return;
    const badges = Array.from(track.children);
    const observer = new IntersectionObserver(entries => {
      if (track.scrollWidth <= track.clientWidth) return;
      for (const entry of entries) {
        if (entry.intersectionRatio >= .75) setVisible(badges.indexOf(entry.target));
      }
    }, { root: track, threshold: .75 });
    badges.forEach(badge => observer.observe(badge));
    return () => observer.disconnect();
  }, []);

  function show(index: number, focus: boolean) {
    setCompare(false);
    // The track needs a layout box again when returning from the compact list.
    requestAnimationFrame(() => {
      const track = rail.current;
      const target = track?.children[index] as HTMLElement | undefined;
      if (!track || !target) return;
      if (track.scrollWidth > track.clientWidth) {
        track.scrollTo({ left: target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2,
          behavior: high && !compare ? "smooth" : "instant" });
      }
      if (focus) target.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus({ preventScroll: true });
    });
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const current = (event.target as HTMLElement).closest(".role-badge");
    if (!current) return;
    const index = Array.from(event.currentTarget.children).indexOf(current);
    const count = experience.length;
    const destination: Record<string, number> = {
      ArrowRight: (index + 1) % count, ArrowLeft: (index + count - 1) % count, Home: 0, End: count - 1,
    };
    if (!Object.hasOwn(destination, event.key)) return;
    event.preventDefault();
    show(destination[event.key], true);
  }

  return (
    <section className="section container experience-section" id="experience" tabIndex={-1} aria-labelledby="experience-title">
      <div className="section-header">
        <h2 className="section-title" id="experience-title">Experience<span>.</span></h2>
        <div className="experience-actions">
          <button type="button" className="badge-flip-all" onClick={() => setOpen(allOpen ? [] : experience.map(role => role.id))}>
            <ArrowsClockwiseIcon size={18} />{allOpen ? "Show fronts" : "Flip all"}
          </button>
          <a className="button button-secondary" href={profile.resume} target="_blank" rel="noreferrer">
            View résumé <ArrowUpRightIcon size={16} />
          </a>
        </div>
      </div>
      <div className="badge-selector" role="group" aria-label="Choose a role">
        {experience.map((role, index) => (
          <button type="button" key={role.id} aria-pressed={!compare && visible === index} aria-controls={"badge-" + role.id}
            onClick={event => show(index, event.detail === 0)}>{role.focus}</button>
        ))}
        <button type="button" aria-label="Compare all roles" aria-pressed={compare} aria-controls="role-comparison"
          onClick={() => setCompare(true)}><ListBulletsIcon size={16} />All</button>
      </div>
      <div className="badge-rack" data-compare={compare}>
        <div className="badge-track" ref={rail} data-lenis-prevent-horizontal onKeyDown={navigate}>
          {experience.map((role, index) => (
            <RoleBadge key={role.id} role={role} number={index + 1} high={high} onProfile={onProfile} open={open.includes(role.id)}
              flip={() => setOpen(old => old.includes(role.id) ? old.filter(id => id !== role.id) : [...old, role.id])} />
          ))}
        </div>
      </div>
      <ol className="role-comparison" id="role-comparison" aria-label="All roles">
        {compare && experience.map(role => (
          <li key={role.id} data-role={role.id}>
            <button type="button" aria-haspopup="dialog" onClick={() => onProfile(role)}>
              <span className="role-thumb" aria-hidden="true"><BadgePrint area={role.id} /><BadgeBarcode /></span>
              <span className="role-summary">
                <span className="badge-dates">{role.dates}</span>
                <strong>{role.company}</strong>
                <span>{role.role}</span>
                <span>{role.headline}</span>
              </span>
              <ArrowUpRightIcon size={17} />
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
