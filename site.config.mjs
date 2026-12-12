// The whole site in one place.
//
// Each entry in `sections` is one part of the site: it gets a menu item, a card
// on the home page and its own pages, all drawn by the same layout. Add an entry
// to add a section, delete it to remove one. Order here is the order everywhere.
//
// Three kinds of section:
//   posts  a list of Markdown files, from another GitHub repo or from this one
//   page   one Markdown file in this repo (a resume, an about page)
//   soon   a placeholder card with a note, no pages yet
//
// Example: a resume is one line here plus content/resume.md
//   { id: "resume", title: "Resume", kind: "page", file: "content/resume.md",
//     blurb: "Where I've worked and what I've led." },

export const site = {
  name: "Neeraj Singh",
  url: "https://toneeraj.com",
  description:
    "Neeraj Singh: architecture and product leadership for marketplace platforms. Build notes, essays and practice.",
  github: "https://github.com/toneeraj",
  // Bump with each visible change to the site, and add a line to CHANGELOG.md.
  version: "2.14",
};

export const sections = [
  {
    id: "build-notes",
    title: "Build notes",
    kind: "posts",
    blurb: "Learning by building: what I tried, how it's put together, what tripped me up.",
    source: { repo: "toneeraj/engineering-notes", dir: "posts", assets: "assets" },
    date: "date",
    homeCount: 3,
  },
  {
    id: "product-architecture",
    title: "Product and architecture",
    kind: "soon",
    blurb:
      "Essays on decisions where business, product and technology meet, and the books that shaped how I think.",
    note: "First essays and a reading list on the way.",
  },
  {
    id: "working-well",
    title: "Working well",
    kind: "posts",
    blurb:
      "How I try to work and live well. Short illustrated guides from my Inner Excellence practice, sketch notes on what I'm learning, and short pieces on communication and working with people. I publish a guide only after I've practiced it.",
    // One file per piece in this repo, each published on Neeraj's yes, never on a schedule.
    // `kind:` is Guide, Sketch or Piece (content/working-well/kinds.md); guides also carry `series: Inner Excellence`.
    // Inner Excellence and Sketch notes were their own sections until v2.13; their old addresses redirect (astro.config.mjs).
    source: { dir: "content/working-well" },
    date: "date",
    facet: { field: "kind", label: "Type", orderFile: "content/working-well/kinds.md" },
    homeCount: 3,
  },
  {
    id: "contact",
    title: "Contact",
    kind: "page",
    file: "content/contact.md",
    blurb: "How to reach me.",
  },
];
