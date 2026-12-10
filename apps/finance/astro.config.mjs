import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Finance: https://finance.xcreator.org
export default defineConfig({
  site: "https://finance.xcreator.org",
  integrations: [
    sitemap({
      // The site root serves the same content as /en/ and canonicalizes
      // to it, so it must not be submitted for indexing.
      filter: (page) => new URL(page).pathname !== "/",
    }),
  ],
});
