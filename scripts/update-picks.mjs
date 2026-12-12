// Refreshes the "Beat my AI" matches from the local Bashiri database.
//   npm run picks        (the bashiri_web container must be running)
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "src/data/bashiri-picks.json";
const before = JSON.parse(readFileSync(FILE, "utf8")).length;

let out;
try {
  out = execFileSync("docker", ["exec", "-i", "-e", "PYTHONIOENCODING=utf8", "bashiri_web", "python", "manage.py", "shell"], {
    input: readFileSync("scripts/export_bashiri_picks.py"), encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["pipe", "pipe", "ignore"],
  });
} catch {
  console.error("Could not reach Bashiri. Start it first (docker compose up -d), then run this again. Nothing was changed.");
  process.exit(1);
}

const line = out.split(/\r?\n/).find((l) => l.startsWith("[{"));
const picks = line ? JSON.parse(line) : [];
if (picks.length < before) {
  console.error(`Bashiri returned ${picks.length} matches, fewer than the ${before} already saved. Nothing was changed.`);
  process.exit(1);
}
writeFileSync(FILE, line + "\n");
const right = picks.filter((m) => (m.p === "home" ? m.s[0] > m.s[1] : m.s[1] > m.s[0])).length;
console.log(`Saved ${picks.length} matches (${picks.length - before} new). The AI got ${right} right (${Math.round((right / picks.length) * 100)}%). Deploy to publish.`);
