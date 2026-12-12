"use client";

import { useEffect, useRef } from "react";

/**
 * Hides the site header while the visitor scrolls down and brings it back the
 * moment they scroll up. Goes inside the element marked `data-site-header`.
 */
export default function HeaderReveal() {
  const mark = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const header = mark.current?.closest<HTMLElement>("[data-site-header]");
    if (!header) return;
    let last = window.scrollY;

    const show = () => header.removeAttribute("data-hidden");
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - last) < 6) return; // ignore tiny finger jitters
      const busy = header.querySelector('[aria-expanded="true"], :focus-visible');
      if (y > last && y > 110 && !busy) header.setAttribute("data-hidden", "");
      else show();
      last = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", show); // keyboard users always see it
    return () => {
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", show);
    };
  }, []);

  return <span ref={mark} hidden />;
}
