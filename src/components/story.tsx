"use client";

import { useEffect, useRef, useState } from "react";
import Device from "@/components/device";
import type { CaseStudy } from "@/lib/projects";

/** The screenshot whose file name starts with the chapter's number, else the cover. */
const shotFor = (study: CaseStudy, shot: string) =>
  (shot && study.gallery.find((src) => src.split("/").pop()?.startsWith(shot))) || study.gallery[0];

/** The text scrolls; the device stays put and changes screen with each chapter. */
export default function Story({ study }: { study: CaseStudy }) {
  const root = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setNow(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    root.current?.querySelectorAll("[data-i]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="pf-story">
      <div className="pf-chapters">
        {study.chapters.map((c, i) => (
          <article key={c.title} data-i={i} className={i === now ? "is-now" : ""}>
            {study.gallery.length > 0 && <div className={`pf-inline is-${study.device}`}><Device study={study} shot={shotFor(study, c.shot)} sizes="90vw" /></div>}
            <h2>{c.title}</h2>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
      <div className="pf-screen" aria-hidden>
        <div className={`pf-sticky is-${study.device}`}>
          {study.chapters.map((c, i) => (
            <div key={c.title} className={i === now ? "is-now" : i < now ? "is-past" : ""}><Device study={study} shot={shotFor(study, c.shot)} sizes="50vw" /></div>
          ))}
        </div>
      </div>
    </div>
  );
}
