import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://nico.kupfer.es",
  trailingSlash: "never",
  // about.html instead of about/index.html, so the addresses have no trailing slash.
  build: { format: "file", inlineStylesheets: "always" },
  // Images written as ![alt](path) in the posts get several sizes too.
  image: { layout: "constrained" },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" }
});
