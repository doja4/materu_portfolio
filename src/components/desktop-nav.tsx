"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", id: "home" },
  { label: "Projects", id: "projects" },
  { label: "What I Build", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Creative Lab", id: "notes" },
  { label: "Contact", id: "contact" },
];

export default function DesktopNav() {
  const pathname = usePathname();
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const currentActive = pathname === "/contact" ? "contact" : pathname.startsWith("/work/") ? "projects" : active;

  return (
    <nav className="desktop-site-nav hidden items-center gap-7 text-base font-semibold lg:flex" aria-label="Main navigation">
      {links.map(({ label, id }) => {
        const href = id === "contact" ? "/contact" : pathname !== "/" ? `/#${id}` : `#${id}`;
        const isActive = currentActive === id;
        return (
          <a
            key={id}
            href={href}
            className={`desktop-site-nav-link${isActive ? " is-active" : ""}`}
            aria-current={isActive ? "page" : undefined}
          >
            {label}
          </a>
        );
      })}
    </nav>
  );
}
