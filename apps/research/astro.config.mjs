import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Research: https://research.xcreator.org
export default defineConfig({
  site: "https://research.xcreator.org",
  integrations: [sitemap()],
});
