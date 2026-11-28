// Builds the studio's public images. Usage:
//   node scripts/build-studio-assets.mjs [/path/to/app-icons]
// The optional directory holds each product's 1024px store icon, named
// <id>.png (kindlydie.svg for Kindly Die), taken from the product repos.
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = new URL("..", import.meta.url).pathname;
const out = path.join(root, "public/behelit/assets");
await mkdir(path.join(out, "apps"), { recursive: true });

const mark = path.join(root, "assets/behelit/mark.svg");
await sharp(mark, { density: 512 }).resize(32).png().toFile(path.join(out, "icon-32.png"));
await sharp(mark, { density: 512 }).resize(180).png().toFile(path.join(out, "icon-180.png"));
await sharp(mark, { density: 512 }).resize(512).png().toFile(path.join(out, "icon-512.png"));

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
