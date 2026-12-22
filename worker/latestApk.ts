const REPO = "https://github.com/hassanaziz0012/jumprope-app";
export const LATEST_RELEASE_URL = `${REPO}/releases/latest`;

// Cache GitHub's answers for 5 minutes, so a new release shows up quickly without asking GitHub on every click.
// `cf` is a Cloudflare extension to fetch(), which the DOM types don't know about.
const CACHE = { cf: { cacheEverything: true, cacheTtlByStatus: { "200-399": 300, "400-599": 0 } } } as RequestInit;

/** The newest release's APK URL, or null if it can't be worked out. */
export async function latestApkUrl(): Promise<string | null> {
  // Uses github.com rather than api.github.com: the API's anonymous rate limit is per IP, and Workers share IPs.
  const latest = await fetch(LATEST_RELEASE_URL, { ...CACHE, redirect: "manual" });
  const tag = latest.headers.get("location")?.split("/releases/tag/")[1];
  if (!tag) return null;

  const assets = await fetch(`${REPO}/releases/expanded_assets/${tag}`, CACHE);
  if (!assets.ok) return null;
  const path = (await assets.text()).match(/href="([^"]+\/releases\/download\/[^"]+\.apk)"/)?.[1];
  return path ? new URL(path, REPO).href : null;
}
