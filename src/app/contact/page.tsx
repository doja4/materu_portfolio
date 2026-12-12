import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ContactStage from "@/components/contact-stage";
import CrossingRibbons from "@/components/crossing-ribbons";
import DesktopNav from "@/components/desktop-nav";
import HeaderReveal from "@/components/header-reveal";
import MobileNav from "@/components/mobile-nav";
import MateruMark from "@/components/materu-mark";
import PwaInstallButton from "@/components/pwa-install-button";
import "../materu-v2.css";
import "./contact.css";

export const metadata = {
  title: "Contact | Gervas Materu",
  description: "Get in touch with Gervas Materu about websites, visual design and engineering projects.",
};

export default function ContactPage() {
  return (
    <main className="portfolio-theme ct-page">
      <div className="ct-top" data-site-header>
      <HeaderReveal />
      <header className="contact-header mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/#home" className="contact-brand" aria-label="Materu, back to home">
          <span className="contact-brand-mark"><MateruMark className="contact-brand-symbol" /></span><strong>Materu</strong>
        </Link>
        <DesktopNav />
        <div className="contact-header-actions">
          <Link href="/#home" className="contact-back"><ArrowLeft size={15} /> Back</Link>
          <MobileNav />
          <a href="mailto:materugervas5@gmail.com" className="contact-header-cta">Email me <ArrowUpRight size={15} /></a>
        </div>
      </header>
      </div>

      <ContactStage />
      <CrossingRibbons />

      <footer className="contact-page-footer mx-auto max-w-7xl">
        <Link href="/#home" className="contact-page-footer-brand">
          <Image src="/brand/logo-symbol.svg" alt="Materu brand symbol" width={38} height={38} />
          <span><strong>MATERU</strong><small>DIGITAL PRODUCTS</small></span>
        </Link>
        <span>Thoughtful ideas. Useful technology.</span>
        <PwaInstallButton />
        <Link href="/#home">Back to home <ArrowUpRight size={14} /></Link>
      </footer>
    </main>
  );
}
