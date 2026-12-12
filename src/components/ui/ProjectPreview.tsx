
import { CircleCheck, CloudSun, Headphones, Layers, Mic, Package, Radio, ShoppingBag, Sun, Waves } from "lucide-react";
import { type CSSProperties, type ReactNode } from "react";
import type { ProjectId } from "../../data/portfolio";

const wave = Array.from({ length: 52 }, (_, index) =>
  11 + Math.abs(Math.sin(index * 1.13) * Math.cos(index * 0.17)) * 46,
);

const previewMeta = {
  podchamber: { name: "PodChamber", mode: "Studio", color: "#C8FF00" },
  studynotion: { name: "StudyNotion", mode: "My learning", color: "#B4A5FF" },
  ecomzy: { name: "Ecomzy", mode: "Shopping cart", color: "#81DEC2" },
  weather: { name: "Weather", mode: "Local conditions", color: "#97CAFF" },
} satisfies Record<ProjectId, { name: string; mode: string; color: string }>;

function PodPreview({ active }: { active: boolean }) {
  return (
    <div className="pod-preview">
      <div className="preview-title-line"><strong>Recording room</strong><span className="preview-pill"><i /> {active ? "Recording" : "Ready"}</span></div>
      <div className="preview-wave">{wave.map((height, index) => (
        <span key={index} style={{ "--bar-size": height + "px", "--bar-delay": (index % 13) * -0.09 + "s" } as CSSProperties} />
      ))}</div>
      <div className="preview-peers">
        <span><Mic size={13} /> Host <i /></span><span><Headphones size={13} /> Guest <i /></span>
      </div>
    </div>
  );
}

function StudyPreview({ active }: { active: boolean }) {
  return (
    <div className="study-preview">
      <div className="preview-title-line"><strong>TypeScript essentials</strong><span className="preview-pill">{active ? "75%" : "50%"} done</span></div>
      <div className="preview-progress"><span style={{ transform: "scaleX(" + (active ? 0.75 : 0.5) + ")" }} /></div>
      <div className="preview-lessons">
        <span><CircleCheck size={14} /> Your first types</span>
        <span><CircleCheck size={14} /> Functions &amp; interfaces</span>
        <span className={active ? "preview-lesson-complete" : "preview-lesson-next"}>{active ? <CircleCheck size={14} /> : <Layers size={14} />} Working with unions</span>
      </div>
    </div>
  );
}

function CartPreview({ active }: { active: boolean }) {
  return (
    <div className="cart-preview">
      <div className="preview-title-line"><strong>Your cart</strong><span className="preview-pill">{active ? 3 : 2} items</span></div>
      <div className="preview-cart-item"><span><ShoppingBag size={16} /></span><strong>Canvas tote</strong><small>× {active ? 2 : 1}</small><b>{active ? "$48" : "$24"}</b></div>
      <div className="preview-cart-item"><span><Package size={16} /></span><strong>Field notebook</strong><small>× 1</small><b>$12</b></div>
      <div className="preview-total"><span>Subtotal</span><strong key={String(active)}>{active ? "$60" : "$36"}</strong></div>
    </div>
  );
}

function WeatherPreview({ active }: { active: boolean }) {
  return (
    <div className="weather-preview">
      <div className="preview-title-line"><strong>{active ? "Bengaluru" : "Hyderabad"}</strong><span className="preview-pill">Sample forecast</span></div>
      <div className="preview-temperature">{active ? <CloudSun size={25} /> : <Sun size={25} />} <span key={String(active)}>{active ? "24°" : "29°"}</span><small>{active ? "Partly cloudy" : "Mostly sunny"}</small></div>
      <svg className="preview-weather-graph" viewBox="0 0 400 54" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 44H400M0 25H400M0 8H400" stroke="currentColor" opacity=".12" fill="none" />
        <path key={String(active)} pathLength="1" d={active ? "M0 35C35 36 61 23 100 26S160 9 200 15 260 21 300 17 366 12 400 22" : "M0 38C35 37 56 28 100 29S163 9 200 10 258 15 300 20 358 31 400 33"} stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    </div>
  );
}

const previews = {
  podchamber: PodPreview,
  studynotion: StudyPreview,
  ecomzy: CartPreview,
  weather: WeatherPreview,
};

const icons: Record<ProjectId, ReactNode> = {
  podchamber: <Waves size={15} />,
  studynotion: <Layers size={15} />,
  ecomzy: <ShoppingBag size={15} />,
  weather: <Radio size={15} />,
};

export default function ProjectPreview({ id, active = false, decorative = false }: {
  id: ProjectId; active?: boolean; decorative?: boolean;
}) {
  const meta = previewMeta[id];
  const Preview = previews[id];
  return (
    <div className={"project-preview preview-" + id} aria-hidden={decorative || undefined} data-active={active}
      style={{ "--preview-color": meta.color } as CSSProperties}>
      <div className="preview-shell">
        <div className="preview-chrome"><span>{icons[id]} {meta.name}</span><span>{meta.mode}</span></div>
        <Preview active={active} />
      </div>
    </div>
  );
}
