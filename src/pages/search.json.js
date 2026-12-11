import { loadSite } from "../lib/content.mjs";

// Everything the search box can find, built from the same content as the pages.
export function GET() {
  const { sections, allPosts } = loadSite();
  const pages = sections.map((s) => ({ href: s.href, title: s.title, section: "Section", date: "", haystack: `${s.title} ${s.blurb}`.toLowerCase() }));
  const posts = allPosts.map((p) => ({
    href: p.href, title: p.title, section: p.sectionTitle, date: p.date,
    haystack: `${p.title} ${p.standfirst} ${p.facet} ${p.series} ${p.sectionTitle}`.toLowerCase(),
  }));
  return new Response(JSON.stringify([...pages, ...posts]), { headers: { "Content-Type": "application/json" } });
}
