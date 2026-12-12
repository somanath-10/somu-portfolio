import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ArrowUpRight";
import { CaretLeftIcon } from "@phosphor-icons/react/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/CaretRight";
import { ListBulletsIcon } from "@phosphor-icons/react/ListBullets";
import { MonitorIcon } from "@phosphor-icons/react/Monitor";
import { experience, projects, profile, type Position, type SectionId } from "../../data/portfolio";
import { Monogram } from "../motion/Effects";
import { navigateTo } from "../motion/engine";
import FaqPixel, { type Topic } from "../ui/FaqPixel";

type Props = { onProfile: (role?: Position) => void };
type Question = {
  topic: Topic;
  label: string;
  title: string;
  answer: string;
  actions: ReactNode;
};

function Jump({ to, children }: { to: SectionId; children: string }) {
  return (
    <a href={"#" + to} onClick={event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigateTo(to);
    }}>{children}<ArrowRightIcon size={16} /></a>
  );
}

function External({ url, children }: { url: string; children: string }) {
  return <a href={url} target="_blank" rel="noreferrer">{children}<ArrowUpRightIcon size={16} /></a>;
}

function questions(onProfile: Props["onProfile"]): Question[] {
  return [
    {
      topic: "roles", label: "Roles", title: "What roles are you open to?",
      answer: "I’m open to full stack and AI engineering roles, especially on teams building web or mobile apps.",
      actions: <button type="button" aria-haspopup="dialog" onClick={() => onProfile()}>Recruiter view <ArrowUpRightIcon size={16} /></button>,
    },
    {
      topic: "location", label: "Location", title: "Where are you based?",
      answer: "I’m based in India and open to working with remote teams.",
      actions: <External url={profile.linkedin}>Connect on LinkedIn</External>,
    },
    {
      topic: "projects", label: "Projects", title: "Can I try the projects?",
      answer: "You can try each project with sample data. StudyNotion and Ecomzy also have live demos.",
      actions: <Jump to="work">Explore projects</Jump>,
    },
    {
      topic: "code", label: "Code", title: "Can I see the source code?",
      answer: "Yes. The code for each project is on GitHub.",
      actions: projects.map(project => <External key={project.id} url={project.repo}>{project.name}</External>),
    },
    {
      topic: "ai", label: "AI work", title: "What have you built with AI?",
      answer: "At DeepDrishti.ai, I built chatbots and AI agents to automate recurring tasks.",
      actions: <button type="button" aria-haspopup="dialog" onClick={() => onProfile(experience.find(role => role.id === "ai"))}>
        Explore my AI role <ArrowUpRightIcon size={16} />
      </button>,
    },
    {
      topic: "contact", label: "Contact", title: "How can we discuss a role?",
      answer: "Send me a short note about your team, the role and what you’re building.",
      actions: <><Jump to="contact">Contact form</Jump><External url={profile.linkedin}>LinkedIn</External></>,
    },
  ];
}

const pad = (value: number) => String(value).padStart(2, "0");

function Answer({ item }: { item: Question }) {
  return (
    <>
      <p>{item.answer}</p>
      <div className="faq-links">{item.actions}</div>
    </>
  );
}

function AnswerScreen({ item, index, count, onChange }: {
  item: Question; index: number; count: number; onChange: (index: number) => void;
}) {
  return (
    <div className="faq-stage">
      <div className="faq-monitor">
        <div className="monitor-bezel">
          <div className="monitor-glass" id="faq-answer" role="tabpanel" aria-labelledby={"ask-" + item.topic}>
            <div className="monitor-heading">
              <span className="monitor-counter" aria-hidden="true">{pad(index + 1)} / {pad(count)}</span>
              <span className="monitor-lights" aria-hidden="true">
                {Array.from({ length: count }, (_, i) => <i key={i} data-on={index === i} />)}
              </span>
            </div>
            <div className="monitor-live" aria-live="polite" aria-atomic="true">
              <div key={item.topic} className="monitor-response">
                <div className="monitor-topic">
                  <FaqPixel topic={item.topic} />
                  <h3>{item.title}</h3>
                </div>
                <Answer item={item} />
              </div>
            </div>
          </div>
        </div>
        <div className="monitor-chin">
          <div className="monitor-brand" aria-hidden="true"><Monogram /></div>
          <div className="monitor-vents" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</div>
          <span className="monitor-led" aria-hidden="true" key={item.topic} />
          <div className="monitor-controls">
            <button type="button" aria-label="Previous question" onClick={() => onChange(index - 1)}>
              <CaretLeftIcon weight="bold" size={19} />
            </button>
            <button type="button" aria-label="Next question" onClick={() => onChange(index + 1)}>
              <CaretRightIcon weight="bold" size={19} />
            </button>
          </div>
        </div>
      </div>
      <div className="monitor-stand" aria-hidden="true" />
    </div>
  );
}

export default function Questions({ onProfile }: Props) {
  const [active, setActive] = useState(0);
  const [all, setAll] = useState(false);
  const tabs = useRef<HTMLDivElement>(null);
  const items = questions(onProfile);
  const count = items.length;

  function select(index: number, focus = false) {
    const next = (index + count) % count;
    setActive(next);
    if (focus) tabs.current?.querySelectorAll("button")[next].focus({ preventScroll: true });
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const dest: Record<string, number> = {
      ArrowRight: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, ArrowDown: active + 1,
      Home: 0, End: count - 1,
    };
    if (!Object.hasOwn(dest, event.key)) return;
    event.preventDefault();
    select(dest[event.key], true);
  }

  return (
    <section className="container section faq" id="faq" tabIndex={-1} aria-labelledby="faq-title">
      <div className="faq-layout">
        <div className="section-header">
          <h2 id="faq-title" className="section-title">Questions<span>.</span></h2>
          <button type="button" className="faq-view" onClick={() => setAll(!all)}>
            {all ? <><MonitorIcon size={18} />Monitor view</> : <><ListBulletsIcon size={18} />Read all</>}
          </button>
        </div>
        {all ? (
          <dl className="faq-list">
            {items.map(item => (
              <div className="faq-pair" key={item.topic}>
                <dt><FaqPixel topic={item.topic} />{item.title}</dt>
                <dd><Answer item={item} /></dd>
              </div>
            ))}
          </dl>
        ) : (
          <>
            <div role="tablist" aria-orientation="vertical" aria-label="Questions" className="faq-index" ref={tabs} onKeyDown={navigate}>
              {items.map((item, i) => (
                <button key={item.topic} role="tab" type="button" id={"ask-" + item.topic}
                  aria-selected={i === active} aria-controls="faq-answer" tabIndex={i === active ? 0 : -1}
                  onClick={() => select(i)}>
                  <span className="faq-num" aria-hidden="true">{pad(i + 1)}</span>
                  <span className="faq-full">{item.title}</span>
                  <span className="faq-short">{item.label}<span className="sr-only">. {item.title}</span></span>
                  <ArrowRightIcon size={22} />
                </button>
              ))}
            </div>
            <AnswerScreen item={items[active]} index={active} count={count} onChange={select} />
          </>
        )}
      </div>
    </section>
  );
}
