import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PrivacyPolicy from "../components/PrivacyPolicy";
import { pageMetadata } from "../lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy — Jumprope Tracker",
  description:
    "Jumprope Tracker is offline-first. Read what stays on your device, what your account, Cloud Sync, and the AI Coach share, and how to delete your data.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PageShell>
      <PrivacyPolicy standalone />
    </PageShell>
  );
}
