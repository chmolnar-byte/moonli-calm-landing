/**
 * Paints the footer landscape (day and night), two clouds and the moon with the
 * sleeping capybara. Everything is drawn as SVG with paper-like texture filters and
 * saved as WebP, so the browser only has to show images.
 *
 *   node scripts/generate-footer-scene.mjs
 */
import path from "node:path";
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const OUT = path.resolve("src/assets/footer");
await mkdir(OUT, { recursive: true });

const W = 2000;
const H = 1000;

const DAY = {
  sky: [["0", "#8fb4c6"], ["0.3", "#a9c3cc"], ["0.52", "#e3c9bd"], ["0.68", "#f3c9a4"]],
  far: ["#b9939b", "#9d7c8b"],
  mid: ["#9fae8b", "#6f8f7c"],
  field: ["#de8a5e", "#b75f42"],
  front: ["#5f8e78", "#35604f"],
  meadow: ["#c9a658", "#a97f3f"],
  base: "#2f5647",
  cypress: ["#47705a", "#1f3b32"],
  green: ["#86a878", "#48705a"],
  rose: ["#eab0a4", "#bd6f6c"],
  gold: ["#f0c469", "#c18a3b"],
  wallLit: "#fbeedb",
  wallShade: "#cfa792",
  roof: ["#d9683f", "#a8472f"],
  window: "#ffd989",
  door: "#7b4336",
  wool: ["#fff6e8", "#dcc3b0"],
  sheepFace: "#4a3a3c",
  path: "#f0cfa4",
  soft: 1,
  stars: 0,
  glow: 0.35,
};
const NIGHT = {
  sky: [["0", "#161b38"], ["0.3", "#252a58"], ["0.52", "#4b3f72"], ["0.68", "#8b5c78"]],
  far: ["#574873", "#40375f"],
  mid: ["#3f5266", "#2a3a52"],
  field: ["#9c5550", "#63384a"],
  front: ["#2e4d55", "#182f3d"],
  meadow: ["#76604f", "#4c3f4a"],
  base: "#14283a",
  cypress: ["#294650", "#0f1f2e"],
  green: ["#47685f", "#22404a"],
  rose: ["#a06a80", "#65415f"],
  gold: ["#a5804f", "#664e48"],
  wallLit: "#b9a8b4",
  wallShade: "#6e5f80",
  roof: ["#a04f48", "#6b3340"],
  window: "#ffd27a",
  door: "#3a2436",
  wool: ["#c9c3d6", "#8880a3"],
  sheepFace: "#1f1b30",
  path: "#a8817a",
  soft: 0.4,
  stars: 150,
  glow: 0.9,
};

