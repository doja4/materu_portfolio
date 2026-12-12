import { getWorkGallery } from "@/lib/work-gallery";
import picks from "@/data/bashiri-picks.json";

export type Chapter = {
  title: string;
  text: string;
  /** Start of the screenshot's file name in public/work/<slug>/, e.g. "03". */
  shot: string;
};

export type CaseStudy = {
  slug: string;
  name: string;
  category: string;
  /** One line a recruiter can read in three seconds. */
  pitch: string;
  status: string;
  live: boolean;
  demo?: string;
  problem: string;
  /** The story told on /work/<slug>, one screen per chapter. */
  chapters: Chapter[];
  impact: { value: string; label: string }[];
  technologies: string[];
  gallery: string[];
  device: "phone" | "browser";
  /** Stage colour: the whole section takes it when the project is in front. */
  stage: string;
  glow: string;
};

/** Bashiri's record over every pick it stored before kick-off. */
export const aiRecord = {
  total: picks.length,
  right: picks.filter((m) => (m.p === "home" ? m.s[0] > m.s[1] : m.s[1] > m.s[0])).length,
  said: Math.round(picks.reduce((sum, m) => sum + m.c, 0) / picks.length),
};

/** How often the picks landed, grouped by how sure the model was. */
export const aiBands = [[50, 55], [55, 60], [60, 70], [70, 101]].map(([from, to]) => {
  const band = picks.filter((m) => m.c >= from && m.c < to);
  const right = band.filter((m) => (m.p === "home" ? m.s[0] > m.s[1] : m.s[1] > m.s[0])).length;
  return {
    said: Math.round(band.reduce((sum, m) => sum + m.c, 0) / band.length),
    landed: Math.round((right / band.length) * 100),
    matches: band.length,
  };
});

