import { afterEach, describe, expect, spyOn, test } from "bun:test";
import worker from "../worker";
import { LATEST_RELEASE_URL } from "../worker/latestApk";

const REPO = "https://github.com/hassanaziz0012/jumprope-app";
const redirect = (tag: string) => new Response(null, { status: 302, headers: { location: `${REPO}/releases/tag/${tag}` } });
const assets = (...files: string[]) =>
  new Response(files.map((f) => `<a href="/hassanaziz0012/jumprope-app/releases/download/v9.1.0/${f}">${f}</a>`).join(""));

let spy: ReturnType<typeof spyOn<typeof globalThis, "fetch">>;
const github = (...responses: Response[]) => {
  spy = spyOn(globalThis, "fetch");
  for (const r of responses) spy.mockResolvedValueOnce(r);
};
const location = async () => (await worker.fetch()).headers.get("location");

describe("/download/apk", () => {
  afterEach(() => spy.mockRestore());

  test("redirects to the newest release's APK, whatever it is named", async () => {
    github(redirect("v9.1.0"), assets("app.aab", "any-name.apk"));
    expect(await location()).toBe(`${REPO}/releases/download/v9.1.0/any-name.apk`);
  });

  test("falls back to the release page when the release has no APK", async () => {
    github(redirect("v9.1.0"), assets("app.aab"));
    expect(await location()).toBe(LATEST_RELEASE_URL);
  });

  test("falls back to the release page when GitHub can't be reached", async () => {
    spy = spyOn(globalThis, "fetch").mockRejectedValue(new Error("offline"));
    expect(await location()).toBe(LATEST_RELEASE_URL);
  });
});
