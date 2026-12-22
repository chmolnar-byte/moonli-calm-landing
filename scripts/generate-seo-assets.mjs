import { writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const publicDir = path.resolve("public");
const logoPath = path.resolve("src/assets/logo.png");

const { width } = await sharp(logoPath).metadata();
// The gold ring plus its glow; the wide navy margin around it only costs size in small icons.
const side = Math.round(width * 0.7);
const offset = Math.round((width - side) / 2);
const ring = await sharp(logoPath).extract({ left: offset, top: offset, width: side, height: side }).png().toBuffer();

// Browser tabs are 16 px: only moon and capybara, no ring and no lettering.
const markSide = Math.round(width * 0.38);
const mark = await sharp(logoPath)
  .extract({ left: Math.round(width * 0.4975 - markSide / 2), top: Math.round(width * 0.4415 - markSide / 2), width: markSide, height: markSide })
  .png()
  .toBuffer();

const round = async (size, source = ring) =>
  sharp(await sharp(source).resize(size, size).png().toBuffer())
    .composite([{ input: Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`), blend: "dest-in" }])
    .png({ compressionLevel: 9 })
    .toBuffer();

await sharp(ring).resize(192, 192).webp({ quality: 88, effort: 6 }).toFile(path.resolve("src/assets/logo.webp"));
await writeFile(path.join(publicDir, "favicon.png"), await round(96, mark));
await sharp(logoPath).resize(180, 180).png({ compressionLevel: 9 }).toFile(path.join(publicDir, "apple-touch-icon.png"));

// favicon.ico: header, one directory entry per size, then the PNGs themselves.
const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map((size) => round(size, mark)));
const icoHead = Buffer.alloc(6 + 16 * icoSizes.length);
icoHead.writeUInt16LE(1, 2);
icoHead.writeUInt16LE(icoSizes.length, 4);
let icoOffset = icoHead.length;
icoSizes.forEach((size, i) => {
  const at = 6 + 16 * i;
  icoHead.writeUInt8(size, at);
  icoHead.writeUInt8(size, at + 1);
  icoHead.writeUInt16LE(1, at + 4);
  icoHead.writeUInt16LE(32, at + 6);
  icoHead.writeUInt32LE(icoImages[i].length, at + 8);
  icoHead.writeUInt32LE(icoOffset, at + 12);
  icoOffset += icoImages[i].length;
});
await writeFile(path.join(publicDir, "favicon.ico"), Buffer.concat([icoHead, ...icoImages]));

const ogSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#182331"/>
      <stop offset="0.55" stop-color="#20364a"/>
      <stop offset="1" stop-color="#1f7f74"/>
    </linearGradient>
    <radialGradient id="glow" cx="70%" cy="20%" r="70%">
      <stop offset="0" stop-color="#72e0cf" stop-opacity="0.42"/>
      <stop offset="1" stop-color="#72e0cf" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <circle cx="1030" cy="110" r="150" fill="#ffffff" opacity="0.05"/>
  <circle cx="170" cy="520" r="180" fill="#ffffff" opacity="0.04"/>
  <text x="90" y="135" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" fill="#8ff1de" letter-spacing="6">MOONLI</text>
  <text x="90" y="250" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="800" fill="#ffffff">Baby Tracking,</text>
  <text x="90" y="330" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="800" fill="#ffffff">Schlafprognose</text>
  <text x="90" y="410" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="800" fill="#ffffff">&amp; Elternbegleitung</text>
  <text x="92" y="485" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="500" fill="#d7eee9">Für ruhigere Nächte und entspanntere Tage.</text>
</svg>`;

const logoBuffer = await round(360);

await sharp(Buffer.from(ogSvg))
  .composite([{ input: logoBuffer, left: 780, top: 135 }])
  .png({ compressionLevel: 9, palette: true, quality: 92 })
  .toFile(path.join(publicDir, "og-image.png"));

console.log("Generated logo.webp, favicon.png, favicon.ico, apple-touch-icon.png and og-image.png");
