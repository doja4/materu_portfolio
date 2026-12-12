"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export type OrbitSkill = { name: string; path: string };

/** The hero photo, untouched, with skills circling behind and in front of the neck. */
export default function PortraitOrbit({ skills }: { skills: OrbitSkill[] }) {
  const root = useRef<HTMLDivElement>(null);
  const badges = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const host = root.current;
    if (!host) return;

    let turn = 0.5, frame = 0, last = 0, visible = true;

    const place = () => {
      const size = host.clientWidth;
      const rx = Math.min(size * 0.47, window.innerWidth / 2 - 30);
      badges.current.forEach((el, i) => {
        if (!el) return;
        const a = turn + (i / badges.current.length) * Math.PI * 2;
        const near = Math.sin(a); // 1 = in front of the chest, -1 = behind the neck
        el.style.transform = `translate(-50%, -50%) translate3d(${Math.cos(a) * rx}px, ${near * size * 0.17}px, 0) scale(${0.8 + 0.2 * near})`;
        el.style.zIndex = near > 0 ? "3" : "0";
        el.style.opacity = String(0.82 + 0.18 * near);
      });
    };
    place();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.addEventListener("resize", place);
      return () => window.removeEventListener("resize", place);
    }

    const loop = (now: number) => {
      turn += Math.min(0.05, (now - last) / 1000) * 0.42;
      last = now;
      place();
      frame = visible ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
    });
    io.observe(host);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div ref={root} className="p3">
      <div className="p3-face">
        <Image src="/potrait-clean.png" alt="Gervas Materu, smiling, in a grey sweater" fill priority sizes="(max-width: 768px) 90vw, 560px" className="p3-photo" />
      </div>
      {skills.map((s, i) => (
        <span key={s.name} ref={(el) => { badges.current[i] = el; }} className="p3-badge" aria-hidden>
          <svg viewBox="0 0 24 24" width="17" height="17"><path d={s.path} fill="currentColor" /></svg>
          <b>{s.name}</b>
        </span>
      ))}
    </div>
  );
}
