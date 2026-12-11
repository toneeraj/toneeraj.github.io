# Working well

Everything Neeraj writes about working and living well, in one section at /working-well/, newest first. Each piece goes live only when he says yes, never on a schedule.

Every file is `YYYY-MM-DD-slug.md` (the date it goes live; the slug becomes its address) with front matter `title`, `date`, `standfirst` (one line), `kind`, and `sources` as a `- ` list when the piece states a fact or a quote. `kind` is one of the three below, listed in `kinds.md`, and drives the filter on the section page.

## Guide
A short illustrated guide from his Inner Excellence practice. He reads it and practices it before it goes live.
- Front matter adds `series: Inner Excellence` and `essay: <name>` for the full essay behind it.
- Body: HTML cards (`<section class="g-card">`), each with a sketch, one question to ask and a short why. Sketches are inline SVG using the guide classes in `src/styles/global.css` (`g-pen`, `g-acc`, `g-mut`, `g-warm`, `g-h`, `g-s`), so they follow light and dark mode. End with "Made with AI from Neeraj's instructions."
- Full essay: `essays/<name>.md` with `title`, `standfirst` and `sources`. It shows at `/working-well/<slug>/essay/`. Quotes stay word for word, with their source.
- The daily essays from the writer and editor stay in Drive and the toneeraj/inner-excellence-articles repo as raw material. `retired.md` lists their old addresses and where they redirect.

## Sketch
One picture and its lesson.
- Body: the picture, a takeaway of two or three sentences, then `---` and a one-line note naming the AI tool that made the sketch.
- Picture: `public/sketches/<slug>.webp` (about 1400 px wide, under about 300 KB, hidden metadata stripped) or `<slug>.svg`. Its alt text carries every word in the picture.

## Piece
Short writing on communication, writing and working with people.
- A sketch is optional: `public/sketches/<slug>.svg`, shown after the first paragraph as `![what it shows](/sketches/<slug>.svg "Sketch made with AI (Claude) from my brief.")`. Keep it under about 150 KB.

Public site: no employer names, internal systems, colleagues' names, internal numbers or personal details.
