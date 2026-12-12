"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Play, RotateCcw, Share2, X } from "lucide-react";

type Side = "home" | "draw" | "away";
/** One pick Bashiri stored before kick-off. Written by scripts/export_bashiri_picks.py. */
type Pick = { h: string; a: string; l: string; d: string; s: [number, number]; p: "home" | "away"; c: number; n: number };
type Round = Pick & { you?: Side };
export type AiRecord = { total: number; right: number; said: number };

const ROUNDS = 5;
const result = (p: Pick): Side => (p.s[0] > p.s[1] ? "home" : p.s[1] > p.s[0] ? "away" : "draw");
const call = (p: Pick, side: Side) => (side === "draw" ? "Draw" : side === "home" ? p.h : p.a);
const day = (iso: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
const ahead = (n: number) => (n === 0 ? "on match day, before kick-off" : n === 1 ? "the day before kick-off" : `${n} days before kick-off`);

/** Five matches drawn evenly from every settled pick, so the AI gets no easy ride. */
function draw(all: Pick[]): Round[] {
  const pool = [...all];
  return Array.from({ length: ROUNDS }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
}

export default function BeatMyAi({ record }: { record: AiRecord }) {
  const all = useRef<Pick[] | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [rounds, setRounds] = useState<Round[]>([]);
  const [at, setAt] = useState(0);
  const [phase, setPhase] = useState<"intro" | "loading" | "play" | "end" | "failed">("intro");
  const [shared, setShared] = useState(false);

  const m = rounds[at];
  const played = rounds.filter((r) => r.you);
  const you = played.filter((r) => r.you === result(r)).length;
  const ai = played.filter((r) => r.p === result(r)).length;
  const percent = Math.round((record.right / record.total) * 100);

  const focus = () => requestAnimationFrame(() => {
    stage.current?.focus({ preventScroll: true });
    stage.current?.scrollIntoView({ block: "nearest" }); // keeps the whole card in view on phones
  });

  async function start() {
    setPhase("loading");
    try {
      all.current ??= (await import("@/data/bashiri-picks.json")).default as Pick[];
      setRounds(draw(all.current));
      setAt(0);
      setShared(false);
      setPhase("play");
      focus();
    } catch {
      setPhase("failed");
    }
  }

  function choose(side: Side) {
    if (m.you) return;
    setRounds((rs) => rs.map((r, i) => (i === at ? { ...r, you: side } : r)));
    focus();
  }

  function next() {
    if (at + 1 < ROUNDS) setAt(at + 1);
    else setPhase("end");
    focus();
  }

  async function share() {
    const text = `I scored ${you}/${ROUNDS} against Gervas Materu's football AI. It scored ${ai}/${ROUNDS}. Can you beat it?`;
    const url = `${window.location.origin}/#beat-my-ai`;
    try {
      if (navigator.share) await navigator.share({ text, url });
      else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setShared(true);
      }
    } catch { /* the visitor closed the share sheet */ }
  }

  const verdict = you > ai ? "You beat my AI." : you === ai ? "Dead level." : "My AI takes it.";
  const says =
    phase === "play" && m?.you
      ? m.p === result(m)
        ? m.you === m.p ? "We both saw that coming." : "My model had that one."
        : m.you === result(m) ? "Well played. It missed that." : "Football. Fooled us both."
      : phase === "play" ? "No peeking. What's your call?"
      : phase === "end" ? (you > ai ? "Respect! Now let's talk." : "Want to meet the one who built it?")
      : "I trained it. Think you know better?";

  return (
    <section id="beat-my-ai" className="ba">
      <div className="ba-pitch" aria-hidden><i /><b /></div>
      <div className="ba-wrap">
        <div className="ba-side">
          <h2>Can you beat my AI?</h2>
          <p className="ba-lead">Five real matches. Make your call, then see what my model said before kick-off and how it really ended.</p>
          <div className="ba-me">
            <div className="ba-photo"><Image src="/potrait-clean.png" alt="" fill sizes="240px" /></div>
            <p key={says} className="ba-bubble">{says}</p>
          </div>
        </div>

        <div ref={stage} className="ba-card" tabIndex={-1} aria-live="polite">
          {(phase === "intro" || phase === "loading" || phase === "failed") && (
            <div className="ba-intro">
              <p className="ba-big"><b>{record.right}</b> of {record.total}</p>
              <p>matches called right, every one of them stored before kick-off. On average the model said {record.said}%. It landed {percent}%.</p>
              <p className="ba-small">Hits and misses are all in the game. These are the matches where it gave one side at least a 50% chance.</p>
              <button type="button" className="ba-go" onClick={start} disabled={phase === "loading"}><Play size={19} fill="currentColor" /> {phase === "loading" ? "Getting the matches" : "Play five matches"}</button>
              {phase === "failed" && <p role="alert">The matches didn&apos;t load. Check your connection and press play again.</p>}
            </div>
          )}

          {phase === "play" && m && (
            <>
              <div className="ba-score">
                <span>You <b key={`y${you}`}>{you}</b></span>
                <ol aria-label={`Match ${at + 1} of ${ROUNDS}`}>{rounds.map((r, i) => <li key={i} className={i === at ? "is-now" : r.you ? "is-done" : ""} />)}</ol>
                <span><b key={`a${ai}`}>{ai}</b> My AI</span>
              </div>

              <div key={at} className="ba-match">
                <p className="ba-meta">{m.l} · {day(m.d)}</p>
                <div className="ba-teams">
                  <strong>{m.h}</strong>
                  {m.you ? <span className="ba-final" aria-label={`Final score ${m.s[0]} to ${m.s[1]}`}><i>{m.s[0]}</i><i>{m.s[1]}</i></span> : <span className="ba-vs">vs</span>}
                  <strong>{m.a}</strong>
                </div>

                {!m.you ? (
                  <div className="ba-calls">
                    <button type="button" onClick={() => choose("home")}><small>Home win</small>{m.h}</button>
                    <button type="button" onClick={() => choose("draw")}><small>Nobody wins</small>Draw</button>
                    <button type="button" onClick={() => choose("away")}><small>Away win</small>{m.a}</button>
                  </div>
                ) : (
                  <div className="ba-reveal">
                    <Verdict who="You said" what={call(m, m.you)} ok={m.you === result(m)} />
                    <Verdict who={`My AI said, ${ahead(m.n)}`} what={call(m, m.p)} ok={m.p === result(m)} chance={m.c} />
                    <button type="button" className="ba-go" onClick={next}>{at + 1 < ROUNDS ? "Next match" : "See the result"} <ArrowRight size={19} /></button>
                  </div>
                )}
              </div>
            </>
          )}

          {phase === "end" && (
            <div className="ba-end">
              <p className="ba-verdict">{verdict}</p>
              <div className="ba-total"><span>You<b>{you}</b></span><span>My AI<b>{ai}</b></span></div>
              <ul>
                {rounds.map((r, i) => (
                  <li key={i}>
                    <span>{r.h} <b>{r.s[0]}–{r.s[1]}</b> {r.a}</span>
                    <Mark ok={r.you === result(r)} who="You" /><Mark ok={r.p === result(r)} who="AI" />
                  </li>
                ))}
              </ul>
              <a className="ba-go" href="/contact#project-form">Hire the person who built it <ArrowUpRight size={19} /></a>
              <div className="ba-more">
                <button type="button" onClick={start}><RotateCcw size={17} /> Play again</button>
                <button type="button" onClick={share}><Share2 size={17} /> {shared ? "Copied" : "Share my score"}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Mark({ ok, who }: { ok: boolean; who: string }) {
  return <i className={`ba-mark ${ok ? "is-ok" : ""}`} role="img" aria-label={`${who}: ${ok ? "right" : "wrong"}`}>{ok ? <Check size={15} strokeWidth={3} /> : <X size={15} strokeWidth={3} />}</i>;
}

function Verdict({ who, what, ok, chance }: { who: string; what: string; ok: boolean; chance?: number }) {
  return (
    <div className={`ba-line ${ok ? "is-ok" : ""}`}>
      <div><small>{who}</small><strong>{what}{chance ? ` · ${chance}%` : ""}</strong></div>
      <Mark ok={ok} who={who} />
      {chance && <span className="ba-bar"><i style={{ width: `${chance}%` }} /></span>}
    </div>
  );
}
