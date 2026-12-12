import { useEffect, useRef, useState, type FormEvent } from "react";
import { LinkedinLogoIcon as BriefcaseBusiness } from "@phosphor-icons/react/LinkedinLogo";
import { WarningCircleIcon as CircleAlert } from "@phosphor-icons/react/WarningCircle";
import { CheckCircleIcon as CircleCheck } from "@phosphor-icons/react/CheckCircle";
import { PaperPlaneTiltIcon as Send } from "@phosphor-icons/react/PaperPlaneTilt";
import { profile } from "../../data/portfolio";
import { Envelope, PaperFlight, Postage } from "../ui/MailArt";

const { VITE_APP_EMAILJS_SERVICE_ID: serviceId, VITE_APP_EMAILJS_TEMPLATE_ID: templateId,
  VITE_APP_EMAILJS_PUBLIC_KEY: publicKey } = import.meta.env;
const unavailableMessage = "Contact form unavailable. Use LinkedIn.";

type Field = "name" | "email" | "message";
type Delivery =
  | { state: "writing" | "sending" | "sent" }
  | { state: "error"; field?: Field; message: string };

function ContactForm() {
  const [delivery, setDelivery] = useState<Delivery>({ state: "writing" });
  const [messageLength, setMessageLength] = useState(0);
  const nameField = useRef<HTMLInputElement>(null);
  const another = useRef<HTMLButtonElement>(null);
  const sending = delivery.state === "sending";
  const sent = delivery.state === "sent";
  const error = delivery.state === "error" ? delivery : null;

  useEffect(() => {
    if (sent) another.current?.focus({ preventScroll: true });
  }, [sent]);

  function fieldProps(field: Field) {
    const invalid = error?.field === field;
    return {
      id: field, name: field, required: true,
      "aria-invalid": invalid || undefined,
      "aria-describedby": invalid ? "mail-error" : field === "message" ? "mail-minimum" : undefined,
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (sending || sent || data.get("website")) return;
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    function invalid(field: Field, reason: string) {
      setDelivery({ state: "error", field, message: reason });
      form.querySelector<HTMLElement>("#" + field)?.focus();
    }

    if (!name) return invalid("name", "Enter your name.");
    if (!email || !form.querySelector<HTMLInputElement>("#email")?.validity.valid) {
      return invalid("email", "Enter a valid email address.");
    }
    if (message.length < 10) return invalid("message", "Write at least 10 characters.");
    if (!serviceId || !templateId || !publicKey) {
      setDelivery({ state: "error", message: unavailableMessage });
      return;
    }

    setDelivery({ state: "sending" });
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(serviceId, templateId, {
        from_name: name, from_email: email, reply_to: email,
        to_name: profile.name, message,
      }, publicKey);
      form.reset();
      setMessageLength(0);
      setDelivery({ state: "sent" });
    } catch (error) {
      const unavailable = typeof error === "object" && error !== null && "status" in error && error.status === 412;
      setDelivery({ state: "error", message: unavailable ? unavailableMessage : "Message failed. Try again or use LinkedIn." });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate data-state={delivery.state}
      aria-label="Send a message" aria-busy={sending} onInput={() => {
        if (error) setDelivery({ state: "writing" });
      }}>
      <Envelope />
      <fieldset className="postcard" disabled={sending || sent} aria-hidden={sent || undefined}>
        <legend className="sr-only">Send a message</legend>
        <div className="letter-head">
          <div className="letter-address">
            <span className="letter-label">To</span>
            <strong>{profile.name}</strong>
          </div>
          <Postage />
        </div>
        <label className="letter-line">
          <span className="letter-label">Your name</span>
          <input {...fieldProps("name")} ref={nameField} autoComplete="name" maxLength={100} />
        </label>
        <label className="letter-line">
          <span className="letter-label">Your email</span>
          <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={254} />
        </label>
        <label className="letter-message">
          <span className="letter-label">Message</span>
          <span className="letter-count" aria-hidden="true">{messageLength < 10 ? "10 characters minimum" : messageLength + " / 5000"}</span>
          <textarea {...fieldProps("message")} rows={3} minLength={10} maxLength={5000}
            onChange={event => setMessageLength(event.currentTarget.value.length)} data-lenis-prevent />
        </label>
        <span id="mail-minimum" className="sr-only">At least 10 characters</span>
        <div className="form-trap" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        {error && <p className="mail-error" id="mail-error" role="alert">
          <CircleAlert size={18} aria-hidden="true" />{error.message}
        </p>}
        <div className="letter-bottom">
          <span className="airmail micro" aria-hidden="true">Air mail</span>
          <button className="letter-send" type="submit">
            {sending ? "Sending…" : "Send message"} <Send size={20} weight="fill" aria-hidden="true" />
          </button>
        </div>
      </fieldset>
      <div className="mail-receipt" role="status">
        {sent && <>
          <span className="mail-seal"><CircleCheck size={48} weight="bold" aria-hidden="true" /></span>
          <h3>Message sent.</h3>
          <button type="button" className="button" ref={another} onClick={() => {
            setDelivery({ state: "writing" });
            requestAnimationFrame(() => nameField.current?.focus());
          }}>Write another</button>
        </>}
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <section className="container section contact-inner" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="contact-layout">
        <div className="contact-intro">
          <p className="availability micro"><span />{profile.availability}</p>
          <h2 className="section-title" id="contact-title">Let’s talk<span>.</span></h2>
          <p className="contact-prompt">Tell me about your team and what you’re building.</p>
          <a className="text-link button-md" href={profile.linkedin} target="_blank" rel="noreferrer">
            <BriefcaseBusiness size={20} aria-hidden="true" /> Connect on LinkedIn
          </a>
          <PaperFlight />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
