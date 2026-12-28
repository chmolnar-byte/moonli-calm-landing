/**
 * Wochenauswertung der Search Console.
 * Aufruf: node scripts/seo/weekly.mjs            (nimmt den neuesten Export aus Downloads)
 *         node scripts/seo/weekly.mjs <Export.zip oder entpackter Ordner>
 * Speichert den Stand in marketing/seo-verlauf/ und vergleicht mit dem vorigen.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

const downloads = join(homedir(), "Downloads");
const newest = readdirSync(downloads)
  .filter((name) => /^moonli\.net-Performance-on-Search-.*\.zip$/.test(name))
  .map((name) => join(downloads, name))
  .sort((a, b) => statSync(a).mtimeMs - statSync(b).mtimeMs)
  .at(-1);
const source = process.argv[2] ?? newest;
let dir = source;
if (source?.endsWith(".zip")) {
  dir = mkdtempSync(join(tmpdir(), "moonli-gsc-"));
  // PowerShell statt tar: Das tar aus Git Bash kann kein ZIP.
  execFileSync("powershell", ["-NoProfile", "-Command", "Expand-Archive -LiteralPath $env:GSC_ZIP -DestinationPath $env:GSC_DIR"], {
    env: { ...process.env, GSC_ZIP: source, GSC_DIR: dir },
  });
}
if (!dir || !existsSync(join(dir, "Seiten.csv"))) {
  console.error("Kein Export gefunden. Search Console > Leistung > Exportieren > CSV herunterladen und neu starten.");
  process.exit(1);
}
const filterFile = join(dir, "Filter.csv");
const period = existsSync(filterFile) ? (readFileSync(filterFile, "utf8").match(/^Datum,(.*)$/m)?.[1].trim() ?? "unbekannt") : "unbekannt";
const number = (value) => Number(String(value).replace("%", ""));
const read = (name) =>
  readFileSync(join(dir, name), "utf8").trim().split(/\r?\n/).slice(1).map((line) => {
    // Die letzten vier Felder sind Zahlen, davor steht der Name (darf Kommas enthalten).
    const cells = line.split(",");
    const [clicks, impressions, ctr, position] = cells.slice(-4).map(number);
    return { key: cells.slice(0, -4).join(",").replace(/^"|"$/g, ""), clicks, impressions, ctr, position };
  });

const pages = read("Seiten.csv");
const queries = existsSync(join(dir, "Suchanfragen.csv")) ? read("Suchanfragen.csv") : [];
const out = "marketing/seo-verlauf";
mkdirSync(out, { recursive: true });
const day = source.match(/\d{4}-\d\d-\d\d/)?.[0] ?? statSync(join(dir, "Seiten.csv")).mtime.toISOString().slice(0, 10);
const previousFile = readdirSync(out).filter((name) => /^\d{4}-\d\d-\d\d\.json$/.test(name) && name < `${day}.json`).sort().at(-1);
const previous = previousFile ? JSON.parse(readFileSync(join(out, previousFile), "utf8")) : null;
writeFileSync(join(out, `${day}.json`), JSON.stringify({ day, period, pages, queries }, null, 1));

const row = (item, old) =>
  `${item.key.replace("https://moonli.net", "")} | ${item.impressions} | ${item.clicks} | ${item.ctr} % | ${item.position}${old ? ` (vorher ${old.position})` : ""}`;
const before = (list, key) => list?.find((item) => item.key === key);
const print = (title, list, old) => {
  console.log(`\n## ${title}\nName | Impressionen | Klicks | CTR | Position`);
  console.log(list.length ? list.map((item) => row(item, before(old, item.key))).join("\n") : "nichts");
};
const byImpressions = (a, b) => b.impressions - a.impressions;

console.log(`Quelle: ${source}\nZeitraum: ${period}`);
if (previous && previous.period !== period) console.log(`Achtung: Der vorige Stand hat einen anderen Zeitraum (${previous.period}). Zahlen nicht direkt vergleichen.`);
if (Date.now() - Date.parse(day) > 7 * 864e5) console.log("Achtung: Der Export ist älter als sieben Tage.");
console.log(`Stand ${day}${previous ? `, Vergleich mit ${previous.day}` : ", erster Stand"}`);
// Ein neuer Titel wirkt nur, wenn die Seite gesehen wird: Position bis 12 und genug Impressionen für eine Aussage.
print("Titel ändern lohnt sich (Position bis 12, ab 100 Impressionen, CTR unter 2 %)",
  pages.filter((p) => p.position <= 12 && p.impressions >= 100 && p.ctr < 2).sort(byImpressions), previous?.pages);
print("Titel bringt noch nichts, erst Inhalt und Links (Position 12 bis 30, ab 50 Impressionen)",
  pages.filter((p) => p.position > 12 && p.position <= 30 && p.impressions >= 50).sort(byImpressions), previous?.pages);
print("Neue Vergleichsseiten", pages.filter((p) => /\/(vergleich|compare)\//.test(p.key)).sort(byImpressions), previous?.pages);
print("Suchanfragen zu anderen Apps",
  queries.filter((q) => /napper|huckleberry|nappi|alternativ|tracker|zwilling/i.test(q.key)).sort(byImpressions), previous?.queries);
