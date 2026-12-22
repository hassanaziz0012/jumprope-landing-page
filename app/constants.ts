export const SITE_URL = "https://jumprope.hassandev.me";

export const GITHUB_REPO_URL = "https://github.com/hassanaziz0012/jumprope-app";

export const downloadLinks: Record<string, string> = {
  google: "https://play.google.com/store/apps/details?id=com.hassan0012.jumpropeapp",
  // Redirects to the newest release's APK (worker/index.ts), so there is no version to update here.
  apk: `${SITE_URL}/download/apk`,
  ipa: "",
};
