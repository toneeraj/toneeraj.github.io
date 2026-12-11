import fs from "node:fs";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// Old Inner Excellence essay addresses, each sent to the section page or the guide that replaced it.
// The list lives in content/inner-excellence/retired.md; each line is "- old-slug -> /new/address/".
const retired = Object.fromEntries(
  fs.readFileSync(new URL("./content/inner-excellence/retired.md", import.meta.url), "utf8")
    .split("\n")
    .map((l) => l.match(/^- ([a-z0-9-]+) -> (\/\S*)$/))
    .filter(Boolean)
    .map(([, slug, to]) => [`/inner-excellence/${slug}`, to])
);

export default defineConfig({
  site: "https://toneeraj.com",
  integrations: [react()],
  trailingSlash: "ignore",
  build: { format: "directory", assets: "assets" },
  redirects: retired,
});
