import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import DesktopNav from "@/components/desktop-nav";
import Device from "@/components/device";
import FilmLink from "@/components/film-link";
import HeaderReveal from "@/components/header-reveal";
import MateruMark from "@/components/materu-mark";
import MobileNav from "@/components/mobile-nav";
import Story from "@/components/story";
import Gallery from "@/components/work-gallery";
import { aiBands, aiRecord, getCaseStudies } from "@/lib/projects";
import "../../materu-v2.css";
import "../../contact/contact.css";
import "../work.css";

// The page arrives whole, so the device can fly from one page into the next.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudies().find((s) => s.slug === slug);
  return study ? { title: `${study.name} | Gervas Materu`, description: study.pitch } : {};
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const all = getCaseStudies();
  const at = all.findIndex((s) => s.slug === slug);
  if (at < 0) notFound();
  const study = all[at];
  const next = all[(at + 1) % all.length];

  return (
    <main className="portfolio-theme ct-page pf" style={{ ["--stage" as string]: study.stage }}>
      <div className="ct-top" data-site-header>
        <HeaderReveal />
        <header className="contact-header mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/#home" className="contact-brand" aria-label="Materu, back to home">
            <span className="contact-brand-mark"><MateruMark className="contact-brand-symbol" /></span><strong>Materu</strong>
          </Link>
          <DesktopNav />
          <div className="contact-header-actions">
            <MobileNav />
            <Link href="/contact#project-form" className="contact-header-cta">Hire me <ArrowUpRight size={15} /></Link>
          </div>
        </header>
      </div>

      <section className={`pf-open is-${study.device}`}>
        <div className="pf-title">
          <FilmLink href="/#projects" className="pf-back"><ArrowLeft size={18} /> All projects</FilmLink>
          <h1>{study.name}</h1>
          <p className="pf-pitch">{study.pitch}</p>
          <p className="pf-status"><i className={study.live ? "is-live" : ""} />{study.status} · {study.category}</p>
          {study.demo && <a href={study.demo} target="_blank" rel="noopener noreferrer" className="po-btn is-solid">Open it live <ArrowUpRight size={17} /></a>}
        </div>
        <div className="pf-hero">
          <Device film study={study} eager sizes="(max-width: 900px) 92vw, 1100px" />
        </div>
      </section>

      <section className="pf-problem"><p>{study.problem}</p></section>

      <Story study={study} />

      {study.slug === "bashiri" && (
        <section className="pf-proof">
          <div>
            <h2>When it says 78%, it means it.</h2>
            <p>All {aiRecord.total} picks the model saved before kick-off, grouped by how sure it was. Its numbers stay within about four points of what really happened.</p>
            <Link href="/#beat-my-ai" className="pf-btn">Play against it <ArrowRight size={18} /></Link>
          </div>
          <table>
            <thead><tr><th scope="col">It said</th><th scope="col">It landed</th><th scope="col">Matches</th></tr></thead>
            <tbody>{aiBands.map((b) => <tr key={b.said}><td>{b.said}%</td><td>{b.landed}%</td><td>{b.matches}</td></tr>)}</tbody>
          </table>
        </section>
      )}

      <section className="pf-facts">
        <dl>{study.impact.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}</dl>
        <p className="pf-tech">Built with {study.technologies.join(", ")}.</p>
      </section>

      {study.gallery.length > 0 && (
        <section className="pf-look">
          <h2>Look closer</h2>
          <Gallery study={study} />
        </section>
      )}

      <FilmLink href={`/work/${next.slug}`} className={`pf-next is-${next.device}`} style={{ ["--stage" as string]: next.stage }}>
        <span><small>Next project</small><strong>{next.name} <ArrowRight aria-hidden /></strong></span>
        <Device film study={next} sizes="60vw" />
      </FilmLink>
    </main>
  );
}
