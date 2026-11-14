// Writes each page's Markdown version next to the static export (out/index.md, out/about.md, ...), so agents can
// fetch /<page>.md as a plain static file. Runs after `next build` (package.json).
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { markdownForPage, markdownPagePaths } from "../app/lib/markdown";

const OUT = path.join(process.cwd(), "out");

for (const page of markdownPagePaths) {
  const file = page === "/" ? "index.md" : `${page.slice(1)}.md`;
  await writeFile(path.join(OUT, file), markdownForPage(page));
}
console.log(`markdown: wrote ${markdownPagePaths.length} pages`);
