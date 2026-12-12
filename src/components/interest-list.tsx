"use client";

import { useEffect, useState } from "react";
import { BrainCircuit, Code2, Cpu, Layers3 } from "lucide-react";

const interests = [
  {
    number: "01",
    title: "Full-Stack Development",
    description: "Creating complete web applications, from intuitive interfaces to reliable backend systems.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Artificial Intelligence",
    description: "Exploring machine learning and intelligent solutions to practical problems.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Embedded Systems",
    description: "Connecting software with physical devices through sensors, microcontrollers and IoT.",
    icon: Cpu,
  },
  {
    number: "04",
    title: "Web & Poster Design",
    description: "Creating clear, memorable visuals for websites and posters, from the first idea to the final layout.",
    icon: Layers3,
  },
];

export default function InterestList() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [typedText, setTypedText] = useState("");
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (activeIndex === null) return;

    const description = interests[activeIndex].description;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = window.setTimeout(() => setTypedText(description), 0);
      return () => window.clearTimeout(timer);
    }

    let position = 0;
    const timer = window.setInterval(() => {
      position = Math.min(position + 2, description.length);
      setTypedText(description.slice(0, position));
      if (position >= description.length) window.clearInterval(timer);
    }, 32);

    return () => window.clearInterval(timer);
  }, [activeIndex, runId]);

  const activate = (index: number) => {
    setActiveIndex(index);
    setTypedText("");
    setRunId((current) => current + 1);
  };

  return (
    <div className="interest-list">
      <div className="interest-list-head"><span>MY CREATIVE FIELD</span><span>04 AREAS</span></div>
      {interests.map((interest, index) => {
        const Icon = interest.icon;
        const selected = activeIndex === index;
        const visibleDescription = selected ? typedText : interest.description;

        return (
          <button
            key={interest.number}
            type="button"
            className="interest-row"
            aria-pressed={selected}
            onClick={() => activate(index)}
          >
            <span className="interest-row-number" aria-hidden="true">{interest.number}</span>
            <span className="interest-row-copy">
              <span className="interest-row-title">{interest.title}</span>
              <span className="interest-row-description" aria-hidden="true">
                {visibleDescription}
                {selected && typedText.length < interest.description.length && <span className="interest-type-caret" />}
              </span>
              <span className="sr-only">{interest.description}</span>
            </span>
            <span className="interest-row-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.8} /></span>
          </button>
        );
      })}
      <div className="interest-footnote"><i aria-hidden="true" /><span>Learning by building, refining every detail along the way.</span></div>
    </div>
  );
}
