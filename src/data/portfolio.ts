
import deepDrishti from "../assets/deepdrishti.png";
import nitap from "../assets/nitap.png";
import thinkLogic from "../assets/ThinkLogic.jpg";

export const profile = {
  name: "Somanath Reddy",
  portrait: import.meta.env.BASE_URL + "assets/somanath-portrait-cutout.webp",
  shortName: "S. Reddy",
  role: "Full-stack & AI Engineer",
  location: "India",
  availability: "Open to opportunities",
  resume: "https://drive.google.com/file/d/1DjZbfhDSrdNJvf7ibWIA97BIumuK-Oey/view",
  github: "https://github.com/somanath-10",
  linkedin: "https://www.linkedin.com/in/somanathreddys/",
  tagline: "I build real-time web and mobile products and AI tools that automate routine work.",
};

export const sections = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = typeof sections[number]["id"];
export type ProjectId = "podchamber" | "studynotion" | "ecomzy" | "weather";

export interface Project {
  id: ProjectId;
  name: string;
  kind: string;
  year: string;
  summary: string;
  problem: string;
  metric: { value: string; label: string };
  stack: string[];
  flow: readonly [string, string, string];
  decisions: string[];
  repo: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: "podchamber",
    name: "PodChamber",
    kind: "Real-time audio",
    year: "2026",
    summary: "A browser-based podcast studio for inviting guests, recording together, and retrieving the session securely.",
    problem: "Give hosts and guests one place to connect remotely, record a conversation, and get the resulting file back.",
    metric: { value: "3", label: "stages from room to download" },
    stack: ["React", "TypeScript", "WebRTC", "Socket.IO", "AWS S3"],
    flow: ["Recording room", "WebRTC session", "AWS S3 delivery"],
    decisions: [
      "Use Socket.IO to coordinate rooms and WebRTC to connect participants in the browser.",
      "Send recordings to S3 with multipart uploads and provide secure links for retrieval.",
    ],
    repo: "https://github.com/somanath-10/Pod-Chamber",
  },
  {
    id: "studynotion",
    name: "StudyNotion",
    kind: "Online learning",
    year: "2024",
    summary: "A course platform for instructors to publish coding lessons and students to buy, follow, and review them.",
    problem: "Give instructors and learners a shared platform with separate workflows for publishing and taking courses.",
    metric: { value: "2", label: "course workflows" },
    stack: ["MongoDB", "Express", "React", "Node.js", "Razorpay"],
    flow: ["Course dashboard", "Course API", "Razorpay checkout"],
    decisions: [
      "Give instructors a dashboard for creating courses and managing lessons.",
      "Connect Razorpay checkout to the enrollment flow, with progress, ratings, and reviews for students.",
    ],
    repo: "https://github.com/somanath-10/studynotion",
    demo: "https://studynotion-seven-lac.vercel.app/",
  },
  {
    id: "ecomzy",
    name: "Ecomzy",
    kind: "Commerce interface",
    year: "2024",
    summary: "A shopping cart demo with editable quantities, a checkout summary, and cart state that survives a refresh.",
    problem: "Keep a shopper’s selections and totals in sync as items change, including after a page reload.",
    metric: { value: "Local", label: "cart persistence" },
    stack: ["React", "Redux Toolkit", "Tailwind CSS", "Local Storage"],
    flow: ["Product list", "Redux cart", "Local storage"],
    decisions: [
      "Keep cart state in Redux Toolkit so item controls and checkout totals use the same data.",
      "Persist the cart locally to restore selections on a reload.",
    ],
    repo: "https://github.com/somanath-10/Ecomzy_shopping_cart",
    demo: "https://ecomzy-shopping-cart-pearl.vercel.app/",
  },
  {
    id: "weather",
    name: "Weather App",
    kind: "API integration",
    year: "2024",
    summary: "A vanilla JavaScript app for checking current conditions by location or city search.",
    problem: "Make local weather easy to look up while giving users a city search when location access is unavailable.",
    metric: { value: "2", label: "location inputs" },
    stack: ["JavaScript", "Geolocation", "OpenWeather API"],
    flow: ["City or location", "OpenWeather API", "Conditions display"],
    decisions: [
      "Offer geolocation and a manual city input so both flows reach the same conditions view.",
      "Use vanilla JavaScript for request handling and state-driven updates.",
    ],
    repo: "https://github.com/somanath-10/Weather_app",
    demo: "https://weather-app-zeta-five-6hfi8937tx.vercel.app/",
  },
];

