// OpenNext adapter config for Cloudflare Workers.
// The pages are prerendered at build time, so they are served from the
// static assets. Switch to an R2 cache (https://opennext.js.org/cloudflare/caching)
// if pages ever start revalidating.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
