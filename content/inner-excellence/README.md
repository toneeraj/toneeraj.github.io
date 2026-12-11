# Inner Excellence guides

One file per guide, shown on /inner-excellence/ newest first. A guide goes live only after Neeraj has read it, practiced it and said yes. Never on a schedule.

- Guide file: `YYYY-MM-DD-slug.md` (the date it goes live; the slug becomes its address).
- Front matter: `title`, `date`, `standfirst` (one line), and `essay: <name>` for the full essay behind it.
- Body: the guide as HTML cards (`<section class="g-card">`), each with a sketch, one question to ask and a short why. Sketches are inline SVG using the guide classes in `src/styles/global.css` (`g-pen`, `g-acc`, `g-mut`, `g-warm`, `g-h`, `g-s`), so they follow light and dark mode. End with the line "Made with AI from Neeraj's instructions."
- Full essay: `essays/<name>.md` with `title`, `standfirst` and `sources`. It shows at `/inner-excellence/<slug>/essay/`, linked from the guide. Quotes stay word for word, with their source.
- The daily essays come from the writer and editor into Drive and the toneeraj/inner-excellence-articles repo. They are raw material, not shown here.
- `retired.md` lists old essay addresses and where they redirect.
- Public site: no employer names, internal systems, colleagues' names or personal details.
