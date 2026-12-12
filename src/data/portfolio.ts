
import deepDrishti from "../assets/deepdrishti.png";
import nitap from "../assets/nitap.png";
import thinkLogic from "../assets/ThinkLogic.jpg";

export const profile = {
  name: "Somanath Reddy",
  portrait: import.meta.env.BASE_URL + "assets/somanath-portrait-cutout.webp",
  shortName: "S. Reddy",
  role: "Full stack and AI engineer",
  location: "India",
  availability: "Available for work",
  resume: "https://drive.google.com/file/d/1DjZbfhDSrdNJvf7ibWIA97BIumuK-Oey/view",
  github: "https://github.com/somanath-10",
  linkedin: "https://www.linkedin.com/in/somanathreddys/",
  tagline: "I build booking systems, payment flows and AI assistants.",
};

export const sections = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = typeof sections[number]["id"];
export type ProjectId = "podchamber" | "studynotion" | "ecomzy";

export interface Project {
  id: ProjectId;
  name: string;
  kind: string;
  year: string;
  summary: string;
  problem: string;
  stack: string[];
  steps: { action: string; tool: string; detail: string }[];
  repo: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: "podchamber",
    name: "PodChamber",
    kind: "Remote recording",
    year: "2026",
    summary: "A browser studio for recording a podcast with a remote guest and sharing it by private link.",
    problem: "How can a host invite a guest, record a conversation and get the audio file in one place?",
    stack: ["React", "TypeScript", "WebRTC", "Socket.IO", "AWS S3"],
    steps: [
      { action: "Join room", tool: "Socket.IO", detail: "I used Socket.IO to coordinate who joins each room. Both participants need to join the same session before their browsers can connect." },
      { action: "Record", tool: "WebRTC", detail: "I used WebRTC for the media connection. The browsers exchange audio while the room logic stays separate." },
      { action: "Deliver", tool: "AWS S3", detail: "I split recordings into parts for upload to S3. A private link lets participants retrieve the recording without making it public." },
    ],
    repo: "https://github.com/somanath-10/Pod-Chamber",
  },
  {
    id: "studynotion",
    name: "StudyNotion",
    kind: "Online learning",
    year: "2024",
    summary: "Instructors publish coding lessons. Students buy courses, track their progress and leave reviews.",
    problem: "How can instructors manage lessons while students see just the tools they need to learn?",
    stack: ["MongoDB", "Express", "React", "Node.js", "Razorpay"],
    steps: [
      { action: "Publish", tool: "Instructor dashboard", detail: "I gave instructors a dashboard for creating courses and managing individual lessons." },
      { action: "Enroll", tool: "Razorpay", detail: "I linked Razorpay checkout to enrollment so a student can move from buying a course to opening the lessons." },
      { action: "Learn", tool: "Student dashboard", detail: "I put lesson progress, ratings and reviews in the student flow. Learners can see where they left off and give the instructor feedback." },
    ],
    repo: "https://github.com/somanath-10/studynotion",
    demo: "https://studynotion-seven-lac.vercel.app/",
  },
  {
    id: "ecomzy",
    name: "Ecomzy",
    kind: "Commerce interface",
    year: "2024",
    summary: "A shopping cart that recalculates totals as you shop and remembers your items after a refresh.",
    problem: "How do you keep quantities, the subtotal and a saved cart in sync when a shopper changes an order?",
    stack: ["React", "Redux Toolkit", "Tailwind CSS", "Local Storage"],
    steps: [
      { action: "Choose", tool: "React", detail: "I connected the product list to the cart so a shopper can change a selection without leaving the page." },
      { action: "Calculate", tool: "Redux Toolkit", detail: "I used a shared cart state for item counts and totals. Both views read the same quantities, so a change in one appears in the other." },
      { action: "Restore", tool: "Local storage", detail: "I saved the cart in the browser to restore it on reload. Selections stay on that device and don’t require an account." },
    ],
    repo: "https://github.com/somanath-10/Ecomzy_shopping_cart",
    demo: "https://ecomzy-shopping-cart-pearl.vercel.app/",
  },
];

export const experience = [
  {
    id: "ai",
    focus: "Applied AI",
    headline: "Chatbots and workflow automation",
    contribution: "I built chatbots and AI agents to automate recurring tasks. I also developed an internal tool for managing utilities.",
    company: "DeepDrishti.ai",
    role: "AI intern",
    dates: "Jun – Jul 2026",
    logo: deepDrishti,
    points: [
      "Built AI agents, chatbots, and workflow automations.",
      "Developed an internal tool for managing utilities.",
    ],
    stack: ["AI agents", "Workflow automation"],
  },
  {
    id: "mobile",
    focus: "Mobile apps",
    headline: "Identity checks and rental payments",
    contribution: "I built the login, session and booking flows for a rental app. I integrated HyperVerge for photo ID checks and Razorpay for payments.",
    company: "Think Logic Tech Solutions",
    role: "Full stack app developer intern",
    dates: "Nov 2024 – Jan 2025",
    logo: thinkLogic,
    points: [
      "Built booking, OTP login, and session management for a rental accommodation app.",
      "Integrated Razorpay payments and HyperVerge photo ID verification.",
    ],
    stack: ["React Native", "JWT", "Razorpay", "HyperVerge"],
  },
  {
    id: "web",
    focus: "Web apps",
    headline: "Campus housing applications",
    contribution: "I helped launch the institute’s first hostel website. I built a dashboard where staff could review applications, with permissions for each role.",
    company: "NIT Andhra Pradesh",
    role: "Frontend developer",
    dates: "May – Jul 2024",
    logo: nitap,
    points: [
      "Helped launch the institute’s first official hostel website and built its admin dashboard.",
      "Implemented access by role and an approval flow for room applications.",
    ],
    stack: ["React", "Admin dashboard", "Access control"],
  },
];

