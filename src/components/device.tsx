import Image from "next/image";
import { Cpu } from "lucide-react";
import type { CaseStudy } from "@/lib/projects";

/**
 * A phone or browser frame around a project screenshot. With `film` it keeps
 * its identity between pages, so it grows from the orbit into its own page.
 * Only one visible device per project may use it.
 */
export default function Device({ study, eager = false, shot, sizes, film = false }: { study: CaseStudy; eager?: boolean; shot?: string; sizes?: string; film?: boolean }) {
  const cover = shot ?? study.gallery[0];
  return (
    <span className={`po-device is-${study.device}`} style={film ? { viewTransitionName: `film-${study.slug}`, viewTransitionClass: "film" } : undefined}>
      {study.device === "browser" && <span className="po-bar"><i /><i /><i /></span>}
      <span className="po-screen">
        {cover ? (
          <Image src={cover} alt="" fill sizes={sizes ?? "(max-width: 900px) 80vw, 720px"} className="po-shot" loading={eager ? "eager" : "lazy"} />
        ) : (
          <span className="po-wip"><Cpu size={44} /><b>{study.name}</b><small>{study.status}</small></span>
        )}
      </span>
    </span>
  );
}
