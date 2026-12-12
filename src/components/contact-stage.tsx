"use client";

import Image from "next/image";
import InstagramMark from "@/components/instagram-mark";
import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowUpRight, Briefcase, Check, Copy, Cpu, Globe, Hand, Mail, MessageCircle, Palette } from "lucide-react";

const EMAIL = "materugervas5@gmail.com";
const WHATSAPP = "255650745642";
const INSTAGRAM = "materu.tech";
const PHONE = "+255 650 745 642";

/** Each reason recolours the page, changes the greeting and offers its own quick picks. */
const TOPICS = [
  {
    id: "hire", label: "Hire me", icon: Briefcase, stage: "#1f3fb5",
    hello: "Hi, I'm Gervas. Tell me about the role!",
    ask: "I'd like to talk to you about a role", picks: ["Internship", "Junior role", "Freelance", "Contract"],
    hint: "The team, the work, and when you'd like someone to start.",
  },
  {
    id: "web", label: "Website or app", icon: Globe, stage: "#0b5a45",
    hello: "Nice! Who will be using it?",
    ask: "I need a website or app", picks: ["Business website", "Web app", "Online shop", "Mobile-ready PWA"],
    hint: "What should it do, and who is it for?",
  },
  {
    id: "ai", label: "AI or IoT", icon: Cpu, stage: "#4d5f12",
    hello: "My favourite kind of problem. What data do you have?",
    ask: "I have an AI or engineering project", picks: ["Predictions", "AI assistant", "Sensors & ESP32", "Dashboard"],
    hint: "The problem you want solved and any data you already have.",
  },
  {
    id: "design", label: "Visual design", icon: Palette, stage: "#a3430f",
    hello: "Let's make something people stop for.",
    ask: "I need a visual design", picks: ["Poster", "Social posts", "Brand look", "UI design"],
    hint: "The event or brand, the sizes and your deadline.",
  },
  {
    id: "hi", label: "Just say hi", icon: Hand, stage: "#2b241f",
    hello: "Karibu! Always happy to meet people.",
    ask: "I just wanted to say hi", picks: ["Saw your work", "Have a question", "Let's collaborate"],
    hint: "Whatever is on your mind.",
  },
];

/* A clock that only exists in the browser, so the page itself stays static. */
const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Dar_es_Salaam" });
const tick = (notify: () => void) => {
  const t = window.setInterval(notify, 10_000);
  return () => window.clearInterval(t);
};

export default function ContactStage() {
  const [topicId, setTopicId] = useState(TOPICS[0].id);
  const [picks, setPicks] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [opened, setOpened] = useState<"WhatsApp" | "email" | null>(null);
  const [copied, setCopied] = useState(false);
  const time = useSyncExternalStore(tick, () => clock.format(new Date()), () => "");
  const topic = TOPICS.find((t) => t.id === topicId) ?? TOPICS[0];

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(t);
  }, [copied]);

  const opening = `Hi Gervas${name.trim() ? `, I'm ${name.trim()}` : ""}. ${topic.ask}${picks.length ? ` (${picks.join(", ").toLowerCase()})` : ""}.`;
  const message = note.trim() ? `${opening}\n\n${note.trim()}` : opening;

  function choose(id: string) {
    setTopicId(id);
    setPicks([]);
    setOpened(null);
  }

  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (button?.value === "email") {
      window.open(`mailto:${EMAIL}?subject=${encodeURIComponent(`${topic.label}: ${name.trim()}`)}&body=${encodeURIComponent(message)}`, "_self");
      setOpened("email");
    } else {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
      setOpened("WhatsApp");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch { /* the address is on screen to copy by hand */ }
  }

  return (
    <div className="ct-stage" style={{ ["--stage" as string]: topic.stage }}>
      <span key={topic.id} className="ct-word" aria-hidden>Hello</span>
      <div className="ct-grid">
        <div className="ct-intro">
          <h1>Good work starts with a message.</h1>
          <p className="ct-lead">Pick what it&apos;s about, write a line or two, and it lands straight in my chat or inbox.</p>
        </div>

        <div className="ct-more">
          <div className="ct-direct">
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
              <span className="ct-ico"><MessageCircle size={21} /></span>
              <span><small>WhatsApp</small><strong>{PHONE}</strong></span>
              <ArrowUpRight size={19} />
            </a>
            <div>
              <a href={`mailto:${EMAIL}`}>
                <span className="ct-ico"><Mail size={21} /></span>
                <span><small>Email</small><strong>{EMAIL}</strong></span>
              </a>
              <button type="button" onClick={copyEmail} aria-label={copied ? "Email address copied" : "Copy email address"}>{copied ? <Check size={18} /> : <Copy size={18} />}</button>
            </div>
            <a href={`https://www.instagram.com/${INSTAGRAM}/`} target="_blank" rel="noopener noreferrer">
              <span className="ct-ico"><InstagramMark size={21} /></span>
              <span><small>Instagram</small><strong>@{INSTAGRAM}</strong></span>
              <ArrowUpRight size={19} />
            </a>
          </div>
          <p className="ct-clock"><i />{time ? <>It&apos;s <b>{time}</b> in Dar es Salaam</> : "Dar es Salaam, Tanzania"}</p>
        </div>

        <div className="ct-desk" id="project-form">
          <div className="ct-person">
            <div className="ct-photo"><Image src="/potrait-clean.png" alt="Gervas Materu" fill priority sizes="300px" /></div>
            <p key={topic.id} className="ct-bubble" aria-live="polite">{topic.hello}</p>
          </div>

          <form className="ct-card" onSubmit={send}>
            <fieldset>
              <legend>What&apos;s it about?</legend>
              <div className="ct-topics">
                {TOPICS.map((t) => (
                  <label key={t.id} className={t.id === topicId ? "is-on" : ""}>
                    <input type="radio" name="topic" value={t.id} checked={t.id === topicId} onChange={() => choose(t.id)} />
                    <t.icon size={17} />{t.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset key={topic.id} className="ct-picks">
              <legend className="sr-only">Details, optional</legend>
              {topic.picks.map((p) => {
                const on = picks.includes(p);
                return (
                  <button key={p} type="button" aria-pressed={on} className={on ? "is-on" : ""} onClick={() => setPicks((all) => (on ? all.filter((x) => x !== p) : [...all, p]))}>
                    {on && <Check size={14} />}{p}
                  </button>
                );
              })}
            </fieldset>

            <label className="ct-field">
              <span>Your name</span>
              <input name="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} pattern=".*\S.*" title="Please enter your name" required />
            </label>
            <label className="ct-field">
              <span>Your message</span>
              <textarea name="message" value={note} onChange={(e) => setNote(e.target.value)} placeholder={topic.hint} rows={2} maxLength={1200} />
            </label>

            <div className="ct-preview">
              <span>This is what I&apos;ll receive</span>
              <p>{message}</p>
            </div>

            <div className="ct-send">
              <button type="submit" value="whatsapp" className="is-main"><MessageCircle size={18} /> Send on WhatsApp</button>
              <button type="submit" value="email"><Mail size={18} /> Send by email</button>
            </div>
            {opened && <p className="ct-status" role="status">Your {opened === "email" ? "email app" : "WhatsApp"} should now be open with the message ready. Press send there to finish.</p>}
          </form>
        </div>
      </div>
    </div>
  );
}
