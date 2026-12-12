import { experience, profile, projects, sections, skillGroups, skills, type Position, type Project, type SectionId, type Skill } from "./portfolio";

export const filters = ["All", "Projects", "Skills", "Roles", "Shortcuts"] as const;
export type SearchFilter = typeof filters[number];

type Target =
  | { group: "Projects"; project: Project }
  | { group: "Skills"; skill: Skill }
  | { group: "Roles"; role: Position }
  | { group: "Shortcuts"; shortcut: SectionId | "profile" | "resume" | "github" | "linkedin" | "theme" | "motion" };

export type Result = Target & {
  label: string;
  detail: string;
  description: string;
  keywords?: string;
};

const sectionInfo: Record<SectionId, [string, string]> = {
  home: [profile.tagline, profile.name + " intro about portrait"],
  work: ["Try the recording studio, course dashboard and shopping cart.", "projects selected demos case studies"],
  stack: ["Pick a tool to see how I use it, or explore the interactive terminal.", "tech skills technologies tools terminal"],
  experience: ["Explore my work in applied AI, mobile development and web apps.", "jobs work history internships"],
  faq: ["Answers about my location, availability, projects and source code.", "questions answers based remote"],
  contact: ["Send me a message about a role or a project.", "email mail message hire get in touch"],
};

const skillAliases: Record<string, string> = {
  JavaScript: "JS", TypeScript: "TS", "Node.js": "nodejs", PostgreSQL: "postgres sql",
  "React Native": "mobile", "AWS S3": "amazon cloud storage", "AI agents": "artificial intelligence",
};

export function catalogue(high: boolean, system: boolean, cobalt: boolean): Result[] {
  return [
    ...projects.map(project => ({
      group: "Projects" as const, project, label: project.name, detail: project.kind,
      description: project.summary,
      keywords: ["preview", project.year, ...project.stack, ...project.stack.map(name => name.replaceAll(".", "")),
        ...project.steps.flatMap(step => [step.action, step.tool, step.detail])].join(" "),
    })),
    { group: "Shortcuts", shortcut: "profile", label: "Recruiter view", detail: profile.name,
      description: profile.tagline, keywords: "profile hiring career interview " + profile.role + " " + profile.location },
    { group: "Shortcuts", shortcut: "resume", label: "Résumé", detail: "Google Drive",
      description: "Open my résumé in a new tab to review my experience and technical skills.", keywords: "cv education" },
    ...sections.map(({ id, label }) => ({
      group: "Shortcuts" as const, shortcut: id, label: id === "stack" ? "Tech stack" : label, detail: "Section",
      description: sectionInfo[id][0], keywords: sectionInfo[id][1],
    })),
    ...experience.map(role => ({
      group: "Roles" as const, role, label: role.company, detail: role.role, description: role.contribution,
      keywords: [role.focus, role.dates, role.headline, ...role.stack, ...role.points].join(" "),
    })),
    ...skills.map(skill => ({
      group: "Skills" as const, skill, label: skill.name,
      detail: skillGroups.find(group => group.id === skill.group)?.label ?? "Tech stack", description: skill.description,
      keywords: skillAliases[skill.name],
    })),
    { group: "Shortcuts", shortcut: "github", label: "GitHub", detail: "Source code",
      description: "Browse my public repositories and read the code behind my projects.", keywords: "git repos" },
    { group: "Shortcuts", shortcut: "linkedin", label: "LinkedIn", detail: "Connect",
      description: "Visit my LinkedIn profile to connect with me.", keywords: "social contact" },
    { group: "Shortcuts", shortcut: "theme", label: cobalt ? "Use lime accent" : "Use cobalt accent",
      detail: "Appearance", description: "Switch the accent color across the portfolio.", keywords: "theme palette color colour lime blue cobalt" },
    ...(system ? [] : [{
      group: "Shortcuts" as const, shortcut: "motion" as const, label: high ? "Reduce motion" : "Enable motion",
      detail: "Appearance", description: high ? "Keep the interface still as you browse." : "Bring back transitions and scroll effects.",
      keywords: "animation effects accessibility preference",
    }]),
  ];
}

export function resultId(item: Result) {
  switch (item.group) {
    case "Projects": return item.project.id;
    case "Skills": return "skill-" + item.skill.mark;
    case "Roles": return "role-" + item.role.id;
    case "Shortcuts": return item.shortcut;
  }
}

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

// Match each word independently. A named destination takes priority over a mention in its description.
export function search(items: Result[], query: string, filter: SearchFilter) {
  const subset = filter === "All" ? items : items.filter(item => item.group === filter);
  if (!query.trim()) return subset;
  const phrase = normalize(query);
  if (!phrase) return [];
  const terms = phrase.split(" ");
  return subset.flatMap(item => {
    const label = normalize(item.label);
    const compact = label.replaceAll(" ", "");
    const fields = [label, normalize(item.detail + " " + (item.keywords ?? "")), normalize(item.description + " " + item.group)];
    const alias = item.group === "Skills" && normalize(item.keywords ?? "") === phrase;
    let score = compact === phrase.replaceAll(" ", "") ? 100 : alias ? 30 : label.startsWith(phrase) ? 20 : 0;
    for (const term of terms) {
      const rank = fields.findIndex(text => (" " + text).includes(" " + term));
      if (rank !== -1) score += [10, 5, 1][rank];
      else if (compact.includes(term) && term.length > 2) score += 3;
      else return [];
    }
    return [{ item, score }];
  }).sort((a, b) => b.score - a.score).map(hit => hit.item);
}
