import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Law: https://law.xcreator.org
export default defineConfig({
  site: "https://law.xcreator.org",
  integrations: [sitemap()],
});
