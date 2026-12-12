"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import FilmLink from "@/components/film-link";
import Device from "@/components/device";
import type { CaseStudy } from "@/lib/projects";

/** How long each project stays in front before the next one comes round. */
const TOUR_MS = 3000;

const pad = (n: number) => String(n).padStart(2, "0");

/* ── Project Orbit ────────────────────────────────────────────────────────── */

export default function CaseStudies({ studies }: { studies: CaseStudy[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hold, setHold] = useState(false); // pointer or keyboard is on something clickable
  const stage = useRef<HTMLDivElement>(null);
  const orbit = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false); // a swipe must not also open the project
  const count = studies.length;
  const study = studies[active];

  const show = useCallback((i: number) => {
    setActive((i + count) % count);
  }, [count]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      const room = Math.min(entry.boundingClientRect.height, window.innerHeight);
      setVisible(entry.intersectionRect.height > room * 0.6);
    }, { threshold: [0, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The projects keep turning by themselves. Choosing one only restarts the wait.
  useEffect(() => {
    if (paused || hold || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (document.querySelector("dialog[open]")) return;
      setActive((i) => (i + 1) % count);
    }, TOUR_MS);
    return () => window.clearInterval(t);
  }, [active, paused, hold, visible, count]);

  function tilt(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !orbit.current) return;
    const r = orbit.current.getBoundingClientRect();
    orbit.current.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    orbit.current.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -9}deg`);
  }

  function untilt() {
    orbit.current?.style.setProperty("--ry", "0deg");
    orbit.current?.style.setProperty("--rx", "0deg");
  }

  return (
      <div
        ref={stage}
        className="po-stage"
        style={{ ["--stage" as string]: study.stage, ["--glow" as string]: study.glow }}
        role="group"
        aria-roledescription="carousel"
        aria-label="Selected projects"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") show(active + 1);
          if (e.key === "ArrowLeft") show(active - 1);
        }}
        onFocus={(e) => { if (e.target.matches(":focus-visible")) setHold(true); }}
        onBlur={() => setHold(false)}
      >
        <div className="po-head">
          <p className="po-eyebrow">Selected work</p>
          <h2>Proof, not promises.</h2>
        </div>

        <span key={`word-${study.slug}`} className="po-word" aria-hidden>{study.name}</span>

        <div
          ref={orbit}
          className="po-orbit"
          onPointerMove={tilt}
          onPointerLeave={untilt}
          onPointerDown={(e) => { swiped.current = false; swipe.current = { x: e.clientX, y: e.clientY }; }}
          onPointerUp={(e) => {
            const s = swipe.current;
            swipe.current = null;
            if (!s) return;
            const dx = e.clientX - s.x;
            if (Math.abs(dx) > 8) swiped.current = true;
            if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(e.clientY - s.y)) show(active + (dx < 0 ? 1 : -1));
          }}
        >
          {studies.map((s, i) => {
            let d = (i - active + count) % count;
            if (d > count / 2) d -= count;
            const slot = d === 0 ? "front" : d === 1 ? "right" : d === -1 ? "left" : d > 0 ? "back-right" : "back-left";
            const reachable = Math.abs(d) === 1;
            return (
              <div key={s.slug} className={`po-item at-${slot}`} aria-hidden={d !== 0 && !reachable}>
                <div className="po-bob" style={{ animationDuration: `${5 + i * 0.4}s` }}>
                  {d === 0 ? (
                    <FilmLink href={`/work/${s.slug}`} draggable={false} aria-label={`Open the story of ${s.name}`} onClick={(e) => { if (swiped.current) e.preventDefault(); }}>
                      <Device film study={s} eager />
                    </FilmLink>
                  ) : (
                    <button type="button" tabIndex={reachable ? 0 : -1} onClick={() => show(i)} aria-label={`Show ${s.name}`}>
                      <Device study={s} eager={false} />
                    </button>
                  )}
                </div>
                <span className="po-shadow" />
              </div>
            );
          })}
        </div>

        <div className="po-info">
          <div key={study.slug} className="po-copy" aria-live={paused || hold ? "polite" : "off"}>
            <p className="po-cat"><i className={study.live ? "is-live" : ""} />{study.status} · {study.category}</p>
            <h3>{study.name}</h3>
            <p className="po-pitch">{study.pitch}</p>
          </div>
          <div
            className="po-actions"
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setHold(true); }}
            onPointerLeave={() => setHold(false)}
          >
            {study.demo && (
              <a href={study.demo} target="_blank" rel="noopener noreferrer" className="po-btn is-solid">Open it live <ArrowUpRight size={17} /></a>
            )}
            <FilmLink href={`/work/${study.slug}`} className="po-btn">How I built it <ArrowRight size={16} /></FilmLink>
          </div>
        </div>

        <div className="po-controls">
          <button type="button" onClick={() => show(active - 1)} aria-label="Previous project"><ChevronLeft size={20} /></button>
          <button type="button" onClick={() => show(active + 1)} aria-label="Next project"><ChevronRight size={20} /></button>
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play the project tour" : "Pause the project tour"}>{paused ? <Play size={17} /> : <Pause size={17} />}</button>
          <div className="po-dots">
            {studies.map((s, i) => (
              <button key={s.slug} type="button" onClick={() => show(i)} aria-label={s.name} aria-current={i === active} className={i === active ? "is-on" : ""}><span style={{ background: s.stage }} /></button>
            ))}
          </div>
          <p className="po-count"><b>{pad(active + 1)}</b><i />{pad(count)}</p>
        </div>
      </div>
  );
}
