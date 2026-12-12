
import { useState, type FormEvent, type PointerEvent } from "react";
import { BriefcaseBusiness, CircleAlert, CircleCheck, Code2, LoaderCircle, Send } from "lucide-react";
import { profile } from "../../data/portfolio";
import { Magnet } from "../motion/Effects";
import { navigateTo } from "../motion/engine";

const { VITE_APP_EMAILJS_SERVICE_ID: serviceId, VITE_APP_EMAILJS_TEMPLATE_ID: templateId,
  VITE_APP_EMAILJS_PUBLIC_KEY: publicKey } = import.meta.env;
const unavailableMessage = "Contact form unavailable. Use LinkedIn.";

function ContactForm() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ tone: "success" | "error"; message: string } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (sending || data.get("website")) return;
    if (!name || !email || message.length < 10) {
      setFeedback({ tone: "error", message: "Enter your name, email, and a message of at least 10 characters." });
      return;
    }
    if (!serviceId || !templateId || !publicKey) {
      setFeedback({ tone: "error", message: unavailableMessage });
      return;
    }
    setSending(true);
    setFeedback(null);
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(serviceId, templateId, {
        from_name: name, from_email: email, reply_to: email,
        to_name: profile.name, message,
      }, publicKey);
      form.reset();
      setFeedback({ tone: "success", message: "Message sent." });
    } catch (error) {
      const serviceUnavailable = typeof error === "object" && error !== null && "status" in error && error.status === 412;
      setFeedback({
        tone: "error",
        message: serviceUnavailable ? unavailableMessage : "Message failed. Try again or use LinkedIn.",
      });
    } finally { setSending(false); }
  };

  return (
    <form className="contact-form surface" onSubmit={handleSubmit} aria-busy={sending}>
      <fieldset disabled={sending}>
        <legend className="sr-only">Send a message</legend>
        <div className="form-pair">
          <label className="floating-field"><input id="name" name="name" autoComplete="name" placeholder=" " maxLength={100} required /><span>Name</span></label>
          <label className="floating-field"><input id="email" name="email" type="email" autoComplete="email" placeholder=" " maxLength={254} required /><span>Email</span></label>
        </div>
        <label className="floating-field"><textarea id="message" name="message" rows={5} minLength={10} maxLength={5000} placeholder=" " required /><span>Message</span></label>
        <div className="form-trap" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <button className="button button-primary" type="submit">
          {sending ? <LoaderCircle className="form-spinner" size={16} aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
          {sending ? "Sending…" : "Send message"}
        </button>
      </fieldset>
      <p className="form-feedback" role="status">
        {feedback && <span key={feedback.message} data-tone={feedback.tone}>
          {feedback.tone === "success" ? <CircleCheck size={17} aria-hidden="true" /> : <CircleAlert size={17} aria-hidden="true" />}
          {feedback.message}
        </span>}
      </p>
    </form>
  );
}

export default function Contact({ high }: { high: boolean }) {
  const spotlight = (event: PointerEvent<HTMLElement>) => {
    if (!high || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const style = event.currentTarget.style;
    style.setProperty("--light-x", (event.clientX - rect.left) / rect.width * 100 + "%");
    style.setProperty("--light-y", (event.clientY - rect.top) / rect.height * 100 + "%");
  };

  return (
    <section className="contact-section section" id="contact" tabIndex={-1} aria-labelledby="contact-title" onPointerMove={spotlight}>
      <div className="container contact-inner">
        <div>
          <h2 className="section-title" id="contact-title">Contact<span>.</span></h2>
          <Magnet high={high}>
            <a className="button button-secondary contact-network" href={profile.linkedin} target="_blank" rel="noreferrer">
              <BriefcaseBusiness size={16} aria-hidden="true" /> Connect on LinkedIn
            </a>
          </Magnet>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function Footer({ high }: { high: boolean }) {
  return (
      <footer className="site-footer relative z-20">
        <div className="container footer-inner">
          <span className="footer-copyright">© {new Date().getFullYear()} {profile.name}</span>
          <div className="footer-links">
            <Magnet high={high}><a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub</a></Magnet>
            <Magnet high={high}><a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={16} /> LinkedIn</a></Magnet>
          </div>
          <Magnet high={high}><a href="#home" className="back-top" onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigateTo("home");
          }}>Back to top</a></Magnet>
        </div>
      </footer>
  );
}
