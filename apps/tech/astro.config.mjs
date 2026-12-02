import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Tech: https://tech.xcreator.org
export default defineConfig({
  site: "https://tech.xcreator.org",
  integrations: [sitemap()],
});
