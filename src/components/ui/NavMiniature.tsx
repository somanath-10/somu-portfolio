import type { SectionId } from "../../data/portfolio";

// These small drawings use the same objects as the sections, with fewer details at dock size.
function Home() {
  return (
    <>
      <path d="M12 29 32 11 53 29V53Q53 57 49 57H16Q12 57 12 53Z" fill="#98958c" />
      <path d="M12 29 32 11 53 29V50Q53 54 49 54H16Q12 54 12 50Z" fill="#f8f4df" />
      <path d="M12 30 32 11 53 29V39L32 21 12 39Z" fill="#c3bfad" />
      <path d="M42 10H50V25H42Z" fill="#ece7d4" />
      <g className="mini-roof" strokeLinejoin="round">
        <path d="M8 33 32 12 56 33" fill="none" stroke="#626456" strokeWidth="9" strokeLinecap="round" />
        <path d="M8 30 32 9 56 30" fill="none" stroke="var(--accent)" strokeWidth="9" strokeLinecap="round" />
        <path d="M6 28 32 5 58 28" fill="none" stroke="white" strokeWidth="1.5" opacity=".6" />
      </g>
      <path d="M24 54V40Q24 35 29 35H35Q40 35 40 40V54Z" fill="#222429" />
      <path className="mini-door" d="M26 54V40Q26 37 29 37H35Q38 37 38 40V54Z" fill="#51545b" />
      <circle cx="35" cy="46" r="1.8" fill="var(--accent)" />
    </>
  );
}

function Tape() {
  return (
    <g transform="rotate(-9 32 32)">
      <rect x="3" y="14" width="58" height="40" rx="5" fill="#121216" stroke="#828386" />
      <rect x="3" y="11" width="58" height="40" rx="5" fill="#33353b" stroke="#97979a" strokeWidth="1.5" />
      <rect x="7" y="15" width="50" height="28" rx="3" fill="var(--accent)" />
      <path d="M9 20H55M9 38H55" stroke="#101112" strokeWidth="1.5" />
      <rect x="8" y="23" width="48" height="13" rx="5" fill="#111214" />
      <rect x="26" y="26" width="12" height="7" rx="1" fill="#989a98" />
      <path d="M29 26V33M35 26V33" stroke="#4d4c4d" />
      {[17,47].map(x => <g key={x} transform={"translate(" + x + " 29.5)"}>
        <circle r="5" fill="#f0eddf" />
        <path className="mini-reel" d="M-3.5 0H3.5M0-3.5V3.5" stroke="#131416" strokeWidth="2.5" />
      </g>)}
      <path d="M15 51 18 45H46L49 51Z" fill="#55575a" stroke="#151618" />
      <path d="M22 48H25M39 48H42" stroke="#111" strokeWidth="2" />
    </g>
  );
}

function Keypad() {
  return (
    <g transform="rotate(-6 32 32)">
      <rect x="4" y="9" width="56" height="50" rx="7" fill="#191a1c" stroke="#656569" />
      <rect x="4" y="5" width="56" height="49" rx="7" fill="#454548" stroke="#929297" />
      <rect x="8" y="15" width="48" height="36" rx="4" fill="#151619" />
      <path d="M11 10H23" stroke="#181818" strokeWidth="3" strokeDasharray="2 2" />
      <path d="M42 10H54" stroke="var(--accent)" strokeWidth="3" strokeDasharray="2 1" />
      {Array.from({ length: 12 }, (_, i) => {
        const fill = i === 1 ? "var(--accent)" : i === 11 ? "#ff884e" : i < 8 ? "#f6f3e7" : "#6c6d74";
        return <g key={i} transform={"translate(" + (10.5 + i % 4 * 11) + " " + (17 + Math.floor(i / 4) * 11) + ")"}>
          <g className={i === 1 || i === 11 ? "mini-switch" : undefined}>
            <rect y="2" width="10" height="8" rx="2" fill={i < 8 ? "#97958f" : "#39393b"} />
            <rect width="10" height="8" rx="2" fill={fill} />
          </g>
        </g>;
      })}
    </g>
  );
}

function Pass() {
  return (
    <g className="mini-pass">
      <g transform="rotate(10 32 12)">
        <rect x="12" y="13" width="40" height="48" rx="6" fill="#745f9e" />
        <rect x="12" y="11" width="40" height="47" rx="6" fill="#c4adff" stroke="#ebdfff" />
        <rect x="23" y="15" width="18" height="4" rx="2" fill="#201b29" />
        <path d="M26 2H38V15H26Z" fill="#585762" />
        <rect x="25" y="10" width="14" height="7" rx="2" fill="#d8d5cd" stroke="#43434a" />
        <circle cx="32" cy="28" r="5" fill="#231e2d" />
        <path d="M22 42Q22 34 32 34T42 42Z" fill="#231e2d" />
        <path d="M19 50H45" stroke="#211f2b" strokeWidth="5" strokeDasharray="2 2 1 2 4 2" />
      </g>
    </g>
  );
}

function Terminal() {
  return (
    <>
      <path d="M22 47H42V56H22Z" fill="#9a9586" />
      <rect x="13" y="55" width="38" height="5" rx="2" fill="#cec8b7" />
      <rect x="5" y="9" width="54" height="43" rx="6" fill="#a7a293" />
      <rect x="5" y="6" width="54" height="43" rx="6" fill="#e4decd" stroke="#fffbed" />
      <rect x="10" y="10" width="44" height="30" rx="5" fill="#111915" stroke="#898779" strokeWidth="2" />
      <g fill="var(--accent)">
        <rect x="22" y="17" width="4" height="7" />
        <rect className="mini-eye" x="38" y="17" width="4" height="7" />
        <path d="M22 27H26V30H38V27H42V31H38V34H26V31H22Z" />
      </g>
      <path d="M12 45H27" stroke="#45453e" strokeWidth="4" strokeDasharray="2 2" />
      <rect x="43" y="43" width="9" height="4" rx="2" fill="#44433e" />
    </>
  );
}

function Mail() {
  return (
    <g transform="rotate(7 32 32)">
      <path d="M4 25 28 7Q32 4 36 7L60 25V53H4Z" fill="#3452cb" />
      <g className="mini-letter">
        <rect x="10" y="13" width="44" height="36" rx="2" fill="#f6f3e9" />
        <path d="M13 17H51" stroke="#d54235" strokeDasharray="6 5" strokeWidth="3" />
        <rect x="39" y="21" width="11" height="12" fill="var(--accent)" stroke="#161722" />
        <path d="M15 25H31M15 30H26" stroke="#61606a" strokeWidth="2" />
      </g>
      <path d="M4 25 32 42 60 25V52Q60 57 55 57H9Q4 57 4 52Z" fill="#849fff" />
      <path d="M4 27 32 43 60 27V52Q60 57 55 57H9Q4 57 4 52Z" fill="#496ae8" />
      <path d="M5 55 29 38Q32 36 35 38L59 55Q58 58 54 58H10Q6 58 5 55Z" fill="#668aff" />
    </g>
  );
}

const artwork = { home: Home, work: Tape, stack: Keypad, experience: Pass, faq: Terminal, contact: Mail };

export default function NavMiniature({ id }: { id: SectionId }) {
  const Illustration = artwork[id];
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="nav-miniature">
      <Illustration />
    </svg>
  );
}
