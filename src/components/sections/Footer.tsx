import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { ArrowUpIcon } from "@phosphor-icons/react/ArrowUp";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ArrowUpRight";
import { FileTextIcon } from "@phosphor-icons/react/FileText";
import { GithubLogoIcon } from "@phosphor-icons/react/GithubLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/LinkedinLogo";
import { profile } from "../../data/portfolio";
import { Monogram } from "../motion/Effects";
import { navigateTo } from "../motion/engine";
import Modal from "../ui/Modal";
import SplitFlap from "../ui/SplitFlap";

const links = [
  { title: "GitHub", url: profile.github, icon: GithubLogoIcon },
  { title: "LinkedIn", url: profile.linkedin, icon: LinkedinLogoIcon },
  { title: "Résumé", url: profile.resume, icon: FileTextIcon },
];

const notices = {
  "Privacy policy": [
    "When you send a message, EmailJS processes your name, email address and message so I can receive and reply to your inquiry.",
    "This site saves motion and color preferences in your browser. You can clear them in your browser settings. External links open sites with their own privacy policies.",
  ],
  "Terms of use": [
    "Project previews use sample data. Live demos and repositories open on other sites and may have their own terms.",
    "Check each repository for its license before reusing code. Company names and logos identify where I worked and belong to their respective owners.",
  ],
};

export default function Footer({ high }: { high: boolean }) {
  const [notice, setNotice] = useState<keyof typeof notices | null>(null);

  return (
    <footer className="container site-footer" id="footer">
      <div className="footer-rail">
        <nav aria-label="Profiles and résumé" className="footer-links">
          {links.map(({ title, url, icon: Icon }) => (
            <a key={title} href={url} target="_blank" rel="noreferrer">
              <Icon size={21} aria-hidden="true" />{title}<ArrowUpRightIcon size={15} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <a className="footer-up" href="#home" aria-label="Back to top" onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          navigateTo("home");
        }}>
          <span>Back to top</span>
          <span className="up-key"><ArrowUpIcon size={22} weight="bold" aria-hidden="true" /></span>
        </a>
      </div>
      <div className="footer-base">
        <SplitFlap high={high} />
        <div className="footer-credit"><Monogram />© {new Date().getFullYear()} {profile.name}</div>
        <div className="footer-notices">
          {(["Privacy policy", "Terms of use"] as const).map(title => (
            <button key={title} type="button" aria-haspopup="dialog" onClick={() => setNotice(title)}>{title}</button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {notice && <Modal label="notice-title" high={high} kind="info" onClose={() => setNotice(null)}>
          <div className="notice">
            <h2 id="notice-title" className="heading-4" data-autofocus tabIndex={-1}>{notice}</h2>
            {notices[notice].map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </Modal>}
      </AnimatePresence>
    </footer>
  );
}
