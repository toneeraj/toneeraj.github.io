import fs from "node:fs";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// Old Inner Excellence essay addresses, each sent to the section page or the guide that replaced it.
// The list lives in content/working-well/retired.md; each line is "- old-slug -> /new/address/".
const retired = Object.fromEntries(
  fs.readFileSync(new URL("./content/working-well/retired.md", import.meta.url), "utf8")
    .split("\n")
    .map((l) => l.match(/^- ([a-z0-9-]+) -> (\/\S*)$/))
    .filter(Boolean)
    .map(([, slug, to]) => [`/inner-excellence/${slug}`, to])
);

// Inner Excellence and Sketch notes merged into Working well in v2.13. Their section pages and posts moved.
const moved = {
  "/inner-excellence": "/working-well/?type=Guide",
  "/inner-excellence/do-your-part-then-let-go": "/working-well/do-your-part-then-let-go/",
  "/inner-excellence/do-your-part-then-let-go/essay": "/working-well/do-your-part-then-let-go/essay/",
  "/sketch-notes": "/working-well/?type=Sketch",
  "/sketch-notes/release-ideas-at-the-rate-your-team-can-absorb": "/working-well/release-ideas-at-the-rate-your-team-can-absorb/",
};

export default defineConfig({
  site: "https://toneeraj.com",
  integrations: [react()],
  trailingSlash: "ignore",
  build: { format: "directory", assets: "assets" },
  redirects: { ...retired, ...moved },
});
