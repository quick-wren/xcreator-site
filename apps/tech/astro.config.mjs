import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Tech: https://tech.xcreator.org
export default defineConfig({
  site: "https://tech.xcreator.org",
  integrations: [
    sitemap({
      // The site root serves the same content as /en/ and canonicalizes
      // to it, so it must not be submitted for indexing.
      filter: (page) => !["/", "/about/", "/privacy/", "/contact/"].includes(new URL(page).pathname),
    }),
  ],
});
