// Builds each product site's public images from the product's own sources.
//   node scripts/build-product-assets.mjs <icons-dir> [<shots-dir>] [<art-dir>]
// <icons-dir>: store icons named <id>.png. <shots-dir>: App Store screenshots
// named <id>-<n>.webp (from the public App Store listing). <art-dir>: product
// artwork listed in `art` below, taken from the product repos.
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = new URL("..", import.meta.url).pathname;
const ids = ["nox", "anchor", "soulen", "bonfire", "tether", "awaittoken"];
const shots = {
  nox: { "nox-2": "sky", "nox-0": "tonight", "nox-1": "moon", "nox-3": "events" },
  anchor: { "anchor-1": "hold", "anchor-2": "capture", "anchor-3": "place", "anchor-5": "step", "anchor-6": "grounded" },
};
const art = { soulen: { "soulen-obsidian.png": "obsidian" } };
const [icons, shotsDir, artDir] = process.argv.slice(2);

for (const id of ids) {
  const out = path.join(root, "public", id, "assets");
  await mkdir(path.join(out, "shots"), { recursive: true });
  const icon = path.join(icons, `${id}.png`);
  if (existsSync(icon)) {
    for (const size of [32, 180]) {
      await sharp(icon).resize(size, size).png().toFile(path.join(out, `icon-${size}.png`));
    }
    // Share-image source only; opaque, so JPEG keeps it small.
    await sharp(icon).resize(512, 512).flatten({ background: "#000" }).jpeg({ quality: 88 }).toFile(path.join(out, "icon-512.jpg"));
  }
  for (const [from, name] of Object.entries(shots[id] ?? {})) {
    const src = shotsDir && path.join(shotsDir, `${from}.webp`);
    if (src && existsSync(src)) await sharp(src).resize(720).webp({ quality: 86 }).toFile(path.join(out, "shots", `${name}.webp`));
  }
  for (const [from, name] of Object.entries(art[id] ?? {})) {
    const src = artDir && path.join(artDir, from);
    if (src && existsSync(src)) await sharp(src).resize(1200, 1200, { fit: "inside" }).webp({ quality: 82 }).toFile(path.join(out, `${name}.webp`));
  }
}
console.log("done");
