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
  version: "2.12",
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
    id: "inner-excellence",
    title: "Inner Excellence",
    kind: "posts",
    blurb:
      "The human side of me. Short illustrated guides to staying grounded and paying attention, each with the full essay behind it. I publish a guide only after I've practiced it.",
    // One guide per file, published on Neeraj's yes, never on a schedule. A guide's full essay sits in essays/.
    // The daily essays that used to show here stay in toneeraj/inner-excellence-articles; their old
    // addresses redirect (see content/inner-excellence/retired.md).
    source: { dir: "content/inner-excellence" },
    date: "date",
    homeCount: 3,
  },
  {
    id: "working-well",
    title: "Working well",
    kind: "posts",
    blurb: "Short pieces on communication, writing and working with people.",
    // Files live in this repo, one per piece; each is published on Neeraj's yes, never on a schedule.
    source: { dir: "content/working-well" },
    date: "date",
    homeCount: 3,
  },
  {
    id: "sketch-notes",
    title: "Sketch notes",
    kind: "posts",
    blurb: "What I'm learning about work, technology and architecture, one picture at a time.",
    // One picture per post, published on Neeraj's yes. Topic is one of the names in content/sketch-notes/topics.md.
    source: { dir: "content/sketch-notes" },
    date: "date",
    facet: { field: "topic", label: "Topics", orderFile: "content/sketch-notes/topics.md" },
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
