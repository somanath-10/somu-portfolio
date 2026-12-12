import { useId, useState } from "react";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/ArrowsClockwise";
import { profile } from "../../data/portfolio";

export function PaperFlight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 178" className="mail-flight" fill="none">
      <circle cx="6" cy="69" r="4" fill="currentColor" />
      <path className="flight-trail" d="M16 71C80 86 96 153 178 147C297 138 236 27 186 66C145 99 224 184 348 93"
        stroke="currentColor" strokeDasharray="5 8" strokeLinecap="round" strokeWidth="2" />
      <g className="flight-plane">
        <g fill="currentColor" strokeLinejoin="round">
          <path d="M317 55 488 17 369 91Z" stroke="currentColor" />
          <path d="M369 91 488 17 377 142Z" fill="var(--plane-crease)" />
          <path d="M377 142 389 96 488 17Z" fill="var(--plane-shadow)" />
          <path d="M385 95 488 17 443 136Z" stroke="currentColor" />
          <path d="M317 55 488 17 369 91Z" fill="#fff" opacity=".23" />
          <path d="m318 55 169-38-101 78 57 40" stroke="white" strokeOpacity=".5" fill="none" />
        </g>
      </g>
    </svg>
  );
}

const designs = ["portrait", "knot", "monogram"] as const;

export function Postage() {
  const id = useId();
  const [index, setIndex] = useState(0);
  const design = designs[index];
  return (
    <div className="postage">
      <button className="stamp-change" type="button" title="Change stamp"
        aria-label={"Change stamp, currently " + design} onClick={() => setIndex((index + 1) % designs.length)}>
        <svg key={design} aria-hidden="true" viewBox="0 0 90 108" className="stamp-print">
          <defs>
            <mask id={id}>
              <rect width="90" height="108" fill="white" stroke="black" strokeWidth="5"
                strokeDasharray=".01 8.99" strokeLinecap="round" />
            </mask>
          </defs>
          <g mask={"url(#" + id + ")"}>
            <rect width="90" height="108" fill="#fffdf4" />
            <svg x="7" y="7" width="76" height="94" overflow="hidden">
              {design === "portrait" && <>
                <rect width="76" height="94" fill="var(--accent)" />
                <image className="stamp-photo" href={profile.portrait} x="-17" y="2" width="110" height="110" />
              </>}
              {design === "knot" && <>
                <rect width="76" height="94" fill="#ffa56b" />
                <image href={import.meta.env.BASE_URL + "assets/obsidian-knot-mobile.webp"} x="-18" y="-9" width="112" height="112" />
              </>}
              {design === "monogram" && <>
                <rect width="76" height="94" fill="#adc1ff" />
                <path d="M50 30H30l-9 9v8h20v8l-9 9H20M45 30l10 10v8l-8 7 9 9"
                  stroke="#131947" strokeWidth="4" strokeLinecap="square" fill="none" />
              </>}
              <rect width="76" height="94" stroke="#161722" strokeWidth="2" fill="none" />
            </svg>
          </g>
        </svg>
        <span className="stamp-swap"><ArrowsClockwiseIcon size={16} weight="bold" aria-hidden="true" /></span>
      </button>
      <svg className="postmark" aria-hidden="true" viewBox="0 0 152 84" fill="none" stroke="currentColor" strokeWidth="1.5">
        <g transform="rotate(-16 42 42)">
          <circle cx="42" cy="42" r="39" />
          <circle cx="42" cy="42" r="34" strokeWidth="1" />
          <text x="43" y="31" textAnchor="middle" fill="currentColor" stroke="none">{profile.location.toUpperCase()}</text>
          <path d="M15 38H69M15 47H69M29 57H55M37 64H47" />
        </g>
        {[22, 32, 42, 52, 62].map(y => <path key={y} transform={"translate(83 " + y + ")"} d="M0 0C20 11 43-12 66-2" />)}
      </svg>
    </div>
  );
}

export function Envelope() {
  return (
    <svg aria-hidden="true" className="mail-envelope" viewBox="0 0 600 440" preserveAspectRatio="none">
      <path fill="#284ad3" d="M0 0H600V440H0Z" />
      <path fill="#2342be" d="M0 440 300 152 600 440Z" />
      <path fill="#3150d9" d="M0 440 300 160 600 440Z" />
      <path fill="#1e37aa" d="M0 4 283 202Q300 218 317 202L600 4V0H0Z" />
      <path fill="#4666ed" stroke="#7897ff" strokeWidth="2" d="M0 0 283 186Q300 202 317 186L600 0Z" />
    </svg>
  );
}
