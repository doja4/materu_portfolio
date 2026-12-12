"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "What I Build", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Creative Lab", href: "#notes" },
  { label: "Contact", href: "/contact" },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnScroll = () => setOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsidePress);
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      window.removeEventListener("scroll", closeOnScroll);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = links
      .filter((link) => link.href.startsWith("#"))
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.6] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const currentActive = pathname === "/contact" ? "contact" : pathname.startsWith("/work/") ? "projects" : active;

  return (
    <div className="mobile-nav-root lg:hidden" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Toggle navigation menu"
        aria-expanded={open}
        aria-controls="mobile-site-menu"
        className="mobile-nav-toggle flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-orange-400/50 hover:text-orange-300"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div id="mobile-site-menu" className="mobile-nav-panel absolute inset-x-0 top-full">
          <nav className="mobile-nav-links mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
            <div className="mobile-nav-heading"><span>Explore</span><span>Navigate the portfolio</span></div>
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href === "/contact" ? "/contact" : pathname !== "/" ? `/${link.href}` : link.href}
                onClick={() => { setOpen(false); setActive(link.href === "/contact" ? "contact" : link.href.slice(1)); }}
                aria-current={currentActive === (link.href === "/contact" ? "contact" : link.href.slice(1)) ? "location" : undefined}
                className={`mobile-nav-link rounded-xl px-4 py-3 text-sm font-semibold transition hover:bg-white/5 hover:text-orange-300 ${currentActive === (link.href === "/contact" ? "contact" : link.href.slice(1)) ? "text-orange-300" : "text-white/70"}`}
              >
                <span className="mobile-nav-number" aria-hidden="true">0{index + 1}</span>
                <span>{link.label}</span>
                <span className="mobile-nav-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
