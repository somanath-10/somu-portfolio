import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/ArrowsClockwise";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react/PaperPlaneTilt";
import { profile, skills, type Skill } from "../../data/portfolio";
import SkillMark from "./SkillMark";

// Condensed sign lettering. Keep the crossbars thick enough to span the hinge.
const outlines: Record<string, string> = {
  S: "M55 27H41V23Q41 13 30 13T19 23Q19 30 29 34L41 40Q56 47 56 64Q56 87 30 87Q4 87 4 63V59H18V64Q18 75 30 75T42 64Q42 56 32 52L20 46Q5 39 5 23Q5 1 30 1T55 23Z",
  O: "M4 27Q4 1 30 1T56 27V61Q56 87 30 87T4 61ZM19 26V62Q19 74 30 74T41 62V26Q41 14 30 14T19 26Z",
  M: "M1 86V2H18L30 45L42 2H59V86H46V31L35 67H25L14 31V86Z",
  A: "M0 86L20 2H40L60 86H44L41 69H19L16 86ZM22 56H38L30 17Z",
  N: "M4 86V2H19L42 55V2H56V86H41L18 34V86Z",
  T: "M2 2H58V16H38V86H22V16H2Z",
  H: "M5 2H20V37H40V2H55V86H40V51H20V86H5Z",
  R: "M5 86V2H31Q55 2 55 26Q55 43 43 49L58 86H42L29 53H20V86ZM20 40H30Q40 40 40 27Q40 15 30 15H20Z",
  E: "M6 2H55V15H21V37H50V50H21V73H55V86H6Z",
  D: "M5 2H30Q56 2 56 28V60Q56 86 30 86H5ZM20 15V73H29Q41 73 41 60V28Q41 15 29 15Z",
  Y: "M0 2H16L30 37L44 2H60L38 53V86H22V53Z",
  _: "M5 74H55V86H5Z",
};

function Letter({ character }: { character: string }) {
  if (character === " ") return <PaperPlaneTiltIcon className="flap-plane" weight="fill" />;
  return (
    <svg viewBox="0 0 60 88" className="flap-type" fill={character === "_" ? "var(--accent)" : "currentColor"}>
      {outlines[character] ? <path d={outlines[character]} fillRule="evenodd" />
        : <text x="30" y="68" textAnchor="middle" fontSize="72">{character}</text>}
    </svg>
  );
}

function Flap({ character, skill, index }: { character: string; skill?: Skill; index: number }) {
  const letter = <Letter character={character} />;
  const mark = skill ? <SkillMark mark={skill.mark} /> : letter;
  return (
    <span className="flap" data-tool={skill?.name}
      style={{ "--delay": index * 24 + "ms", "--mark": skill?.color } as CSSProperties}>
      <span className="flap-half flap-top"><span>{mark}</span></span>
      <span className="flap-half flap-bottom"><span>{letter}</span></span>
      {/* A single double sided leaf covers one fixed half at a time. */}
      <span className="flap-leaf">
        <span className="flap-half flap-top"><span>{letter}</span></span>
        <span className="flap-half flap-bottom"><span>{mark}</span></span>
      </span>
      <span className="flap-axle" />
    </span>
  );
}

const signature = Array.from(profile.name.toUpperCase() + "_");

export default function SplitFlap({ high }: { high: boolean }) {
  const board = useRef<HTMLSpanElement>(null);
  const [face, setFace] = useState<"intro" | "name" | "stack">(high ? "intro" : "name");

  useEffect(() => {
    if (face !== "intro" || !board.current) return;
    if (!high) {
      setFace("name");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .6) setFace(current => current === "intro" ? "name" : current);
    }, { threshold: .6 });
    observer.observe(board.current);
    return () => observer.disconnect();
  }, [face, high]);

  const showStack = face !== "name";
  return (
    <>
      <button type="button" className="board-switch" aria-describedby="board-description"
        onClick={() => setFace(showStack ? "name" : "stack")}>
        <span className="split-board" data-face={face} ref={board} aria-hidden="true">
          <span className="flap-row">
            {signature.map((character, index) => (
              <Flap key={index} character={character} skill={skills[index]} index={index} />
            ))}
          </span>
        </span>
        <span className="board-action">
          <ArrowsClockwiseIcon size={18} weight="bold" aria-hidden="true" />
          {showStack ? "Flip to name" : "Flip to stack"}
        </span>
      </button>
      <span className="sr-only" id="board-description">
        {showStack ? skills.slice(0, signature.length).map(skill => skill.name).join(", ") : profile.name}
      </span>
    </>
  );
}
