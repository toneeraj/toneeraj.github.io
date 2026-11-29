// Fetches every section's source repo and copies its images into public/.
// Runs before every build, so the site always shows what is in GitHub now.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { sections, site } from "../site.config.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const sourcesDir = path.join(root, "content/.sources");
fs.mkdirSync(sourcesDir, { recursive: true });
const built = {}; // the commit each section was built from, written to build-info.json

for (const s of sections) {
  if (!s.source?.repo) continue;
  const dir = path.join(sourcesDir, s.source.repo.replace("/", "__"));
  const url = `https://github.com/${s.source.repo}.git`;
  if (fs.existsSync(path.join(dir, ".git"))) {
    if (!process.env.SYNC_OFFLINE) {
      execFileSync("git", ["-C", dir, "fetch", "--depth", "1", "origin", "HEAD"], { stdio: "inherit" });
      execFileSync("git", ["-C", dir, "reset", "--hard", "FETCH_HEAD"], { stdio: "inherit" });
    }
  } else {
    execFileSync("git", ["clone", "--depth", "1", url, dir], { stdio: "inherit" });
  }
  const posts = path.join(dir, s.source.dir || "posts");
  const n = fs.readdirSync(posts).filter((f) => f.endsWith(".md")).length;
  if (!n) throw new Error(`${s.source.repo}: no posts in ${s.source.dir} — refusing to build an empty section`);
  built[s.source.repo] = execFileSync("git", ["-C", dir, "rev-parse", "HEAD"]).toString().trim();
  console.log(`${s.id}: ${n} posts from ${s.source.repo}`);

  const media = path.join(root, "public/media", s.id);
  fs.rmSync(media, { recursive: true, force: true });
  if (s.source.assets && fs.existsSync(path.join(dir, s.source.assets))) {
    fs.cpSync(path.join(dir, s.source.assets), media, { recursive: true });
  }
}

// Two older code-snippet pages from the first version of this site, kept at their old addresses.
for (const name of ["blog-code-snippets", "functional-samples"]) {
  const md = fs.readFileSync(path.join(root, "content", `${name}.md`), "utf8");
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${name} · ${site.name}</title><style>body{font:16px/1.6 system-ui,sans-serif;max-width:46rem;margin:0 auto;padding:2rem max(16px,env(safe-area-inset-left,0px));color:#18212D;background:#F7F9FB}pre{overflow-x:auto;background:#eef2f6;padding:1rem;border-radius:8px}a{color:#0B7A6C}@media(prefers-color-scheme:dark){body{color:#E6EBF1;background:#0E1319}pre{background:#18202A}a{color:#4CC3B0}}</style></head><body><p><a href="/">${site.name}</a></p>${marked.parse(md)}</body></html>`;
  fs.writeFileSync(path.join(root, "public", `${name}.html`), html);
}

// Which commits this build came from. The scheduled workflow compares it with the live copy
// and skips the deploy when nothing changed, so an hourly check costs almost nothing.
const siteCommit = process.env.GITHUB_SHA || execFileSync("git", ["-C", root, "rev-parse", "HEAD"]).toString().trim();
fs.writeFileSync(path.join(root, "public/build-info.json"), JSON.stringify({ site: siteCommit, sources: built }, null, 2) + "\n");
