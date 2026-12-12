import { memo } from "react";
import { GithubLogoIcon } from "@phosphor-icons/react/GithubLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/LinkedinLogo";
import { FileTextIcon } from "@phosphor-icons/react/FileText";
import MotionDial from "./MotionDial";
import { PaletteIcon } from "@phosphor-icons/react/Palette";
import { profile } from "../../data/portfolio";
import type { Result } from "../../data/search";
import NavMiniature from "./NavMiniature";
import SkillMark from "./SkillMark";
import { BadgeBarcode, BadgePrint } from "./BadgeArt";
import { ProjectArt } from "./ProjectArt";

const controlIcons = { resume: FileTextIcon, github: GithubLogoIcon, linkedin: LinkedinLogoIcon, theme: PaletteIcon };

// Moving the selection should not redraw every miniature in the list.
export const SearchArt = memo(function SearchArt({ item, small = false }: { item: Result; small?: boolean }) {
  if (item.group === "Projects") {
    return <span data-project={item.project.id}><ProjectArt project={item.project.id} /></span>;
  }
  if (item.group === "Skills") {
    const mark = <SkillMark mark={item.skill.mark} />;
    return small ? <span className="search-symbol" style={{ color: item.skill.color }}>{mark}</span>
      : <span className="tool-key">
          <span className="keycap" style={{ color: item.skill.color }}>{mark}<span>{item.skill.name}</span></span>
        </span>;
  }
  if (item.group === "Roles") {
    return small ? <img width={32} height={32} src={item.role.logo} alt="" /> : (
      <span className="search-badge" data-role={item.role.id}>
        <span>{item.role.focus}</span>
        <BadgePrint area={item.role.id} />
        <BadgeBarcode />
      </span>
    );
  }
  const id = item.shortcut;
  if (id === "profile") {
    return <span className="search-pass"><img alt="" src={profile.portrait} /><BadgeBarcode /></span>;
  }
  if (id === "motion") return <MotionDial />;
  if (id === "resume" || id === "github" || id === "linkedin" || id === "theme") {
    const Icon = controlIcons[id];
    return <span className="search-symbol" data-symbol={id}><Icon size={24} /></span>;
  }
  return <NavMiniature id={id} />;
});

export function Viewfinder({ position }: { position: number }) {
  return (
    <svg className="search-dial" viewBox="0 0 240 240" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="120" cy="120" r="94" opacity=".32" />
      <circle cx="120" cy="120" r="75" opacity=".36" strokeDasharray="1 5" />
      <g className="search-scale" style={{ transform: "rotate(" + position * 15 + "deg)" }}>
        {Array.from({ length: 72 }, (_, i) => (
          <path key={i} transform={"rotate(" + i * 5 + " 120 120)"}
            d={i % 3 ? "M120 14v3" : "M120 10v8"}
            opacity={i % 3 ? .4 : 1} stroke={i % 18 ? "currentColor" : "var(--accent)"} />
        ))}
        <path d="M116 1h8l-4 6Z" stroke="none" fill="var(--accent)" />
      </g>
    </svg>
  );
}