export function getCaseStudies(): CaseStudy[] {
  return [
    {
      slug: "bashiri",
      name: "Bashiri",
      category: "AI football predictions",
      pitch: "Shows the real chance of every result, with the bookmaker's margin taken out.",
      status: "Live",
      live: true,
      demo: "https://bashiri.vercel.app/home",
      problem:
        "Football fans pick outcomes on gut feeling. Match data is scattered, and bookmaker odds hide their own margin, so nobody sees the real chance of a result.",
      chapters: [
        { title: "A pick you can question", text: "Every match gets one clear pick with the chance behind it, and a note saying whether real bookmaker prices agree. If no prices exist for a match, the app leaves them out instead of guessing.", shot: "01" },
        { title: "Prices with the margin removed", text: "Bookmakers build their profit into the odds. Bashiri syncs prices several times a day and strips that margin out, so the percentage you see is closer to the real chance.", shot: "02" },
        { title: "Saved before kick-off", text: "High-confidence picks are stored before the match starts and settled from the final score. The app keeps the misses next to the hits.", shot: "03" },
        { title: "It marks its own homework", text: "Accuracy, wins, losses and streaks, by league and by date range. Anyone can check how the model is really doing.", shot: "04" },
        { title: "A place for fans, not only numbers", text: "Match rooms, fan videos, debates and a tips marketplace, all inside an app that installs from the browser.", shot: "05" },
      ],
      impact: [
        { value: "216", label: "automated backend tests" },
        { value: "6", label: "leagues with market odds" },
        { value: "PWA", label: "installs on any phone" },
      ],
      technologies: ["Next.js", "TypeScript", "Django", "Python", "Celery", "PostgreSQL", "Machine Learning"],
      gallery: getWorkGallery("bashiri"),
      device: "phone",
      stage: "#1f3fae",
      glow: "#f2a52f",
    },
    {
      slug: "mizaniplus",
      name: "Mizania",
      category: "Business management SaaS",
      pitch: "Sales, stock, purchasing and finance in one workspace, with an AI assistant you can ask.",
      status: "Live",
      live: true,
      demo: "https://mizaniaplus.vercel.app",
      problem:
        "When sales, stock and money are tracked in separate places, stock-outs and losses go unnoticed until it is too late.",
      chapters: [
        { title: "The whole business on one page", text: "Revenue, profit, cash, receivables and stock value for any period, with PDF export for the person who still wants paper.", shot: "02" },
        { title: "Stock that speaks up", text: "Current quantities, value, expiry alerts and movement history. Items below their reorder level are counted for you.", shot: "03" },
        { title: "Ask it like you'd ask a colleague", text: "“Which products are running low?” gets an answer from the business's own records, as a table you can act on.", shot: "04" },
        { title: "Problems ranked by urgency", text: "Business insights sort what needs attention from critical to informational, next to smart reorder and forecasts.", shot: "05" },
        { title: "Nothing happens in secret", text: "Sessions, actions and busiest modules are recorded, so an owner can see how the workspace is used.", shot: "06" },
      ],
      impact: [
        { value: "14", label: "connected modules" },
        { value: "AI", label: "assistant on live business data" },
        { value: "Audit", label: "log of every change" },
      ],
      technologies: ["Next.js", "TypeScript", "Node.js", "Prisma", "PostgreSQL"],
      gallery: getWorkGallery("mizaniplus"),
      device: "browser",
      stage: "#0b5a45",
      glow: "#f2c14e",
    },
    {
      slug: "kilicare",
      name: "Kilicare",
      category: "Safari & Kilimanjaro booking site",
      pitch: "A tour company's online front door: find a trip, plan it, and talk to a real person.",
      status: "Live",
      live: true,
      demo: "https://kilicareadventures.com/tours",
      problem:
        "Travellers planning Tanzania compare safaris, climbs and day trips at once. They need to narrow the choice quickly and reach someone who can help.",
      chapters: [
        { title: "Start with a date, not a menu", text: "The first screen asks two things: safari or Kilimanjaro, and when. A traveller can begin planning before scrolling.", shot: "01" },
        { title: "Thirty-one tours, quickly narrowed", text: "Filters for price, activity and duration sit beside the results, and the safari menu splits trips by park and by style.", shot: "02" },
        { title: "Every route up the mountain", text: "Six climbing routes are listed with how many days each takes, which is the first question most climbers ask.", shot: "03" },
      ],
      impact: [
        { value: "31", label: "tours in the catalogue" },
        { value: "6", label: "Kilimanjaro routes covered" },
        { value: "2", label: "ways to chat instantly" },
      ],
      technologies: ["PHP", "JavaScript", "HTML", "CSS"],
      gallery: getWorkGallery("kilicare"),
      device: "browser",
      stage: "#a3480f",
      glow: "#22c55e",
    },
    {
      slug: "heroplus",
      name: "HeroPlus",
      category: "Product page concept",
      pitch: "A fashion product page where choosing a colour changes the whole room.",
      status: "Live",
      live: true,
      demo: "https://heroplus.vercel.app",
      problem:
        "Most product pages treat colour as a small swatch. I wanted the choice to feel like trying the jacket on.",
      chapters: [
        { title: "The product takes the room", text: "One jacket floats in front while the other colourways wait behind it. Pick another and it comes forward, and the page changes colour with it.", shot: "01" },
        { title: "The phone gets its own composition", text: "On a small screen the jacket leads, the price follows and the button spans the width. It is laid out again, not shrunk.", shot: "02" },
      ],
      impact: [
        { value: "5", label: "colourways, 5 moods" },
        { value: "1 tap", label: "re-themes the page" },
        { value: "Mobile", label: "gets its own layout" },
      ],
      technologies: ["Next.js", "React", "CSS motion"],
      gallery: getWorkGallery("heroplus"),
      device: "browser",
      stage: "#26262b",
      glow: "#f97316",
    },
    {
      slug: "agriwise",
      name: "Agriwise AI",
      category: "Farming decision support",
      pitch: "Soil sensors, weather and machine learning working together on one question: what should I plant?",
      status: "In development",
      live: false,
      problem:
        "Deciding what and when to plant without soil or weather data puts seed, water and a whole season at risk.",
      chapters: [
        { title: "Listen to the soil", text: "ESP32 sensors read soil conditions in the field.", shot: "" },
        { title: "Add the sky", text: "Those readings are combined with weather forecasts and what each crop needs.", shot: "" },
        { title: "Give one useful answer", text: "A machine-learning model turns it all into planting advice. This part is still being built.", shot: "" },
      ],
      impact: [
        { value: "ESP32", label: "soil sensing" },
        { value: "ML", label: "planting advice" },
      ],
      technologies: ["Python", "Machine Learning", "ESP32", "IoT", "Next.js"],
      gallery: getWorkGallery("agriwise"),
      device: "browser",
      stage: "#4a6715",
      glow: "#bef264",
    },
  ];
}
