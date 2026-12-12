import { useEffect, useRef } from "react";
import { profile } from "../../data/portfolio";

const lines = ["Students apply online.", "Staff review requests", "in one dashboard."];

export function Story({ high }: { high: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const element = heading.current;
    if (!high || !element) return;
    const words = Array.from(element.querySelectorAll(".story-word"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const range = Math.min(innerHeight * 0.34, box.height + 96);
      const progress = (innerHeight * 0.85 - box.top) / range;
      words.forEach((word, index) => word.classList.toggle("lit", progress > index / words.length));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", queue, { passive: true });
        window.addEventListener("resize", queue);
      } else {
        window.removeEventListener("scroll", queue);
        window.removeEventListener("resize", queue);
      }
      queue();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [high]);

  return (
    <section className="story section container" aria-labelledby="story-title">
      <div className="story-caption">
        <p className="micro">NIT Andhra Pradesh</p>
        <h2 className="heading-2" ref={heading} id="story-title">
          {lines.map(line => (
            <span key={line} className="story-line">{line.split(" ").map((word, i) => (
              <span className="story-word" key={i}>{word} </span>
            ))}</span>
          ))}
        </h2>
        <p>I built the admin dashboard for the institute’s first official hostel website.</p>
      </div>
      <RoomFlow />
    </section>
  );
}

export function NotFound() {
  return (
    <main className="container missing">
      <img src="/assets/monogram.svg" alt={profile.name} width={64} height={64} />
      <h1 className="heading-2">404 · Page not found</h1>
      <a className="button button-md button-primary" href="/">Back to the portfolio</a>
    </main>
  );
}

const layers = [
  { label: "Room request", shape: <path d="M33 29H68M33 52H116V72H33ZM33 88H75V116H33ZM87 88H116V116H87Z" /> },
  { label: "Role check", shape: <path d="M75 24Q98 40 116 40V72Q116 103 75 126Q34 103 34 72V40Q52 40 75 24ZM54 71L70 87L96 58" /> },
  { label: "Staff review", shape: <path d="M30 28H120V122H30ZM30 48H120M51 48V122M65 66H105M65 85H99M65 104H86" /> },
];

function RoomFlow() {
  return (
    <svg className="room-flow" role="img" aria-label="A room request passes through a role check to staff for review"
      viewBox="0 0 510 342" fill="none" stroke="currentColor">
      <g strokeDasharray="3 5" opacity=".4">
        <path d="M14 88H485M14 172H485M14 256H485M44 28V308M182 3V337M320 28V308" />
        <path d="M10 242L365 60M10 160L318 2M10 106L365 284M10 190L302 338" />
      </g>
      {[2, 1, 0].map(i => (
        <g key={i} transform={"translate(0 " + i * 84 + ")"}>
          <g className={"flow-layer layer-" + i}>
            <path d="M44 88v10l138 68 138-68V88l-138 68Z" fill="#181818" />
            <g transform="matrix(.92 .453 -.92 .453 182 20)" strokeWidth="1.5">
              <rect width="150" height="150" fill="#000" fillOpacity=".89" />
              <rect x="7" y="7" width="136" height="136" strokeDasharray="4 5" opacity=".6" />
              <g stroke="var(--accent)" strokeWidth="3">{layers[i].shape}</g>
            </g>
          </g>
          <path d="M320 88h24l16-16H477" />
          <circle cx="320" cy="88" r="4" stroke="none" fill="var(--accent)" />
          <text x="360" y="60" stroke="none" fill="#eeeeee">{layers[i].label}</text>
        </g>
      ))}
    </svg>
  );
}
