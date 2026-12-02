import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Finance: https://finance.xcreator.org
export default defineConfig({
  site: "https://finance.xcreator.org",
  integrations: [sitemap()],
});
