import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Every page is static, so no incremental cache (R2/KV) is needed.
export default defineCloudflareConfig();
