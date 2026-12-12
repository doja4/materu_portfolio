"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, type ComponentProps } from "react";

let arrived: (() => void) | null = null;

/** Lives in the layout and reports when the next page is on screen. */
export function FilmStage() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    arrived?.();
    arrived = null;
  }, [pathname]);
  return null;
}

/**
 * A link that cuts like a film: whatever carries the same view-transition-name
 * on both pages (see Device `film`) flies from its old place to its new one.
 * Where the browser can't do that, or motion is reduced, it is a plain link.
 */
export default function FilmLink({ href, onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const router = useRouter();
  return (
    <Link
      {...rest}
      href={href}
      prefetch
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        e.preventDefault();
        const cut = document.startViewTransition(
          () => new Promise<void>((resolve) => {
            arrived = resolve;
            window.setTimeout(resolve, 2500); // never hold the screen on a slow connection
            router.push(href);
          }),
        );
        cut.ready.catch(() => undefined); // skipped cuts still navigate
        cut.finished.catch(() => undefined);
      }}
    />
  );
}
