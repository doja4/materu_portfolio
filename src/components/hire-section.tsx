import { ArrowUpRight, BrainCircuit, Cpu, LayoutDashboard, PenTool, Rocket, Search, ShieldCheck, Smartphone } from "lucide-react";

const SERVICES = [
  { icon: LayoutDashboard, title: "Full-stack web apps", text: "From the first screen to the database — dashboards, SaaS, booking and sales systems.", tone: "#f2a52f", ink: "#171411" },
  { icon: Smartphone, title: "Mobile-ready products", text: "Installable PWAs that feel like native apps, built mobile-first for real phones.", tone: "#171411", ink: "#f2a52f" },
  { icon: BrainCircuit, title: "AI & data features", text: "Prediction models, smart recommendations and dashboards that explain the numbers.", tone: "#6d28d9", ink: "#ffffff" },
  { icon: Cpu, title: "IoT & embedded", text: "ESP32 sensors and devices connected to live web dashboards.", tone: "#0f766e", ink: "#ffffff" },
  { icon: PenTool, title: "Brand & visual design", text: "Posters, logos and interfaces that make an idea look as good as it works.", tone: "#c2410c", ink: "#ffffff" },
  { icon: ShieldCheck, title: "Quality you can check", text: "Tested backends, clean code in Git, and products you can actually open and use.", tone: "#15803d", ink: "#ffffff" },
];

const PROCESS = [
  { icon: Search, step: "01", title: "Understand", text: "We define the real problem, the users and what “done” looks like." },
  { icon: PenTool, step: "02", title: "Design", text: "Screens and flows you can click through before a line of production code." },
  { icon: LayoutDashboard, step: "03", title: "Build", text: "Weekly progress you can open on your phone — no black box." },
  { icon: Rocket, step: "04", title: "Launch & support", text: "Deployed live, measured, and improved after launch." },
];

export default function HireSection() {
  return (
    <section id="hire" className="mx-hire px-6 py-24 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mx-hire-head">
          <p className="mx-eyebrow"><span /> WHY WORK WITH ME</p>
          <h2>I don&apos;t just write code.<br /><span>I ship products you can open.</span></h2>
          <div className="mx-availability">
            <i /> Available for internships, junior roles &amp; freelance projects
          </div>
        </div>

        <div className="mx-services">
          {SERVICES.map(({ icon: Icon, title, text, tone, ink }) => (
            <article key={title} className="mx-service">
              <span className="mx-service-icon" style={{ background: tone, color: ink }}><Icon size={22} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="mx-process">
          <p className="mx-process-title">How a project with me runs</p>
          <ol>
            {PROCESS.map(({ icon: Icon, step, title, text }) => (
              <li key={step}>
                <span className="mx-process-step">{step}</span>
                <Icon size={20} />
                <strong>{title}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <a href="#builder" className="mx-btn mx-btn-primary mx-process-cta">Plan your project <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
