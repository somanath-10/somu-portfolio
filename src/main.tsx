
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "lenis/dist/lenis.css";
import App from "./App";
import "./index.css";
import "./hero.css";
import "./work.css";
import "./stack.css";
import "./experience.css";
import "./faq.css";
import "./contact.css";
import "./footer.css";
import "./navigation.css";
import "./recruiter.css";
import "./search.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode><App /></StrictMode>,
);
