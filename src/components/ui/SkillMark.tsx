import { AtomIcon } from "@phosphor-icons/react/Atom";
import { CircuitryIcon } from "@phosphor-icons/react/Circuitry";
import { WaveformIcon } from "@phosphor-icons/react/Waveform";
import { DatabaseIcon } from "@phosphor-icons/react/Database";
import { GitBranchIcon } from "@phosphor-icons/react/GitBranch";

const pieces = {
  native: <><rect x="5.5" y="1.5" width="13" height="21" rx="3" /><path d="M10 4h4M11 20h2" /><AtomIcon x="6" y="6" size={12} weight="bold" /></>,
  react: <>{[0,60,120].map(a => <ellipse key={a} cx="12" cy="12" rx="11" ry="4.25" transform={"rotate(" + a + " 12 12)"} />)}<circle cx="12" cy="12" r="2" stroke="none" fill="currentColor" /></>,
  node: <><path d="M12 1.5l9 5.25v10.5l-9 5.25-9-5.25V6.75Z" /><path d="M8.5 16V8l7 8V8" strokeWidth="2.5" /></>,
  leaf: <><path d="M12 1c.4 2.5 5.8 5.8 5.8 11.5 0 4.6-3.1 7.3-5.8 8.7-2.8-1.4-5.8-4.1-5.8-8.7C6.2 7.8 10 5.4 12 1Z" fill="currentColor" stroke="none" /><path d="m12 6 .7 11-.7 4.5-.7-4.5Z" fill="var(--legend-cutout)" stroke="none" /><path d="M12 20v3" /></>,
  db: <DatabaseIcon size={24} />,
  waves: <WaveformIcon size={24} weight="bold" />,
  nodes: <CircuitryIcon size={24} />,
  boxes: <g fill="currentColor" stroke="none">
    {[0,1,2,3,4,5,6,7,8].map((i) => <rect key={i} x={i < 5 ? 1 + i * 3.55 : i < 8 ? 4.55 + (i - 5) * 3.55 : 11.65} y={i < 5 ? 10 : i < 8 ? 6.45 : 2.9} width="3" height="3" rx=".3" />)}
    <path d="M.6 13.6h14c2 0 3-.3 3.9-1.1-1.4-1.3-1.4-3.2-.9-4.8 1.7.8 2.4 2 2.8 3.3 1.4-.3 2.5-.1 3.5.4-.7 1.8-2.2 2.8-4.7 2.7C17.6 18.3 14 21 8.4 21 4 21 1 18.5.6 13.6Z" />
  </g>,
  git: <><rect x="4" y="4" width="16" height="16" rx="2" fill="currentColor" stroke="none" transform="rotate(45 12 12)" /><GitBranchIcon size={14} x="5" y="5" weight="bold" color="var(--legend-cutout)" /></>,
  socket: <><circle cx="12" cy="12" r="10" /><path d="m17 4-9 9h3l-4 7 9-10h-3Z" fill="currentColor" stroke="none" /></>,
  ex: <path d="M10 12H2c0-6.7 8-6.7 8 0M2 12c0 6 6.5 6.5 8 2.5M13 7l9 10M22 7l-9 10" strokeWidth="1.3" />,
  py: <g fill="currentColor" stroke="none" fillRule="evenodd">
    <path d="M12 1c-5 0-5.4 1.5-5.4 3.6v1.8h6v1H4c-4.4 0-4.1 9.5 0 9.5h1.5v-2.1a3.8 3.8 0 0 1 3.8-3.5h5.3a2.8 2.8 0 0 0 2.8-2.9V4C17.4 2 16 1 12 1ZM9 3a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
    <path transform="rotate(180 12 12)" d="M12 1c-5 0-5.4 1.5-5.4 3.6v1.8h6v1H4c-4.4 0-4.1 9.5 0 9.5h1.5v-2.1a3.8 3.8 0 0 1 3.8-3.5h5.3a2.8 2.8 0 0 0 2.8-2.9V4C17.4 2 16 1 12 1ZM9 3a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
  </g>,
  s3: <><path d="m3 6 9-4 9 4-1.5 13-7.5 3-7.5-3Z" /><path d="m3 6 9 4 9-4m-9 4v12M7.5 4 16 8v7" /></>,
};

export type Mark = keyof typeof pieces | "TS" | "JS";

export default function SkillMark({ mark }: { mark: Mark }) {
  return (
    <svg className="skill-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {mark === "TS" || mark === "JS" ? <>
        <rect x="1.5" y="1.5" width="21" height="21" rx="2" stroke="none" fill="currentColor" />
        <text x="21" y="20" fontSize="12" fontWeight="700" textAnchor="end" fill="var(--legend-cutout)" stroke="none">{mark}</text>
      </> : pieces[mark]}
    </svg>
  );
}
