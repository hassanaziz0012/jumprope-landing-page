import { describe, expect, test } from "bun:test";
import {
  llmsTxt,
  markdownForPage,
  markdownPagePaths,
} from "../app/lib/markdown";
import { CONTACT_EMAIL, TWITTER_URL, pages } from "../app/lib/site";
import { faqs, features } from "../app/content";
import { downloadLinks } from "../app/constants";

describe("page Markdown", () => {
  test.each(pages.map((p) => p.path))("%p has one H1 and substantial content", (path) => {
    const body = markdownForPage(path);
    expect(body.match(/^# /gm)).toHaveLength(1);
    expect(body.startsWith("# ")).toBe(true);
    expect(body.length).toBeGreaterThan(500);
  });

  test("headings never skip a level", () => {
    for (const { path } of pages) {
      let previous = 0;
      for (const [, hashes] of markdownForPage(path).matchAll(/^(#{1,6}) /gm)) {
        expect(hashes.length).toBeLessThanOrEqual(previous + 1);
        previous = hashes.length;
      }
    }
  });

  test("homepage covers every feature and FAQ", () => {
    const body = markdownForPage("/");
    for (const f of features) expect(body).toContain(f.headline);
    for (const f of faqs) expect(body).toContain(f.question);
  });

  test("links straight to the APK download", () => {
    expect(markdownForPage("/")).toContain(downloadLinks.apk);
  });
});

describe("llms.txt", () => {
  const body = llmsTxt();

  test("follows the llmstxt.org structure", () => {
    const lines = body.split("\n");
    expect(lines[0]).toBe("# Jumprope Tracker");
    expect(body.match(/^# /gm)).toHaveLength(1);
    expect(lines.find((l) => l.trim() !== "" && !l.startsWith("#"))).toMatch(/^> /);
    expect(body).toContain("\n## Optional\n");
  });

  test("has when-to-use guidance", () => {
    expect(body).toContain("## When to use");
    expect(body).toContain("not a good fit");
  });

  test("links to the Markdown version of every page", () => {
    expect(body).toContain("https://jumprope.hassandev.me/index.md");
    for (const { path } of pages.filter((p) => p.path !== "/")) {
      expect(body).toContain(`https://jumprope.hassandev.me${path}.md`);
    }
  });
});

describe("contact page", () => {
  test("lists email and Twitter/X instead of a form", () => {
    const body = markdownForPage("/contact");
    expect(body).toContain(CONTACT_EMAIL);
    expect(body).toContain(TWITTER_URL);
    expect(body).not.toContain("contact form");
  });
});

describe("markdownPagePaths", () => {
  test("covers every page, so each gets a static .md file", () => {
    expect([...markdownPagePaths].sort()).toEqual(pages.map((p) => p.path).sort());
  });
});
