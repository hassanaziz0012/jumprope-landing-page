// Prebuilds every size next/image can ask for into public/_img (gitignored), so images are plain static files.
// app/lib/imageLoader.ts maps <Image src="/images/a.jpg"> at width 640 to /_img/images/a-640.webp.
// Files newer than their source are skipped, so only the first run is slow.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { IMAGE_WIDTHS } from "../app/lib/imageWidths";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const OUT_DIR = path.join(PUBLIC_DIR, "_img");
const SOURCE = /\.(png|jpe?g|webp)$/i;

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) return full === OUT_DIR ? [] : walk(full);
      return SOURCE.test(e.name) ? [full] : [];
    }),
  );
  return files.flat();
}

async function isFresh(out: string, sourceMtime: number) {
  try {
    return (await stat(out)).mtimeMs >= sourceMtime;
  } catch {
    return false;
  }
}

let written = 0;
const started = Date.now();
const sources = await walk(PUBLIC_DIR);
await Promise.all(
  sources.map(async (src) => {
    const rel = path.relative(PUBLIC_DIR, src).replace(SOURCE, "");
    const sourceMtime = (await stat(src)).mtimeMs;
    for (const w of IMAGE_WIDTHS) {
      const out = path.join(OUT_DIR, `${rel}-${w}.webp`);
      if (await isFresh(out, sourceMtime)) continue;
      await mkdir(path.dirname(out), { recursive: true });
      // Never upscale: a width past the original gets the original size, so any listed width exists
      await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
      written++;
    }
  }),
);
console.log(`images: ${sources.length} sources, ${written} files written in ${((Date.now() - started) / 1000).toFixed(1)}s`);
