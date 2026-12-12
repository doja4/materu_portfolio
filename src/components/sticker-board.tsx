"use client";

import { useRef } from "react";

const STICKERS = [
  { text: "⚽ BASHIRI", bg: "#f2a52f", fg: "#171411", x: 6, y: 10, r: -8 },
  { text: "📦 Mizania", bg: "#0f766e", fg: "#ffffff", x: 70, y: 6, r: 7 },
  { text: "🌱 AGRIWISE AI", bg: "#15803d", fg: "#ffffff", x: 74, y: 70, r: -5 },
  { text: "Next.js ✦ Django", bg: "#fff8ec", fg: "#171411", x: 4, y: 74, r: 6 },
  { text: "🇹🇿 Built in TZ", bg: "#c2410c", fg: "#ffffff", x: 40, y: 86, r: -3 },
];

/** Drag-around stickers (pointer events, no library). Hidden on small screens. */
export default function StickerBoard() {
  const board = useRef<HTMLDivElement>(null);

  function onPointerDown(e: React.PointerEvent<HTMLSpanElement>) {
    const el = e.currentTarget;
    const area = board.current?.getBoundingClientRect();
    if (!area) return;
    el.setPointerCapture(e.pointerId);
    const start = { x: e.clientX, y: e.clientY, left: el.offsetLeft, top: el.offsetTop };
    el.classList.add("is-dragging");
    const move = (ev: PointerEvent) => {
      const left = Math.min(Math.max(0, start.left + ev.clientX - start.x), area.width - el.offsetWidth);
      const top = Math.min(Math.max(0, start.top + ev.clientY - start.y), area.height - el.offsetHeight);
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
    };
    const up = () => {
      el.classList.remove("is-dragging");
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
  }

  return (
    <div ref={board} className="mx-stickers" aria-hidden>
      {STICKERS.map((s) => (
        <span
          key={s.text}
          className="mx-sticker"
          onPointerDown={onPointerDown}
          style={{ left: `${s.x}%`, top: `${s.y}%`, background: s.bg, color: s.fg, ["--r" as string]: `${s.r}deg` }}
        >
          {s.text}
        </span>
      ))}
      <p className="mx-stickers-hint">✦ Drag the stickers around ✦</p>
    </div>
  );
}
