/**
 * Holt die öffentlichen App-Store-Bewertungen von Napper und Huckleberry und schreibt alle mit 1 oder 2 Sternen,
 * die seit dem angegebenen Datum dazukamen, nach marketing/bewertungen/. Enthält keine Namen.
 * Aufruf: node scripts/reviews/fetch-reviews.mjs 2026-12-28
 */
import { mkdirSync, writeFileSync } from "node:fs";

const since = process.argv[2] ?? new Date(Date.now() - 8 * 864e5).toISOString().slice(0, 10);
const APPS = { napper: 1491340863, huckleberry: 1169136078 };
const COUNTRIES = "us gb ca au ie nz za in de at ch es mx fr be it nl se no dk fi pl br pt sg tr ru".split(" ");

let failed = 0;
async function load(app, id, country) {
  const rows = [];
  for (let page = 1; page <= 10; page++) {
    const url = `https://itunes.apple.com/${country}/rss/customerreviews/page=${page}/id=${id}/sortby=mostrecent/json`;
    let entries;
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) { failed++; break; }
      entries = (await response.json()).feed?.entry;
    } catch { failed++; break; }
    const list = [entries ?? []].flat().filter((entry) => entry["im:rating"]);
    for (const entry of list) {
      rows.push({
        app, country, date: entry.updated.label.slice(0, 10), stars: Number(entry["im:rating"].label),
        version: entry["im:version"]?.label, title: entry.title.label, text: entry.content.label.replace(/\s+/g, " "),
      });
    }
    if (!list.length || list.at(-1).updated.label.slice(0, 10) < since) break;
  }
  return rows;
}

// Höchstens sechs Länder gleichzeitig, damit Apple nicht drosselt.
const jobs = Object.entries(APPS).flatMap(([app, id]) => COUNTRIES.map((country) => [app, id, country]));
const all = [];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let job = jobs.shift(); job; job = jobs.shift()) all.push(...(await load(...job)));
}));
const bad = all.filter((row) => row.stars <= 2 && row.date >= since).sort((a, b) => b.date.localeCompare(a.date));
mkdirSync("marketing/bewertungen", { recursive: true });
const file = `marketing/bewertungen/${new Date().toISOString().slice(0, 10)}.md`;
writeFileSync(file, `# Schlechte Bewertungen seit ${since}\n\n${bad.map((r) =>
  `- ${r.date} ${r.app} ${r.country} ${r.stars}★ v${r.version}: **${r.title}** ${r.text}`).join("\n")}\n`);
console.log(`${bad.length} neue Bewertungen mit 1 oder 2 Sternen seit ${since} → ${file}${failed ? ` (${failed} Abrufe fehlgeschlagen, Liste ist unvollständig)` : ""}`);
