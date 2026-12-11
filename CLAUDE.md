# toneeraj.github.io

Neeraj's personal site, https://toneeraj.com/ (custom domain on GitHub Pages; the Tesla key file must keep working there). Read GOALS.md first.

## How it is built

- Astro with React components, deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `master`, on demand, and every hour (the hourly run deploys only when a content repo has a new commit).
- `site.config.mjs` lists the sections. Menu, home cards, section pages and search all come from it.
- `scripts/sync-content.mjs` clones the content repos named there into `content/.sources/` before each build.
- Run locally: `npm install`, then `npm run dev` and open the address it prints. `npm run build` makes `dist/`.

## Common asks

- **New post in Build notes:** add one Markdown file to that section's repo (see its own CLAUDE.md), push on Neeraj's yes, then run this repo's "Publish site" workflow so the home page shows it now (otherwise it appears within a day).
- **New Inner Excellence guide:** Neeraj reads and practices a guide built from one or two essays, then says yes. Add `content/inner-excellence/YYYY-MM-DD-slug.md` and its full essay `content/inner-excellence/essays/<name>.md` in one commit. See `content/inner-excellence/README.md`. The daily essays in toneeraj/inner-excellence-articles are raw material and are not shown on the site.
- **New Working well post:** Neeraj hands over a piece. It runs through the writer, editor and publisher stages described in his private lab repo (`writing/pipeline/charters.md`, genre `work`): keep his text, edit under the work rules, show him the original and the edited version as they would appear, and on his yes add `content/working-well/YYYY-MM-DD-slug.md` (and its sketch, if any, as `public/sketches/<slug>.svg`, captioned "Sketch made with AI (Claude) from my brief.") in one commit. See `content/working-well/README.md`.
- **New Sketch notes post:** Neeraj hands over a picture and its idea. Write the title, takeaway and source line, check the picture against the checklist in his private lab repo (`writing/sketch/checklist.md`), show him a private preview, and on his yes add `content/sketch-notes/YYYY-MM-DD-slug.md` and `public/sketches/<slug>.webp` in one commit. See `content/sketch-notes/README.md`.
- **New section** (for example a resume page): add one entry to `sections` in `site.config.mjs`. A `page` section needs one Markdown file in `content/`; a `posts` section needs a folder of `YYYY-MM-DD-slug.md` files, in this repo or another.
- **Remove a section:** delete its entry. Nothing else changes.

## Rules

- Public site. No employer names or internal systems, email addresses, tokens, hostnames or account numbers.
- `public/.well-known/appspecific/com.tesla.3p.public-key.pem` is read by the Tesla Fleet API at that exact address. Never move, edit or delete it. The workflow refuses to publish if it changes.
- `public/tesla-fleet-mcp/` is an older standalone page kept at its address; leave it.
- Change the look only in `src/styles/` and `src/layouts/`; change words only in `content/` or the content repos.
- Every push to `master` publishes. Show Neeraj the change and push only on his yes.