export const experience = [
  {
    company: "DeepDrishti.ai",
    role: "AI Intern",
    dates: "Jun – Jul 2026",
    logo: deepDrishti,
    points: [
      "Built AI agents, chatbots, and workflow automations.",
      "Developed an internal utility manager and a voice agent for sales workflows.",
    ],
    stack: ["AI agents", "Workflow automation", "Voice interfaces"],
  },
  {
    company: "Think Logic Tech Solutions",
    role: "Full-stack App Developer Intern",
    dates: "Nov 2024 – Jan 2025",
    logo: thinkLogic,
    points: [
      "Built booking, OTP login, and session management for a paying-guest accommodation app.",
      "Integrated Razorpay payments and HyperVerge photo ID verification.",
    ],
    stack: ["React Native", "JWT", "Razorpay", "HyperVerge"],
  },
  {
    company: "NIT Andhra Pradesh",
    role: "Frontend Developer",
    dates: "May – Jul 2024",
    logo: nitap,
    points: [
      "Helped launch the institute’s first official hostel website and built its admin dashboard.",
      "Implemented role-based access and an approval flow for room applications.",
    ],
    stack: ["React", "Admin dashboard", "Role-based access"],
  },
];

export const skillGroups = [
  { id: "frontend", label: "Frontend" },
  { id: "systems", label: "Backend & Systems" },
  { id: "ai", label: "AI / ML" },
  { id: "tooling", label: "DevOps & Tooling" },
] as const;

export type SkillGroup = typeof skillGroups[number]["id"];

export interface Skill {
  name: string;
  group: SkillGroup;
  mark: string;
  color: string;
  related: string[];
}

export const skills: Skill[] = [
  { name: "React", group: "frontend", mark: "react", color: "#74DCFF", related: ["TypeScript", "React Native", "Node.js"] },
  { name: "React Native", group: "frontend", mark: "react", color: "#9BB9FF", related: ["React", "JavaScript"] },
  { name: "TypeScript", group: "frontend", mark: "TS", color: "#86C1FF", related: ["React", "JavaScript", "Node.js"] },
  { name: "JavaScript", group: "frontend", mark: "JS", color: "#FFE174", related: ["TypeScript", "React Native", "Node.js"] },
  { name: "Node.js", group: "systems", mark: "node", color: "#B4DE8E", related: ["Express", "MongoDB", "WebRTC"] },
  { name: "Express", group: "systems", mark: "ex", color: "#D7D8E3", related: ["Node.js", "PostgreSQL", "MongoDB"] },
  { name: "PostgreSQL", group: "systems", mark: "db", color: "#A5BCF9", related: ["Express", "Docker"] },
  { name: "MongoDB", group: "systems", mark: "leaf", color: "#87E3A2", related: ["Express", "Node.js"] },
  { name: "WebRTC", group: "systems", mark: "waves", color: "#B7A7FB", related: ["React", "Node.js"] },
  { name: "Python", group: "ai", mark: "py", color: "#F9D780", related: ["AI agents", "Docker"] },
  { name: "AI agents", group: "ai", mark: "nodes", color: "#D1FA85", related: ["Python", "Node.js"] },
  { name: "Docker", group: "tooling", mark: "boxes", color: "#80D5FE", related: ["PostgreSQL", "Python", "Git"] },
  { name: "Git", group: "tooling", mark: "git", color: "#FCA18B", related: ["Docker", "React"] },
];

export const stats = [
  { value: projects.length, label: "Featured projects" },
  { value: experience.length, label: "Engineering roles" },
  { value: skills.length, label: "Tools in the stack" },
];