/** Seeded, so the picture is the same after every run. */
const random = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const gradient = (id, [light, shade], x2 = 0.55, y2 = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${shade}"/></linearGradient>`;

/** Ragged edge plus dry-brush light and dark strokes inside the shape. */
const brush = (id, { edge = 10, freq = "0.03", grain = "0.05 0.09", light = 0.5, dark = 0.5, seed = 3 }) => `
  <filter id="${id}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="3" seed="${seed}" result="warp"/>
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="${edge}" xChannelSelector="R" yChannelSelector="G" result="shape"/>
    <feTurbulence type="fractalNoise" baseFrequency="${grain}" numOctaves="4" seed="${seed + 7}" result="noise"/>
    <feColorMatrix in="noise" values="0 0 0 0 1  0 0 0 0 0.93  0 0 0 0 0.8  ${light * 4} 0 0 0 ${-light * 2.1}" result="hi"/>
    <feColorMatrix in="noise" values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.2  0 ${dark * 4} 0 0 ${-dark * 2.1}" result="lo"/>
    <feComposite in="hi" in2="shape" operator="in" result="hiIn"/>
    <feComposite in="lo" in2="shape" operator="in" result="loIn"/>
    <feMerge><feMergeNode in="shape"/><feMergeNode in="loIn"/><feMergeNode in="hiIn"/></feMerge>
  </filter>`;

/** Light strokes look like mould on dark paint, so the night gets fewer of them. */
const filters = (soft) => [
  brush("hill", { edge: 9, freq: "0.02", grain: "0.012 0.14", light: 0.24 * soft, dark: 0.26 }),
  brush("leaf", { edge: 16, freq: "0.045", grain: "0.075 0.06", light: 0.3 * soft, dark: 0.34, seed: 11 }),
  brush("fluff", { edge: 9, freq: "0.07", grain: "0.11", light: 0.3 * soft, dark: 0.2, seed: 5 }),
  brush("wall", { edge: 3, freq: "0.04", grain: "0.03 0.12", light: 0.2 * soft, dark: 0.16, seed: 21 }),
].join("");

const cypress = (x, base, h, w, p) => {
  const t = base - h;
  const d = `M${x} ${t} C${x + w * 0.42} ${t + h * 0.12} ${x + w * 0.56} ${t + h * 0.5} ${x + w * 0.46} ${base} L${x - w * 0.46} ${base} C${x - w * 0.56} ${t + h * 0.5} ${x - w * 0.42} ${t + h * 0.12} ${x} ${t}Z`;
  const lit = `M${x - w * 0.05} ${t + h * 0.04} C${x - w * 0.3} ${t + h * 0.18} ${x - w * 0.5} ${t + h * 0.5} ${x - w * 0.42} ${base} L${x - w * 0.12} ${base} C${x - w * 0.2} ${t + h * 0.55} ${x - w * 0.16} ${t + h * 0.25} ${x - w * 0.05} ${t + h * 0.04}Z`;
  return `<g filter="url(#leaf)"><path d="${d}" fill="${p.cypress[1]}"/><path d="${lit}" fill="${p.cypress[0]}"/></g>`;
};

const bush = (x, base, r, tone, lobes = [[0, 0.62, 1], [-0.72, 0.42, 0.66], [0.72, 0.4, 0.68]]) =>
  `<g filter="url(#leaf)">${lobes
    .map(([dx, dy, s]) => `<circle cx="${x + dx * r}" cy="${base - dy * r}" r="${r * s}" fill="url(#${tone})"/>`)
    .join("")}</g>`;

const sheep = (x, y, s, p, flip = 1) => `
  <g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
    <path d="M-20 14v20M-8 16v20M12 16v20M22 14v20" stroke="${p.sheepFace}" stroke-width="6" stroke-linecap="round"/>
    <g filter="url(#fluff)">
      <g fill="${p.wool[1]}"><circle cx="0" cy="4" r="21"/><circle cx="-22" cy="4" r="17"/><circle cx="22" cy="3" r="17"/></g>
      <g fill="${p.wool[0]}"><circle cx="-4" cy="-7" r="19"/><circle cx="-23" cy="-2" r="14"/><circle cx="17" cy="-4" r="15"/></g>
    </g>
    <ellipse cx="-39" cy="-6" rx="10" ry="13" transform="rotate(24 -39 -6)" fill="${p.sheepFace}"/>
    <ellipse cx="-29" cy="-15" rx="8" ry="4" transform="rotate(28 -29 -15)" fill="${p.sheepFace}"/>
    <circle cx="-33" cy="-17" r="8" fill="${p.wool[0]}"/>
  </g>`;

const house = (p) => `
  <radialGradient id="glow"><stop offset="0" stop-color="${p.window}" stop-opacity="${p.glow}"/><stop offset="1" stop-color="${p.window}" stop-opacity="0"/></radialGradient>
  <g filter="url(#wall)">
    <path d="M1085 712 V612 L1135 548 L1187 612 V712Z" fill="${p.wallLit}"/>
    <path d="M1187 712 V608 H1330 V712Z" fill="${p.wallShade}"/>
    <path d="M1135 540 L1292 540 L1342 616 L1190 616Z" fill="url(#roof)"/>
    <path d="M1135 538 L1076 618 L1087 622 L1138 556Z" fill="${p.roof[1]}"/>
    <path d="M1262 548 V508 H1284 V548Z" fill="${p.wallLit}"/>
    <path d="M1258 510 h30 v-9 h-30Z" fill="${p.roof[1]}"/>
    <path d="M1119 712 V664 q17 -22 34 0 V712Z" fill="${p.door}"/>
  </g>
  <path d="M1216 640h32v36h-32zM1276 640h32v36h-32z" fill="${p.window}"/>
  <path d="M1232 640v36M1216 658h32M1292 640v36M1276 658h32" stroke="${p.wallShade}" stroke-width="3.5"/>
  <circle cx="1136" cy="610" r="10" fill="${p.window}"/>
  <ellipse cx="1262" cy="662" rx="130" ry="92" fill="url(#glow)"/>`;

const scene = (p) => {
  const rnd = random(42);
  const stars = Array.from({ length: p.stars }, () => {
    const y = rnd() ** 1.3 * 540;
    return `<circle cx="${(rnd() * W).toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.9 + rnd() * 1.9).toFixed(1)}" fill="#fff1cf" opacity="${((0.35 + rnd() * 0.6) * (1 - y / 700)).toFixed(2)}"/>`;
  }).join("");
  // Ploughed rows run towards one point on the horizon.
  const rows = Array.from({ length: 17 }, (_, i) => {
    const x = -500 + i * 125;
    return `<path d="M${560 + i * 9} 640 Q${480 + i * 20 + (x - 500) * 0.1} 760 ${x} 1000" stroke="${p.field[1]}" stroke-width="${7 + (i % 3) * 3}" fill="none" opacity="0.55"/>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="16 8 1968 984">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${p.sky.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.base}" stop-opacity="0"/><stop offset="1" stop-color="${p.base}"/></linearGradient>
    ${["far", "mid", "field", "front", "meadow", "green", "rose", "gold", "roof"].map((k) => gradient(k, p[k])).join("")}
    ${filters(p.soft)}
    <clipPath id="fieldClip"><path d="M-20 668 C240 612 560 640 900 702 C1060 730 1120 760 1180 800 L1180 1020 L-20 1020Z"/></clipPath>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  ${stars}
  <path filter="url(#hill)" d="M-20 610 C180 540 330 560 520 600 C720 640 860 540 1080 556 C1330 575 1500 500 1720 540 C1860 565 1960 560 2020 548 L2020 1020 L-20 1020Z" fill="url(#far)"/>
  <path filter="url(#hill)" d="M-20 660 C260 590 520 650 800 640 C1080 628 1300 610 1560 630 C1760 645 1900 600 2020 610 L2020 1020 L-20 1020Z" fill="url(#mid)"/>
  ${bush(716, 652, 20, "green")}${bush(770, 655, 14, "green")}${cypress(812, 656, 74, 24, p)}${cypress(842, 658, 56, 20, p)}
  ${bush(1880, 640, 26, "green")}${bush(1822, 646, 17, "gold")}
  <g filter="url(#hill)"><path d="M-20 668 C240 612 560 640 900 702 C1060 730 1120 760 1180 800 L1180 1020 L-20 1020Z" fill="url(#field)"/><g clip-path="url(#fieldClip)">${rows}</g></g>
  <path filter="url(#hill)" d="M420 1020 C560 880 760 740 1040 712 C1220 696 1340 698 1500 704 C1720 716 1880 690 2020 700 L2020 1020Z" fill="url(#meadow)"/>
  <path filter="url(#wall)" d="M1120 710 H1154 C1162 750 1120 776 1060 800 C970 838 920 870 900 940 L770 940 C800 850 900 810 1000 780 C1080 756 1124 740 1120 710Z" fill="${p.path}"/>
  ${bush(1030, 722, 34, "rose")}
  ${cypress(1420, 722, 330, 98, p)}${cypress(1510, 728, 262, 92, p)}
  ${house(p)}
  ${cypress(1590, 734, 196, 82, p)}
  ${bush(1362, 730, 44, "green")}${bush(1700, 742, 92, "rose", [[0, 0.85, 1], [-0.5, 0.45, 0.66], [0.56, 0.45, 0.7]])}
  ${bush(1560, 756, 46, "gold")}${bush(1812, 752, 52, "green")}
  ${sheep(930, 758, 0.72, p)}${sheep(1262, 772, 0.95, p, -1)}${sheep(1400, 800, 1.12, p)}
  <path filter="url(#hill)" d="M-20 850 C220 776 420 800 640 850 C900 906 1180 900 1440 852 C1680 808 1860 810 2020 842 L2020 1040 L-20 1040Z" fill="url(#front)"/>
  ${bush(150, 838, 66, "green")}${bush(262, 838, 40, "gold")}${bush(54, 850, 46, "rose")}
  ${bush(1890, 846, 62, "green")}${bush(1974, 856, 46, "gold")}
  <rect y="850" width="${W}" height="150" fill="url(#ground)"/>
</svg>`;
};

const cloud = (w, h, lobes, [lit, mid, shade], seed, soft = 1) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="c" cx="0.36" cy="0.26" r="0.78"><stop offset="0" stop-color="${lit}"/><stop offset="0.5" stop-color="${mid}"/><stop offset="1" stop-color="${shade}"/></radialGradient>
    ${brush("puff", { edge: 26, freq: "0.022", grain: "0.03 0.04", light: 0.24 * soft, dark: 0.08, seed })}
  </defs>
  <g filter="url(#puff)">${lobes.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#c)"/>`).join("")}</g>
</svg>`;

const BIG = [[110, 232, 50], [640, 236, 44], [200, 210, 76], [560, 214, 66], [300, 150, 104], [450, 176, 92], [250, 232, 62], [380, 236, 66], [500, 240, 50]];
const SMALL = [[70, 120, 34], [330, 124, 30], [130, 100, 52], [270, 106, 46], [200, 84, 62], [180, 126, 38], [244, 128, 34]];
const CLOUD_DAY = ["#fffaf0", "#f4d9c6", "#a9a5b8"];
const CLOUD_NIGHT = ["#7f75a8", "#57508a", "#332f63"];

/** The logo as part of the landscape: the capybara asleep on the moon. */
const moon = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="520" viewBox="0 0 520 520">
  <defs>
    ${gradient("m", ["#fff3c4", "#f2c46b"], 0.7)}
    ${gradient("fur", ["#d39a66", "#a5693f"], 0.25)}
    ${gradient("head", ["#dca571", "#b0734a"], 0.3)}
    ${brush("soft", { edge: 5, freq: "0.04", grain: "0.04 0.07", light: 0.28, dark: 0.16, seed: 9 })}
    ${brush("hair", { edge: 5, freq: "0.06", grain: "0.05 0.16", light: 0.3, dark: 0.32, seed: 15 })}
  </defs>
  <path filter="url(#soft)" d="M214 40 A214 214 0 1 0 478 318 A176 176 0 0 1 214 40Z" fill="url(#m)"/>
  <g filter="url(#hair)">
    <ellipse cx="428" cy="318" rx="14" ry="18" fill="#8d5636"/>
    <path d="M196 344 C196 268 250 226 326 226 C396 226 436 270 434 322 C433 352 414 366 384 368 L226 372 C206 370 196 360 196 344Z" fill="url(#fur)"/>
    <path d="M330 366 C318 320 346 288 384 292 C420 298 430 330 418 356 C410 368 396 370 384 370Z" fill="#b87c4f"/>
    <path d="M318 380 q2 -18 30 -18 l44 2 q10 14 -8 18Z" fill="#7d4c36"/>
    <path d="M206 384 q-2 -20 28 -22 l34 2 q10 16 -8 20Z" fill="#7d4c36"/>
    <ellipse cx="146" cy="238" rx="15" ry="18" fill="#8d5636"/>
    <path d="M110 318 C106 268 132 226 186 222 C236 218 268 250 266 300 C264 344 226 374 176 374 C132 374 112 352 110 318Z" fill="url(#head)"/>
    <ellipse cx="226" cy="226" rx="20" ry="23" transform="rotate(18 226 226)" fill="#a5693f"/>
    <ellipse cx="228" cy="230" rx="10" ry="13" transform="rotate(18 228 230)" fill="#6d4030"/>
    <path d="M110 322 C106 296 124 284 148 286 C172 288 182 306 176 332 C170 354 152 364 134 360 C118 356 111 342 110 322Z" fill="#8a5a45"/>
  </g>
  <g fill="none" stroke="#4a2a22" stroke-linecap="round" stroke-width="6">
    <path d="M188 286 q14 13 30 2"/><path d="M128 336 q10 10 20 1 q10 8 18 -2" stroke-width="5"/>
  </g>
  <g fill="#4a2a22"><ellipse cx="128" cy="306" rx="5" ry="7"/><ellipse cx="156" cy="308" rx="5" ry="7"/></g>
</svg>`;

const jobs = [
  ["scene-day.webp", scene(DAY), 80],
  ["scene-night.webp", scene(NIGHT), 80],
  ["cloud-big-day.webp", cloud(740, 330, BIG, CLOUD_DAY, 4), 78],
  ["cloud-big-night.webp", cloud(740, 330, BIG, CLOUD_NIGHT, 4, 0.3), 78],
  ["cloud-small-day.webp", cloud(400, 190, SMALL, CLOUD_DAY, 8), 78],
  ["cloud-small-night.webp", cloud(400, 190, SMALL, CLOUD_NIGHT, 8, 0.3), 78],
  ["moon.webp", moon, 86],
];

await Promise.all(
  jobs.map(async ([file, svg, quality]) => {
    const { size } = await sharp(Buffer.from(svg)).webp({ quality, effort: 6 }).toFile(path.join(OUT, file));
    console.log(`${file} ${Math.round(size / 1024)} KB`);
  }),
);
