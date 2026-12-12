import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Mail,
  MessageCircle,
  Award,
} from "lucide-react";

import Image from "next/image";
import InstagramMark from "@/components/instagram-mark";
import HeaderReveal from "@/components/header-reveal";
import MobileNav from "@/components/mobile-nav";
import DesktopNav from "@/components/desktop-nav";
import MateruMark from "@/components/materu-mark";
import WhatIBuild from "@/components/what-i-build";
import InterestList from "@/components/interest-list";
import PwaInstallButton from "@/components/pwa-install-button";
import CaseStudies from "@/components/case-studies";
import ProjectBuilder from "@/components/project-builder";
import BeatMyAi from "@/components/beat-my-ai";
import HireSection from "@/components/hire-section";
import CrossingRibbons from "@/components/crossing-ribbons";
import StickerBoard from "@/components/sticker-board";
import PortraitOrbit from "@/components/portrait-orbit";
import { aiRecord, getCaseStudies } from "@/lib/projects";
import "./materu-v2.css";
import "./beat-my-ai.css";
import {
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siTailwindcss,
  siPython,
  siDjango,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siGit,
  siGithub,
  siDocker,
  siEspressif,
} from "simple-icons";

function TikTokMark() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px]" fill="currentColor"><path d="M19.6 8.5a7.7 7.7 0 0 1-4.7-1.6v7.3a6 6 0 1 1-5.2-5.9v3.7a2.4 2.4 0 1 0 1.6 2.3V2.8h3.6c.2 2.1 1.7 3.8 4.7 4.1v1.6Z" /></svg>;
}

function BuildSeal() {
  const points = Array.from({ length: 40 }, (_, index) => {
    const angle = (Math.PI * 2 * index) / 40 - Math.PI / 2;
    const radius = index % 2 === 0 ? 58 : 50;
    return `${60 + Math.cos(angle) * radius},${60 + Math.sin(angle) * radius}`;
  }).join(" ");

  return (
    <a className="build-seal" href="#projects" aria-label="Build, learn, ship. Explore projects">
      <svg viewBox="0 0 120 120" role="img" aria-hidden="true">
        <polygon points={points} fill="#171411" />
        <defs>
          <path id="build-seal-circle" d="M 60,60 m -41,0 a 41,41 0 1,1 82,0 a 41,41 0 1,1 -82,0" />
        </defs>
        <text className="build-seal-text">
          <textPath href="#build-seal-circle">BUILD · LEARN · SHIP · BUILD · LEARN · SHIP ·</textPath>
        </text>
        <circle cx="60" cy="60" r="19" fill="#f4a62b" />
        <path d="M52 68 68 52M55 52h13v13" fill="none" stroke="#171411" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" />
      </svg>
    </a>
  );
}

const highlights = [
  { value: "05", label: "Featured Projects" },
  { value: "2027", label: "Expected Graduation" },
  { value: "∞", label: "Ideas to Build" },
];

/** Skills that circle the hero portrait. */
const orbitSkills = [
  { name: "Next.js", path: siNextdotjs.path },
  { name: "Python", path: siPython.path },
  { name: "Django", path: siDjango.path },
  { name: "TypeScript", path: siTypescript.path },
  { name: "PostgreSQL", path: siPostgresql.path },
  { name: "ESP32", path: siEspressif.path },
];

const skillGroups = [
  {
    number: "01",
    title: "Frontend",
    detail: "Interfaces & web apps",
    skills: [
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "TypeScript", icon: siTypescript },
      { name: "JavaScript", icon: siJavascript },
      { name: "Tailwind CSS", icon: siTailwindcss },
    ],
  },
  {
    number: "02",
    title: "Backend",
    detail: "APIs & application logic",
    skills: [
      { name: "Python", icon: siPython },
      { name: "Django", icon: siDjango },
      { name: "Node.js", icon: siNodedotjs },
      { name: "REST APIs", icon: null },
    ],
  },
  {
    number: "03",
    title: "Data & Tools",
    detail: "Storage, versioning & deployment",
    skills: [
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "Prisma", icon: siPrisma },
      { name: "Git", icon: siGit },
      { name: "GitHub", icon: siGithub },
      { name: "Docker", icon: siDocker },
    ],
  },
  {
    number: "04",
    title: "AI & Embedded",
    detail: "Intelligent systems & hardware",
    skills: [
      { name: "Machine Learning", icon: null },
      { name: "Python", icon: siPython },
      { name: "ESP32", icon: siEspressif },
      { name: "IoT", icon: null },
    ],
  },
];

