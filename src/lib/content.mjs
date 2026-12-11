// Reads every section's Markdown and turns it into data the pages draw from.
import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import { sections, site } from "../../site.config.mjs";

const root = process.cwd();
const FILE = /^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)\.md$/;

// Front matter in these repos is "key: value" lines plus "- item" lists,
// read the same way their own renderers read it (titles may contain colons).
export function parseFrontMatter(text, name) {
  if (!text.startsWith("---\n")) return { fields: {}, body: text };
  const end = text.indexOf("\n---\n", 3);
  if (end < 0) throw new Error(`${name}: front matter is not closed`);
  const fields = {};
  let key = null;
  for (const line of text.slice(4, end).split("\n")) {
    if (!line.trim()) continue;
    const item = line.match(/^\s*-\s+(.*)$/);
    if (item && key) {
      if (!Array.isArray(fields[key])) fields[key] = [];
      fields[key].push(item[1].trim());
      continue;
    }
    const i = line.indexOf(":");
    if (i < 0) continue;
    key = line.slice(0, i).trim();
    fields[key] = line.slice(i + 1).trim();
  }
  return { fields, body: text.slice(end + 5) };
}

function sourceDir(s) {
  if (s.source?.repo) return path.join(root, "content/.sources", s.source.repo.replace("/", "__"));
  return root;
}

function markdown(s) {
  const m = new Marked({ gfm: true });
  m.use({
    renderer: {
      image({ href, title, text }) {
        const src = /^(https?:)?\//.test(href) ? href : `/media/${s.id}/${href.replace(/^(\.\.\/)?assets\//, "")}`;
        // A title in the Markdown image becomes the caption shown under it, e.g. ![alt](/sketches/x.svg "Sketch made with AI (Claude) from my brief.")
        const cap = title ? `<figcaption>${title.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</figcaption>` : "";
        return `<figure><img src="${src}" alt="${text.replace(/"/g, "&quot;")}" loading="lazy">${cap}</figure>`;
      },
      link({ href, tokens }) {
        const external = /^https?:/.test(href) && !href.startsWith(site.url);
        const ext = external ? ' rel="noopener" target="_blank"' : "";
        return `<a href="${href}"${ext}>${this.parser.parseInline(tokens)}</a>`;
      },
    },
  });
  return m;
}

// A last "---" followed by a short closing paragraph is the post's footer note.
function splitFooter(body) {
  const i = body.lastIndexOf("\n---\n");
  if (i < 0) return [body, ""];
  const tail = body.slice(i + 5).trim();
  if (!tail || /^#/m.test(tail) || tail.split(/\n\s*\n/).length > 2) return [body, ""];
  return [body.slice(0, i), tail];
}

const inline = (m, t) => (t ? m.parseInline(t) : "");

function readPosts(s) {
  const dir = path.join(sourceDir(s), s.source.dir || "posts");
  const m = markdown(s);
  return fs
    .readdirSync(dir)
    .filter((f) => FILE.test(f))
    .map((f) => {
      const [, fileDate, slug] = f.match(FILE);
      const { fields, body } = parseFrontMatter(fs.readFileSync(path.join(dir, f), "utf8"), f);
      if (!fields.title) throw new Error(`${f}: front matter is missing 'title'`);
      const [main, footer] = splitFooter(body);
      // Count words a reader reads: drawings and HTML tags (as in an illustrated guide) do not count.
      const words = body.replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
      // A guide can carry its full essay one click behind it: `essay: <name>` reads essays/<name>.md
      // from the same folder and shows it at /<section>/<slug>/essay/.
      let essay = null;
      if (fields.essay) {
        const ef = path.join(dir, "essays", `${fields.essay}.md`);
        const e = parseFrontMatter(fs.readFileSync(ef, "utf8"), `essays/${fields.essay}.md`);
        if (!e.fields.title) throw new Error(`essays/${fields.essay}.md: front matter is missing 'title'`);
        const ewords = e.body.split(/\s+/).filter(Boolean).length;
        essay = {
          href: `/${s.id}/${slug}/essay/`,
          title: e.fields.title,
          titleHtml: inline(m, e.fields.title),
          standfirst: e.fields.standfirst || "",
          standfirstHtml: inline(m, e.fields.standfirst),
          sources: (e.fields.sources || []).map((x) => inline(m, x)),
          html: m.parse(e.body),
          minutes: Math.max(1, Math.round(ewords / 230)),
        };
      }
      const links = (fields.links || []).map((l) => {
        const [label, url] = l.split("|").map((x) => x.trim());
        return { label, url };
      });
      return {
        section: s.id,
        slug,
        href: `/${s.id}/${slug}/`,
        title: fields.title,
        titleHtml: inline(m, fields.title),
        date: fields[s.date || "date"] || fileDate,
        updated: fields.updated || "",
        standfirst: fields.standfirst || "",
        standfirstHtml: inline(m, fields.standfirst),
        status: fields.status || "",
        facet: s.facet ? fields[s.facet.field] || "" : "",
        series: fields.series || "",
        links,
        sources: (fields.sources || []).map((x) => inline(m, x)),
        html: m.parse(main),
        footerHtml: footer ? m.parse(footer) : "",
        minutes: Math.max(1, Math.round(words / 230)),
        essay,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

function readFacets(s, posts) {
  if (!s.facet) return [];
  let order = [];
  if (s.facet.orderFile) {
    const text = fs.readFileSync(path.join(sourceDir(s), s.facet.orderFile), "utf8");
    for (const block of text.split(/^## /m).slice(1)) {
      const [name, ...rest] = block.split("\n");
      order.push({ name: name.trim(), gloss: rest.join(" ").replace(/\s+/g, " ").trim() });
    }
  }
  for (const p of posts) if (p.facet && !order.some((o) => o.name === p.facet)) order.push({ name: p.facet, gloss: "" });
  return order.map((o) => ({ ...o, short: o.name.split(" — ")[0], count: posts.filter((p) => p.facet === o.name).length }));
}

function readPage(s) {
  const file = path.join(root, s.file);
  const { fields, body } = parseFrontMatter(fs.readFileSync(file, "utf8"), s.file);
  return { fields, html: markdown(s).parse(body) };
}

let cache;
export function loadSite() {
  if (cache) return cache;
  const out = sections.map((s) => {
    const base = { ...s, href: `/${s.id}/` };
    if (s.kind === "posts") {
      const posts = readPosts(s);
      return { ...base, posts, facets: readFacets(s, posts) };
    }
    if (s.kind === "page") return { ...base, page: readPage(s) };
    return base;
  });
  const homeFile = parseFrontMatter(fs.readFileSync(path.join(root, "content/home.md"), "utf8"), "home.md");
  const m = new Marked();
  cache = {
    site,
    sections: out,
    home: { ...homeFile.fields, introHtml: m.parse(homeFile.body), northStarHtml: m.parseInline(homeFile.fields.north_star || "") },
    allPosts: out.flatMap((s) => (s.posts || []).map((p) => ({ ...p, sectionTitle: s.title }))),
  };
  return cache;
}

export const fmtDate = (d) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
