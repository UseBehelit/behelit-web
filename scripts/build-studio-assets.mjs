// Builds the studio's public images. Usage:
//   node scripts/build-studio-assets.mjs [/path/to/app-icons]
// Favicons are the golden egg (assets/behelit/mark.svg) on the studio ground.
// The optional directory holds each product's store icon, named <id>.png
// (kindlydie.svg for Kindly Die), taken from the product repos.
import { mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = new URL("..", import.meta.url).pathname;
const out = path.join(root, "public/behelit/assets");
await mkdir(path.join(out, "apps"), { recursive: true });

const svg = await readFile(path.join(root, "assets/behelit/mark.svg"), "utf8");
const [x, y, w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
const d = svg.match(/ d="([^"]+)"/)[1];
for (const [size, scale] of [[32, 0.86], [180, 0.7], [512, 0.66]]) {
  // Square canvas on the studio ground, egg centred at `scale` of the height.
  const side = h / scale;
  const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x - (side - w) / 2} ${y - (side - h) / 2} ${side} ${side}"><rect x="${x - (side - w) / 2}" y="${y - (side - h) / 2}" width="${side}" height="${side}" fill="#0d0d0c"/><path fill="#EEC976" fill-rule="evenodd" d="${d}"/></svg>`;
  await sharp(Buffer.from(icon), { density: 300 }).resize(size, size).png().toFile(path.join(out, `icon-${size}.png`));
}

const source = process.argv[2];
if (source) {
  for (const file of await readdir(source)) {
    const match = /^([a-z]+)\.(png|svg)$/.exec(file);
    if (!match) continue;
    await sharp(path.join(source, file), { density: 384 })
      .resize(256, 256)
      .webp({ quality: 88 })
      .toFile(path.join(out, "apps", `${match[1]}.webp`));
  }
}
console.log("Wrote", out);