export default function Home() {
  const tickerItems = ["Full-Stack Development", "Artificial Intelligence", "Embedded Systems", "Bashiri", "Mizania", "Kilicare", "HeroPlus", "Agriwise AI"];
  return (
      <main className="portfolio-theme overflow-hidden bg-[#f2ecdf] text-[#241d18]">
      {/* NAVIGATION */}
      <header data-site-header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-orange-300/30 bg-[#101713]/95 px-5 py-3 shadow-2xl shadow-black/30 backdrop-blur-xl lg:px-7">
          <HeaderReveal />
          <a href="#home" className="group flex items-center gap-3">
            <div className="header-brand-mark flex h-10 w-10 items-center justify-center rounded-xl border border-orange-400/30 bg-[#0b0c0e] transition group-hover:border-orange-300">
              <MateruMark className="header-brand-symbol" />
            </div>
            <div>
              <p className="text-xl font-extrabold tracking-wide text-white sm:text-2xl">Materu</p>
            </div>
          </a>

          <DesktopNav />

          <MobileNav />

          <a
            href="/contact#project-form"
            className="rounded-full bg-orange-400 px-5 py-2.5 text-xs font-bold text-[#071b16] transition hover:bg-orange-300"
          >
            Hire me <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="hero-stage relative flex min-h-[660px] flex-col items-center justify-between px-6 pb-10 pt-20 sm:min-h-[700px] lg:min-h-[100svh] lg:items-stretch lg:px-10"
      >
        <div className="hero-sand absolute inset-0" aria-hidden="true" />
        <div className="hero-grid absolute inset-0 opacity-60" />
        <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-500/[0.07] blur-[130px]" />
        <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-emerald-500/[0.08] blur-[130px]" />
        <BuildSeal />

        <div className="hero-content relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-4 lg:grid-cols-[1fr_1fr_1fr]">
          <div className="hero-heading relative z-30 order-1 mx-auto max-w-3xl text-center lg:order-1 lg:col-span-3 lg:row-start-1 lg:mt-3">
            <div className="hero-badge mb-5 inline-flex lg:hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-2 text-xs text-emerald-300">
              <span className="hero-badge-icon flex h-8 w-8 items-center justify-center rounded-full bg-[#171411] text-orange-400">
                <Award size={16} strokeWidth={2.2} />
              </span>
              Computer Engineering Student · Tanzania
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-[68px]">
              I&apos;m <span className="bg-gradient-to-r from-orange-300 via-orange-400 to-amber-600 bg-clip-text text-transparent">Gervas Materu</span>
            </h1>
            <p className="mt-4 text-base text-white/65 sm:text-lg">Computer Engineering Student &amp; Full-Stack Developer · Tanzania</p>
          </div>

          <div className="order-3 z-10 mt-5 max-w-xs self-center lg:order-2 lg:row-start-2 lg:mt-24">
            <p className="mb-4 text-sm font-medium text-white/60">Find me around the web</p>
            <div className="flex gap-2">
              {[
                { icon: InstagramMark, label: "Instagram: @materu.tech", href: "https://www.instagram.com/materu.tech/" },
                { icon: TikTokMark, label: "TikTok: @materu.tech", href: "https://www.tiktok.com/@materu.tech" },
                { icon: MessageCircle, label: "WhatsApp: 0650745642", href: "https://wa.me/255650745642" },
                { icon: Mail, label: "Email", href: "mailto:materugervas5@gmail.com" },
              ].map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} aria-label={label} title={label} target={href.startsWith("https:") ? "_blank" : undefined} rel={href.startsWith("https:") ? "noopener noreferrer" : undefined} className="social-link flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#171411] text-[#fff8ec] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"><Icon size={17} /></a>
              ))}
            </div>
            <div className="mt-16">
              <p className="text-3xl font-bold text-white"><span className="text-orange-400">05</span> projects</p>
              <p className="mt-1 text-sm text-white/50">Ideas in software, AI &amp; engineering</p>
            </div>
          </div>

          <div className="hero-portrait order-2 z-0 mx-auto mt-0 w-full max-w-[440px] lg:order-2 lg:col-start-2 lg:row-start-2 lg:-mt-10 lg:w-[560px] lg:max-w-none">
            <div className="hero-orbit" />
            <div className="hero-image relative mx-auto aspect-square w-full overflow-hidden">
              <PortraitOrbit skills={orbitSkills} />
            </div>
            <div className="hero-cta absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full border-2 border-[#241d18] bg-[#fffaf0] p-1.5 text-base font-bold text-[#101713] shadow-xl">
              <a href="#projects" className="inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-orange-400 px-6 py-3.5 transition hover:bg-orange-300">See my work <ArrowRight className="inline-flex shrink-0 rounded-full bg-[#241d18] p-1 text-white" size={29} /></a>
              <a href="/contact#project-form" className="whitespace-nowrap px-5 py-3.5">Hire me</a>
            </div>
          </div>

          <div className="order-4 z-10 mt-5 max-w-xs justify-self-end text-right lg:order-3 lg:row-start-2 lg:mt-24">
            <p className="text-4xl font-black text-orange-400">“</p>
            <p className="text-lg leading-7 text-white/65">I build useful technology for real world problems.</p>
            <div className="mt-12 flex max-w-[300px] flex-wrap justify-end gap-2">
              {["Full-Stack", "AI & ML", "IoT", "Embedded Systems"].map((item, i) => <span key={item} className={`rounded-full border px-4 py-2 text-sm font-bold sm:text-[15px] ${i % 2 ? "border-orange-300 bg-orange-400 text-[#101713]" : "border-orange-400/40 bg-[#101713] text-white"}`}>{item}</span>)}
            </div>
          </div>

          <div className="hidden">
            <p className="mt-5 max-w-xl text-base leading-8 text-white/50">
              I&apos;m a Computer Engineering student and developer interested in building useful software, exploring artificial intelligence and connecting technology with real-world problems.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-orange-400 px-7 py-4 text-sm font-bold text-[#071b16] transition hover:-translate-y-1 hover:bg-orange-300"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-orange-400/50 hover:text-orange-300"
              >
                More About Me
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-2xl font-bold text-orange-400 sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-white/40">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden">
            <div className="absolute -inset-5 rounded-full bg-gradient-to-br from-orange-400/15 to-emerald-400/10 blur-2xl" />

            <div className="relative mx-auto aspect-square w-full max-w-[380px] overflow-hidden rounded-full ring-[6px] ring-orange-400 shadow-2xl shadow-orange-500/20">
              <Image
                src="/potrait-clean.png"
                alt="Portrait of Gervas Materu"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 448px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071b16]/40 via-transparent to-transparent" />
            </div>

            <div className="mt-8 flex items-center justify-between px-2">
              <div>
                <p className="text-sm font-bold text-white">Gervas Materu</p>
                <p className="text-[11px] text-white/45">
                  Computer Engineer · Developer
                </p>
              </div>
              <span className="flex items-center gap-2 text-[11px] text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Tanzania
              </span>
            </div>
          </div>
        </div>
        <div className="ticker border-y border-orange-400 bg-[#101713] py-5" aria-label="Areas of work">
          <div className="ticker-track">{[...tickerItems, ...tickerItems].map((item, index) => <span key={`${item}-${index}`}>{item}<i aria-hidden="true" /></span>)}</div>
        </div>
      </section>

      <CrossingRibbons />

      {/* PROJECTS: first thing after the hero, because proof comes first */}
      <section id="projects" className="po-section">
        <CaseStudies studies={getCaseStudies()} />
      </section>

      <BeatMyAi record={aiRecord} />

      <HireSection />

      <WhatIBuild />

      {/* SKILLS */}
      <section id="skills" className="skills-section px-6 py-24 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="skills-heading">
            <p className="skills-eyebrow"><span /> MY STACK <span className="skills-eyebrow-dot" /></p>
            <h2>Tools behind <span>the builds.</span></h2>
            <p>Technologies I use to turn practical ideas into working products.</p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article key={group.number} className="skills-card">
                <div className="skills-card-top">
                  <span className="skills-number">{group.number}</span>
                  <span className="skills-card-line" />
                  <span className="skills-card-detail">{group.detail}</span>
                </div>
                <h3>{group.title}</h3>
                <div className="skills-items">
                  {group.skills.map(({ name, icon }) => (
                    <div className="skills-item" key={name}>
                      <span className="skills-item-icon" aria-hidden="true">
                        {icon ? <svg width="18" height="18" viewBox="0 0 24 24" focusable="false"><path d={icon.path} /></svg> : <Code2 size={19} strokeWidth={2.2} />}
                      </span>
                      <span>{name}</span>
                    </div>
                  ))}
                </div>
                <span className="skills-card-accent" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT BUILDER */}
      <section id="builder" className="mx-builder-section px-6 py-24 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="mx-eyebrow"><span /> BUILD YOUR PROJECT</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-[#171411] sm:text-5xl md:text-6xl">Stack it up.<br /><span className="text-[#b45309]">Send it to me.</span></h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#4a3d33]">Pick what your product needs. Watch it stack, see a typical timeline, and send the brief straight to my WhatsApp or email.</p>
          </div>
          <ProjectBuilder />
        </div>
      </section>

      {/* INTERESTS */}
      <section id="notes" className="interest-lab px-6 py-24 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="interest-heading">
            <div>
              <p className="interest-kicker"><span /> THE THINGS I MAKE</p>
              <h2>Ideas, made <span>real.</span></h2>
            </div>
            <p className="interest-intro">I move between engineering and visual design—building useful websites, exploring intelligent systems, and making posters that give ideas a clear voice.</p>
          </div>

          <div className="interest-layout">
            <div className="interest-poster" aria-label="Creative work: web, systems, and poster design">
              <div className="interest-poster-grid" />
              <div className="interest-poster-meta"><span>GERVAS MATERU</span><span>CREATIVE ENGINEERING · 01—04</span></div>
              <div className="interest-poster-art">
                <span className="poster-overline">DESIGN × TECHNOLOGY</span>
                <p>MAKE<br /><em>IDEAS</em><br />MATTER<span className="poster-period">.</span></p>
                <div className="poster-orbit poster-orbit-one" />
                <div className="poster-orbit poster-orbit-two" />
                <span className="poster-mark">GM<span>®</span></span>
              </div>
              <div className="interest-poster-footer"><span>WEB EXPERIENCES</span><span>VISUAL STORIES</span><span>BUILT IN TANZANIA <ArrowUpRight size={14} /></span></div>
            </div>

            <InterestList />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-teaser-section px-6 py-20 sm:py-24 lg:px-10">
        <div className="contact-teaser mx-auto max-w-7xl" style={{ position: "relative" }}>
          <Image src="/hero-backgournd.jpg" alt="Creative work in progress on a digital tablet" fill sizes="(max-width: 900px) 100vw, 90vw" className="contact-teaser-image" />
          <div className="contact-teaser-shade" />
          <div className="contact-teaser-copy">
            <p className="contact-teaser-kicker"><span /> CONTACT / 01</p>
            <h2>Got an idea?<br /><span>Let&apos;s make it real.</span></h2>
            <p className="contact-teaser-description">Websites, posters, software ideas—tell me what you&apos;re working on and let&apos;s shape the next step together.</p>
            <div className="contact-teaser-tags"><span>WEB</span><i /> <span>VISUAL DESIGN</span><i /> <span>ENGINEERING</span></div>
          </div>
          <div className="contact-teaser-card">
            <div className="contact-teaser-card-top"><span>START HERE</span><span>GM ↗</span></div>
            <h3>Let&apos;s talk<br />about your project.</h3>
            <a className="contact-teaser-main-link" href="/contact#project-form">Start a project <ArrowUpRight size={17} /></a>
            <div className="contact-teaser-divider" />
            <a className="contact-teaser-direct" href="mailto:materugervas5@gmail.com"><Mail size={16} /><span>Email me</span><ArrowUpRight size={14} /></a>
            <a className="contact-teaser-direct" href="https://wa.me/255650745642" target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /><span>WhatsApp</span><ArrowUpRight size={14} /></a>
            <a className="contact-teaser-direct" href="https://www.instagram.com/materu.tech/" target="_blank" rel="noopener noreferrer"><InstagramMark size={16} /><span>@materu.tech</span><ArrowUpRight size={14} /></a>
          </div>
          <span className="contact-teaser-index">DAR ES SALAAM · TZ</span>
          <StickerBoard />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer px-6 py-7 lg:px-10">
        <div className="site-footer-inner mx-auto max-w-7xl">
          <div className="site-footer-main">
            <a href="#home" className="site-footer-brand">
              <Image src="/brand/logo-symbol.svg" alt="Materu brand symbol" width={44} height={44} />
              <span><strong>MATERU</strong><small>DIGITAL PRODUCTS</small></span>
            </a>
            <nav className="site-footer-nav" aria-label="Footer navigation">
              <a href="#about">What I Build</a>
              <a href="#projects">Projects</a>
              <a href="#notes">Creative Lab</a>
              <a href="/contact">Contact</a>
              <a href="https://www.instagram.com/materu.tech/" target="_blank" rel="noopener noreferrer">Instagram</a>
            </nav>
            <div className="site-footer-actions">
              <PwaInstallButton />
              <a href="/contact#project-form" className="site-footer-cta">Let&apos;s talk <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="site-footer-bottom">
            <span>© 2026 Gervas Materu</span>
            <span>Designed &amp; built in Tanzania</span>
            <a href="#home">Back to top <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </footer>
    </main>
  );
}
