"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, BrainCircuit, Code2, Cpu, Layers3 } from "lucide-react";

const capabilities = [
  {
    number: "01",
    title: "Web platforms",
    short: "Full-stack products built around real workflows.",
    detail: "From user-facing interfaces to the data and application logic behind them. Current examples include a football prediction platform and a sales and inventory SaaS.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    projects: "Bashiri · Mizania · Kilicare",
    image: "/work/kilicare/01-home.webp",
    icon: Code2,
    tone: "amber",
  },
  {
    number: "02",
    title: "Backend & data",
    short: "APIs, business logic and structured data systems.",
    detail: "Building the server-side pieces that power useful products: API endpoints, application rules, authentication flows and database-backed features.",
    stack: ["Django", "Node.js", "PostgreSQL", "Prisma"],
    projects: "Bashiri · Mizania · Kilicare",
    image: "/work/mizaniplus/02-reports.webp",
    icon: Layers3,
    tone: "sand",
  },
  {
    number: "03",
    title: "AI & connected systems",
    short: "Intelligent software connected to real-world signals.",
    detail: "Exploring machine learning with sensor data and embedded devices. AGRIWISE AI combines soil monitoring, weather information and crop requirements to support planting decisions.",
    stack: ["Python", "Machine Learning", "ESP32", "IoT"],
    projects: "AGRIWISE AI · In development",
    image: "",
    icon: BrainCircuit,
    tone: "green",
  },
];

export default function WhatIBuild() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = capabilities[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section id="about" className="what-build-section relative overflow-hidden px-6 py-24 sm:py-28 lg:px-10">
      <div className="what-build-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="what-build-heading mb-12 flex flex-col justify-between gap-7 lg:mb-14 lg:flex-row lg:items-end">
          <div>
            <p className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.28em] text-orange-500">
              <span className="h-px w-8 bg-orange-500" />
              What I build
            </p>
            <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-.045em] text-[#211a16] sm:text-5xl lg:text-6xl">
              From an idea to <span className="text-orange-500">something useful.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-[#62564d] lg:pb-1">
            I&apos;m Gervas, a Computer Engineering student at the University of Dodoma. I build software, explore AI and connect code to real-world problems.
          </p>
        </div>

        <div className="what-build-console grid gap-6 lg:grid-cols-[1.02fr_.98fr] lg:gap-8">
          <div className="capability-list" aria-label="Areas I build in">
            {capabilities.map((item, index) => {
              const Icon = item.icon;
              const isActive = index === activeIndex;

              return (
                <button
                  key={item.number}
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`capability-row ${isActive ? "is-active" : ""}`}
                >
                  <span className="capability-index">{item.number}<i /></span>
                  <span className="capability-copy">
                    <span className="capability-title"><Icon size={21} />{item.title}</span>
                    {isActive && (
                      <span className="capability-expanded">
                        <span className="capability-short">{item.short}</span>
                        <span className="capability-detail">{item.detail}</span>
                        <span className="capability-stack">{item.stack.map((skill) => <span key={skill}>{skill}</span>)}</span>
                      </span>
                    )}
                  </span>
                  <span className="capability-arrow" aria-hidden="true">{isActive ? <ArrowDownRight size={19} /> : <ArrowUpRight size={19} />}</span>
                </button>
              );
            })}
            <a href="#projects" className="what-build-link">Explore all projects <ArrowUpRight size={17} /></a>
          </div>

          <div className={`project-preview tone-${active.tone}`} aria-live="polite">
            <div className="preview-topline">
              <span><i /> SELECTED BUILD</span>
              <span>{active.number} / 03</span>
            </div>
            <div className="preview-art">
              <div className="preview-grid" />
              {active.image ? (
                <Image key={active.image} src={active.image} alt={`${active.projects} project preview`} fill sizes="(max-width: 1024px) 100vw, 44vw" className="preview-image" />
              ) : (
                <div className="agri-visual" key="agri-visual">
                  <div className="agri-orbit orbit-one" /><div className="agri-orbit orbit-two" />
                  <div className="agri-core"><Cpu size={42} strokeWidth={1.4} /><span>FIELD DATA</span></div>
                  <span className="agri-node node-one">SOIL</span><span className="agri-node node-two">WEATHER</span><span className="agri-node node-three">CROP</span>
                </div>
              )}
              <div className="preview-image-shade" />
              <div className="preview-icon"><ActiveIcon size={20} /></div>
            </div>
            <div className="preview-caption">
              <div><span className="preview-label">PROJECT CONNECTION</span><p>{active.projects}</p></div>
              <span className="preview-open"><ArrowUpRight size={19} /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
