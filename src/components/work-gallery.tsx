"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Cpu, Expand, X } from "lucide-react";
import type { CaseStudy } from "@/lib/projects";

/** Screenshots with a full-screen view. */
export default function Gallery({ study }: { study: CaseStudy }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const count = study.gallery.length;

  if (count === 0) {
    return (
      <div className="mx-gallery-empty">
        <Cpu size={30} />
        <p>{study.status}</p>
        <span>Screens will be shown here once the build is ready.</span>
      </div>
    );
  }

  const go = (d: number) => setIndex((i) => (i + d + count) % count);
  const alt = `${study.name} screenshot ${index + 1} of ${count}`;

  return (
    <div className="mx-gallery">
      <div className={`mx-gallery-stage is-${study.device}`}>
        {study.gallery.map((src, i) => (
          <div key={src} className={`mx-gallery-slide ${i === index ? "is-active" : ""}`} aria-hidden={i !== index}>
            <Image src={src} alt={i === index ? alt : ""} fill sizes="(max-width: 900px) 92vw, 640px" className="mx-gallery-img" />
          </div>
        ))}
        <button type="button" className="mx-gallery-zoom" onClick={() => dialog.current?.showModal()} aria-label="View screenshot full screen">
          <Expand size={16} />
        </button>
        {count > 1 && (
          <>
            <button type="button" className="mx-gallery-nav is-prev" onClick={() => go(-1)} aria-label="Previous screenshot"><ChevronLeft size={18} /></button>
            <button type="button" className="mx-gallery-nav is-next" onClick={() => go(1)} aria-label="Next screenshot"><ChevronRight size={18} /></button>
          </>
        )}
      </div>
      {count > 1 && (
        <div className="mx-gallery-thumbs">
          {study.gallery.map((src, i) => (
            <button key={src} type="button" onClick={() => setIndex(i)} aria-label={`Show screenshot ${i + 1}`} aria-pressed={i === index} className={i === index ? "is-active" : ""}>
              <Image src={src} alt="" fill sizes="96px" className="mx-gallery-img" />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        className="mx-lightbox"
        aria-label={`${study.name} screenshots`}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onKeyDown={(e) => {
          e.stopPropagation();
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <div className="mx-lightbox-frame">
          <Image src={study.gallery[index]} alt={alt} fill sizes="96vw" className="mx-lightbox-img" />
        </div>
        <button type="button" className="mx-lightbox-close" onClick={() => dialog.current?.close()} aria-label="Close"><X size={20} /></button>
      </dialog>
    </div>
  );
}