export type Position = typeof experience[number];

export type ProfileEntry = Position | Project;
export const profileEntries: ProfileEntry[] = [...experience, ...projects];

export const skillGroups = [
  { id: "frontend", label: "Frontend" },
  { id: "systems", label: "Backend" },
  { id: "ai", label: "AI" },
  { id: "tooling", label: "Tooling" },
] as const;

export type SkillGroup = typeof skillGroups[number]["id"];

export interface Skill {
  name: string;
  group: SkillGroup;
  mark: "react" | "native" | "TS" | "JS" | "node" | "ex" | "leaf" | "db" | "waves" | "socket" | "py" | "nodes" | "boxes" | "git" | "s3";
  color: string;
  description: string;
  example?: string;
  related: string[];
}

export const skills: Skill[] = [
  {
    name: "React", group: "frontend", mark: "react", color: "#74DCFF",
    description: "I built recording rooms, course screens and a dashboard for reviewing housing applications.",
    related: ["TypeScript", "React Native", "Node.js"],
  },
  {
    name: "React Native", group: "frontend", mark: "native", color: "#9BB9FF",
    description: "I built the mobile screens for signing in, verifying identity and booking a rental.",
    related: ["React", "JavaScript"],
  },
  {
    name: "TypeScript", group: "frontend", mark: "TS", color: "#86C1FF",
    description: "In PodChamber, TypeScript helps catch mismatches between the data a recording room provides and what the interface expects.",
    related: ["React", "JavaScript", "Node.js"],
  },
  {
    name: "JavaScript", group: "frontend", mark: "JS", color: "#FFE174",
    description: "A cart can calculate its total directly from item quantities. That keeps the price in sync with every edit.",
    example: "const total = cart.reduce(\n  (sum, item) => sum + item.price * item.qty,\n  0\n)",
    related: ["TypeScript", "React Native", "Node.js"],
  },
  {
    name: "Node.js", group: "systems", mark: "node", color: "#B4DE8E",
    description: "Node.js runs the backend for StudyNotion, connecting the course dashboard to the database and checkout.",
    related: ["Express", "MongoDB", "WebRTC"],
  },
  {
    name: "Express", group: "systems", mark: "ex", color: "#D7D8E3",
    description: "Express handles requests between the StudyNotion dashboard and its course API.",
    related: ["Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    name: "MongoDB", group: "systems", mark: "leaf", color: "#87E3A2",
    description: "StudyNotion uses a document database to store course information for instructors and learners.",
    related: ["Express", "Node.js"],
  },
  {
    name: "PostgreSQL", group: "systems", mark: "db", color: "#A5BCF9",
    description: "For a housing dashboard, one query can count pending, approved and rejected applications.",
    example: "SELECT status, COUNT(*) AS total\nFROM applications\nGROUP BY status",
    related: ["Express", "Docker"],
  },
  {
    name: "WebRTC", group: "systems", mark: "waves", color: "#B7A7FB",
    description: "I connected the host and guest browsers in PodChamber so they could exchange audio during a recording.",
    related: ["Socket.IO", "React", "Node.js"],
  },
  {
    name: "Socket.IO", group: "systems", mark: "socket", color: "#F0F0F0",
    description: "I used room events to bring the host and guest into the same PodChamber session before their audio connects.",
    related: ["WebRTC", "Node.js"],
  },
  {
    name: "Python", group: "ai", mark: "py", color: "#F9D780",
    description: "A workflow can flag low confidence answers for a person to review before a chatbot sends them.",
    example: "def needs_review(answer, threshold):\n    return answer.confidence < threshold",
    related: ["AI agents", "Docker"],
  },
  {
    name: "AI agents", group: "ai", mark: "nodes", color: "#D1FA85",
    description: "I built chatbots and agents at DeepDrishti.ai to automate recurring tasks.",
    related: ["Python", "Node.js"],
  },
  {
    name: "Docker", group: "tooling", mark: "boxes", color: "#80D5FE",
    description: "A container can serve a production build locally so the team can check the same files before release.",
    example: "FROM nginx:alpine\nCOPY dist/ /usr/share/nginx/html/",
    related: ["PostgreSQL", "Python", "Git"],
  },
  {
    name: "Git", group: "tooling", mark: "git", color: "#FCA18B",
    description: "A focused history shows which commits changed the interface without mixing in unrelated work.",
    example: "git log --oneline -- src/components",
    related: ["Docker", "React"],
  },
  {
    name: "AWS S3", group: "tooling", mark: "s3", color: "#FFAC72",
    description: "I split PodChamber recordings into parts for upload to S3, then provided a private link to retrieve the finished file.",
    related: ["WebRTC", "Socket.IO"],
  },
];

export const stats = [
  { value: projects.length, label: "Featured projects" },
  { value: experience.length, label: "Engineering roles" },
  { value: skills.length, label: "Tools in the stack" },
];
