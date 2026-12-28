/**
 * Prüft die Suchseiten in src/content/vergleich vor jedem Build:
 * Antwort in den ersten 100 Wörtern, Titel- und Textlängen, keine Kopien voneinander, keine Floskeln.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parseMarkdownFile } from "./lib/frontmatter.ts";

const DIR = join(process.cwd(), "src/content/vergleich");
const MAX_WORDS_TO_END_OF_ANSWER = 100;
const MAX_TITLE = 60;
const MAX_DESCRIPTION = 160;
const MIN_BODY_WORDS = 200;
/** Anteil gleicher Fünf-Wort-Folgen, ab dem zwei Seiten als Kopie gelten. */
const MAX_OVERLAP = 0.05;
const PHRASES = [
  "in der heutigen", "es ist wichtig zu", "darüber hinaus", "nicht nur", "gamechanger", "game-changer", "nahtlos",
  "tauche ein", "zusammenfassend", "fazit", "spielt eine entscheidende rolle", "herausforderung", "—", " – ",
];

const words = (text: string) =>
  text.replace(/\]\([^)]*\)/g, " ").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
const shingles = (text: string) => {
  const list = words(text);
  return new Set(list.slice(4).map((_, i) => list.slice(i, i + 5).join(" ")));
};

const issues: string[] = [];
const pages = readdirSync(DIR).filter((name) => name.endsWith(".md")).map((file) => {
  const { data, body } = parseMarkdownFile(readFileSync(join(DIR, file), "utf8"));
  return { slug: file.replace(/\.md$/, ""), data: data as Record<string, any>, body };
});
const slugs = new Set(pages.map((page) => page.slug));

for (const { slug, data, body } of pages) {
  const fail = (message: string) => issues.push(`${slug}: ${message}`);
  const lead = words(`${data.h1} ${data.answer}`).length;
  if (lead > MAX_WORDS_TO_END_OF_ANSWER) fail(`Antwort endet erst nach ${lead} Wörtern (höchstens ${MAX_WORDS_TO_END_OF_ANSWER}).`);
  if (data.seoTitle.length > MAX_TITLE) fail(`seoTitle hat ${data.seoTitle.length} Zeichen (höchstens ${MAX_TITLE}).`);
  if (data.description.length > MAX_DESCRIPTION) fail(`description hat ${data.description.length} Zeichen (höchstens ${MAX_DESCRIPTION}).`);
  if (words(body).length < MIN_BODY_WORDS) fail(`nur ${words(body).length} Wörter im Text (mindestens ${MIN_BODY_WORDS}).`);
  if (!data.eigenerWert || data.eigenerWert.length < 30) fail("eigenerWert fehlt: Was steht nur auf dieser Seite?");
  if (/^#\s/m.test(body)) fail("H1 im Text, die setzt die Vorlage.");
  for (const other of data.related ?? []) if (!slugs.has(other) || other === slug) fail(`related „${other}“ ist ungültig.`);
  const text = `${data.h1} ${data.answer} ${data.ctaNote} ${data.description} ${body}`.toLowerCase();
  for (const phrase of PHRASES) if (text.includes(phrase)) fail(`Floskel „${phrase.trim()}“ streichen.`);
}

for (let i = 0; i < pages.length; i++) {
  for (let j = i + 1; j < pages.length; j++) {
    const [a, b] = [pages[i], pages[j]];
    if (a.data.seoTitle === b.data.seoTitle || a.data.h1 === b.data.h1) issues.push(`${a.slug} und ${b.slug}: gleicher Titel.`);
    const [x, y] = [shingles(`${a.data.answer} ${a.data.ctaNote} ${a.body}`), shingles(`${b.data.answer} ${b.data.ctaNote} ${b.body}`)];
    const shared = [...x].filter((s) => y.has(s)).length / Math.min(x.size, y.size);
    if (shared > MAX_OVERLAP) issues.push(`${a.slug} und ${b.slug}: ${Math.round(shared * 100)} % gleicher Text.`);
  }
}

if (issues.length) {
  console.error(`✗ Vergleichsseiten: ${issues.length} Problem(e)\n${issues.map((issue) => `  - ${issue}`).join("\n")}`);
  process.exit(1);
}
console.log(`✓ ${pages.length} Vergleichsseiten geprüft.`);
