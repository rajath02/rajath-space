# rajath-space

*started 2026-10-24 · status: **About page only, deploying to https://rajath.space** — intro copy still DRAFT*

## What this is

Personal website and portfolio. The site is a maker's self-healing cutting mat with work
taped to it:

- **Dymo labels** for headings
- **prints** of each project, taped down, linking to a page per project
- **index cards** for writing
- **a shelf** of book spines read from `forge/track/books.md`
- **a sticky note** for what's on the bench right now
- rulers on the mat edge and a cursor readout in real centimetres (1 cm = 37.8 CSS px)

Next.js 15 + React 19 + TypeScript, static export to `out/`. One dependency beyond React and
Next: `marked`, for the posts.

## Run

```sh
npm install
npm run dev      # http://localhost:4180
npm run build    # static site in out/
npm start        # serve out/ on 4180
```

## Where things live

| Edit this | To change |
|-----------|-----------|
| `lib/content.ts` | intro, bio, links, the "now" note, every project (text, stack, screenshots) |
| `content/writing/*.md` | posts — frontmatter `title`, `date`, `draft: true` adds a DRAFT stamp |
| `../../track/books.md` | the shelf (Reading + Finished tables; rebuilt on each build) |
| `public/work/` | project screenshots (copied from each project's `evidence/`) |
| `app/globals.css` | the whole look — tokens at the top, dark mode included |

## Status

- [ ] Rewrite the bio in `lib/content.ts` in your own words (marked DRAFT)
- [ ] Replace or delete the placeholder post `content/writing/why-a-cutting-mat.md`
- [ ] Add links (GitHub, email…) to `site.links`
- [ ] Put some books in `track/books.md` so the shelf isn't empty
- [ ] Decide on hosting — `out/` is plain static files

## Hosting

GitHub Pages, custom domain **rajath.space**. `.github/workflows/deploy.yml` builds `out/` on every
push to `main` and publishes it. `public/CNAME` carries the domain into the build.

DNS at the registrar for `rajath.space`:

| Type  | Name | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| AAAA  | @    | 2606:50c0:8000::153 |
| AAAA  | @    | 2606:50c0:8001::153 |
| AAAA  | @    | 2606:50c0:8002::153 |
| AAAA  | @    | 2606:50c0:8003::153 |
| CNAME | www  | rajath02.github.io |

## Parked

Work, writing and shelf are off the site for now. Their pages, the placeholder post and the
project screenshots live in `parked/` (git-ignored, so never published). To bring one back, move
its files back under `app/`, `content/` or `public/`, restore its block in `app/page.tsx`, and add
its id to `SECTIONS` in `components/Chrome.tsx`.
