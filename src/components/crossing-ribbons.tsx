const TOP = ["Full-stack apps", "AI that explains itself", "PWAs that feel native", "IoT dashboards", "Shipped, not just coded"];
const BOTTOM = ["Next.js", "Django", "TypeScript", "Python", "PostgreSQL", "ESP32", "Machine Learning", "Docker"];

export default function CrossingRibbons() {
  const a = [...TOP, ...TOP, ...TOP];
  const b = [...BOTTOM, ...BOTTOM, ...BOTTOM];
  return (
    <section aria-hidden className="mx-ribbons">
      <div className="mx-ribbon mx-ribbon-ink">
        <div className="mx-ribbon-track">{a.map((t, i) => <span key={i}>{t}<i>✦</i></span>)}</div>
      </div>
      <div className="mx-ribbon mx-ribbon-amber">
        <div className="mx-ribbon-track is-reverse">{b.map((t, i) => <span key={i}>{t}<i>●</i></span>)}</div>
      </div>
    </section>
  );
}
