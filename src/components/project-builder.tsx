"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Mail, MessageCircle, Plus, RotateCcw } from "lucide-react";

type Layer = { key: string; label: string; detail: string; weeks: [number, number]; tone: string; ink: string };

/** Typical effort per building block. Shown as a rough guide, never a quote. */
const LAYERS: Layer[] = [
  { key: "site", label: "Website / landing page", detail: "Responsive, fast, SEO-ready", weeks: [1, 2], tone: "#f2a52f", ink: "#171411" },
  { key: "auth", label: "Accounts & login", detail: "Sign-up, roles, secure sessions", weeks: [1, 1], tone: "#171411", ink: "#fff8ec" },
  { key: "dash", label: "Admin dashboard", detail: "Manage data, users and reports", weeks: [2, 3], tone: "#0f766e", ink: "#ffffff" },
  { key: "pay", label: "Payments (M-Pesa, cards)", detail: "Checkout, receipts, subscriptions", weeks: [1, 2], tone: "#15803d", ink: "#ffffff" },
  { key: "inv", label: "Sales & inventory", detail: "Stock, invoices, sales tracking", weeks: [2, 3], tone: "#b45309", ink: "#ffffff" },
  { key: "ai", label: "AI / data model", detail: "Predictions, insights, automation", weeks: [2, 4], tone: "#6d28d9", ink: "#ffffff" },
  { key: "pwa", label: "Installable mobile app (PWA)", detail: "Works like an app, offline-ready", weeks: [1, 1], tone: "#c2410c", ink: "#ffffff" },
  { key: "iot", label: "IoT / hardware link", detail: "ESP32 sensors to a live dashboard", weeks: [2, 4], tone: "#1d4ed8", ink: "#ffffff" },
];

const WHATSAPP = "255650745642";
const EMAIL = "materugervas5@gmail.com";

export default function ProjectBuilder() {
  const [picked, setPicked] = useState<string[]>(["site"]);
  const layers = picked.map((k) => LAYERS.find((l) => l.key === k)!).filter(Boolean);

  const toggle = (key: string) =>
    setPicked((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]));

  const weeks = useMemo(() => {
    if (!layers.length) return null;
    const min = layers.reduce((a, l) => a + l.weeks[0], 0);
    const max = layers.reduce((a, l) => a + l.weeks[1], 0);
    // pieces overlap in practice — a gentle overlap discount keeps the guide realistic
    const shrink = layers.length > 2 ? 0.8 : 1;
    return [Math.max(1, Math.round(min * shrink)), Math.max(1, Math.round(max * shrink))];
  }, [layers]);

  const brief = [
    "Hi Gervas, I'd like to build a project with:",
    ...layers.map((l) => `• ${l.label}`),
    weeks ? `(Builder guide: about ${weeks[0]}–${weeks[1]} weeks)` : "",
  ].filter(Boolean).join("\n");

  return (
    <div className="mx-builder">
      <div className="mx-builder-menu">
        {LAYERS.map((l) => {
          const on = picked.includes(l.key);
          return (
            <button key={l.key} type="button" onClick={() => toggle(l.key)} aria-pressed={on} className={`mx-builder-item ${on ? "is-on" : ""}`}>
              <span className="mx-builder-dot" style={{ background: l.tone }} />
              <span className="mx-builder-text">
                <strong>{l.label}</strong>
                <small>{l.detail}</small>
              </span>
              <span className="mx-builder-plus">{on ? <Check size={16} /> : <Plus size={16} />}</span>
            </button>
          );
        })}
      </div>

      <div className="mx-builder-stack-wrap">
        <div className="mx-builder-stack" aria-live="polite">
          <div className="mx-builder-plate-top">YOUR PROJECT</div>
          {layers.length === 0 && <p className="mx-builder-empty">Pick some pieces and they stack up here.</p>}
          {[...layers].reverse().map((l, i) => (
            <div
              key={l.key}
              className="mx-builder-layer"
              style={{ background: l.tone, color: l.ink, ["--tilt" as string]: `${i % 2 ? 1.2 : -1.2}deg` }}
            >
              <span>{l.label}</span>
              <small>{l.weeks[0] === l.weeks[1] ? `~${l.weeks[0]} wk` : `${l.weeks[0]}–${l.weeks[1]} wk`}</small>
            </div>
          ))}
          <div className="mx-builder-plate">MATERU · BUILT IN TANZANIA</div>
        </div>

        <div className="mx-builder-receipt">
          <div className="mx-builder-receipt-row"><span>Pieces</span><strong>{layers.length}</strong></div>
          <div className="mx-builder-receipt-row"><span>Typical timeline</span><strong>{weeks ? `${weeks[0]}–${weeks[1]} weeks` : "—"}</strong></div>
          <p className="mx-builder-note">A rough planning guide. We confirm scope, timeline and price together.</p>
          <div className="mx-builder-actions">
            <a className="mx-btn mx-btn-primary" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(brief)}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} /> Send on WhatsApp
            </a>
            <a className="mx-btn mx-btn-ghost" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Project brief from your portfolio")}&body=${encodeURIComponent(brief)}`}>
              <Mail size={16} /> Email brief
            </a>
            <button type="button" className="mx-builder-reset" onClick={() => setPicked([])}><RotateCcw size={14} /> Reset</button>
          </div>
          <a className="mx-builder-link" href="/contact#project-form">Prefer the full form? <ArrowUpRight size={13} /></a>
        </div>
      </div>
    </div>
  );
}
