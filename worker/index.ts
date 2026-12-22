// The only server code on the site: /download/apk redirects to the APK of the app's newest GitHub release, so
// publishing a release is enough and nothing here needs editing or redeploying. Every other path is a static file
// (see `run_worker_first` in wrangler.jsonc).

import { LATEST_RELEASE_URL, latestApkUrl } from "./latestApk";

const worker = {
  async fetch(): Promise<Response> {
    // If the lookup fails, send people to the release page, where they can pick the APK themselves.
    const url = await latestApkUrl().catch(() => null);
    return new Response(null, {
      status: 302,
      headers: { Location: url ?? LATEST_RELEASE_URL, "Cache-Control": "no-store" },
    });
  },
};

export default worker;
