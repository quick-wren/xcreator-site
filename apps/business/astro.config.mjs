import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

//  Business: https://business.xcreator.org
export default defineConfig({
  site: "https://business.xcreator.org",
  integrations: [sitemap()],
});
