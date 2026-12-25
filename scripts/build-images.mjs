// Resizes every image referenced in src/data (portfolio.ts and cases/) to WebP and records
// its dimensions in src/data/images.json. Run with `npm run images` after
// adding or replacing an image.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [800, 1600];
const OUT = "public/img";

const caseFiles = (await readdir("src/data/cases")).map((file) => `src/data/cases/${file}`);
const sources = new Set();

for (const file of ["src/data/portfolio.ts", ...caseFiles]) {
  const text = await readFile(file, "utf8");
  const dir = text.match(/const dir = "([^"]+)"/)?.[1] ?? "";
  for (const [, value] of text.replaceAll("${dir}", dir).matchAll(/["`](\/[^"`]+\.(?:png|jpe?g))["`]/g)) {
    sources.add(value);
  }
}

const slugify = (value) =>
  value
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const manifest = {};

async function build(source) {
  const input = path.join("public", source);
  const { width, height } = await sharp(input).metadata();
  const name = slugify(source);
  const widths = [...new Set(WIDTHS.map((target) => Math.min(target, width)))];

  for (const target of widths) {
    await sharp(input).resize({ width: target }).webp({ quality: 82 }).toFile(`${OUT}/${name}-${target}.webp`);
  }

  manifest[source] = { name, width, height, widths };
}

const queue = [...sources];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await build(queue.shift());
  })
);

const sorted = Object.fromEntries([...sources].map((source) => [source, manifest[source]]));
await writeFile("src/data/images.json", `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`Built ${sources.size} images`);
