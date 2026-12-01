import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Portal: https://www.xcreator.org (and https://xcreator.org)
export default defineConfig({
  site: "https://www.xcreator.org",
  integrations: [sitemap()],
});
