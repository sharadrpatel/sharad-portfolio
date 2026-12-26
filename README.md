# Sharad Patel — Personal Portfolio

Portfolio for research and engineering work in biomedical engineering, built with React + Vite.
Live at [sharadrpatel.com](https://sharadrpatel.com).

## Development

```bash
npm install
npm run dev
```

## Structure

```
src/
  data/        Content: edit these to update the site (profile, research, projects, publications, experience)
  sections/    Homepage sections (Hero, Research, Projects, Publications, Experience, About, Contact)
  pages/       Home, case study (/work/:slug), blog, post, 404
  components/  Nav, Footer, Intro, figures, and the few shared pieces (Section, Entry, Fold)
  lib/         Minimal History-API router, page metadata, scroll helpers
  styles/      fonts, tokens, base, site (everything on the page), figures, blog, intro, motion
scripts/       Build step that writes per-route HTML and the sitemap
```

## Design

- One red, taken from the College of Medicine doors in the portrait, used at full strength: it fills the
  first screen, the Projects section and the top of every inner page, and sets the section names. The rest
  is ink on paper in Libre Caslon and Hanken Grotesk. No cards, shadows, badges, icons or illustrations.
  Colours, type and widths are defined once in `src/styles/tokens.css`; the opening screen keeps its own
  in `intro.css`.
- A coloured ground is a class (`on-band`, `on-wash`, `on-end`) that renames the page's colours, so what
  sits on it needs no rules of its own.
- Section names run the width of the page. Their size comes from the width of the word in ems (`FIT` in
  `src/components/Section.jsx`; the email address in Contact works the same way in `site.css`). If a name
  or the typeface changes, measure the word again.
- Each section has its own layout: Research is full-width rows that fill with red when pointed at
  (`Entry`), Projects is three picks above a two-column list, Publications has its years down the side,
  and Experience is three columns. `Fold` is a row that opens in place.
- The first screen has a beating heart, drawn in characters like the opening helix (`src/lib/heart.js`, run
  by `src/components/Heart.jsx`). It turns a little toward the cursor, and a click pauses it. It holds
  still under reduced motion.
- The portrait in About is `public/headshot.jpg` (676 × 733). A larger file with the same name would look
  sharper; update its size in `src/sections/About.jsx`.
- The homepage shows no figures. They appear when a project row is opened, and on the case studies. Figures
  are photographs, microscopy, CAD, and plots of our own results only; no drawn or generated illustrations.
- Case studies (`src/pages/CaseStudy.jsx`) open on the red, then keep facts and section names in the
  left third and the text beside them, figures and tables wider than the text.
- Nothing on the page moves by itself. After the opening screen, things move only when a visitor
  opens something, changes page or switches theme, and not at all under `prefers-reduced-motion`.

## Content

- Research entries live in `src/data/work.js`. Each shows on the homepage as its title and one
  sentence (`line`). `caseStudy: true` generates a page at `/work/<slug>`; entries without one open
  in place.
- Projects opens with three picks: edit the `PICKS` list in `src/sections/Projects.jsx` to change
  them. The rest of the design, wet lab and modeling entries, and the smaller projects in
  `src/data/projects.js`, are the rows below.
- Experience is grouped in `src/data/experience.js` (clinical, teaching, leadership and service), in the
  same order as the CV.
- `public/CV.pdf` is the downloadable CV and the factual source for site content.

## How it works

- The opening screen (`Intro.jsx`, drawn by `src/lib/helix.js`) is a DNA double helix in text
  characters, turning while a pulse of light travels along it and leaning a little toward the mouse;
  where the mouse rests on it, the strands melt apart and the twist relaxes. It follows the site's
  theme (ink on paper in light mode, bone on near-black in dark mode), and the melted-open bases read
  as paired letters (A with T, G with C). Scrolling, swiping up, or the arrow keys also open it, and
  on phones that allow it, tilting the phone leans the molecule. The footer's "Replay intro" plays it
  again. The same renderer draws the band on the 404 page and the link-preview image (`public/og.png`); the tab
  icon (`public/favicon.svg`) is a dot-matrix helix in the same style. The helix waits for its mono
  font (preloaded in `index.html`) before fading in. It waits for a click: "Enter" (or a click on the
  molecule, or scrolling or swiping up) sends the molecule's characters streaming across
  the screen, where they become the heart on the first screen, as the ground turns to the page's red
  (`src/lib/morph.js`; timings there and at the top of `Intro.jsx`). If the heart isn't ready yet, the
  screen fades away instead.
  The middle of the molecule is a real reading frame: eleven codons for S H A R A D P A T E L, every
  letter of the name being a one-letter amino acid code, then a stop codon. Where the mouse melts
  it open, the bases show as letters and the translation is set under the gene, codon by codon, read 5′ to
  3′ and ending in "end" under the stop (`GENE` in `helix.js`). The two
  strands behave differently: the first is a smooth tube, the second is "the model", beads on a
  thread (the points it is computed at) that follows the first a beat behind, catching up with a
  little overshoot whenever something moves it. It has a few moods. Pointing at Enter winds it up (the twist tightens and it nearly stops), and opening lets it
  go. Left alone, a base pair now and then goes wrong (labelled, say, "C·A" in the accent colour)
  and a sliding clamp runs along to it, sets it right ("C·G"), and moves on. Left alone for longer,
  it dozes: it slows, the light dims, it stretches now and then, and any movement wakes it. The timings are at the top of `Intro.jsx`. It
  shows on the homepage only, once per session, never under reduced motion; Esc skips it. Add
  `?intro=show` to the address to see it every time, or `?intro=off` to turn it off.
- Page transitions (`src/lib/transition.js`, styles in `motion.css`): opening a case study, the
  project's title grows from its place in the list into the page heading while the rest of the page
  changes over; going back, it shrinks into its row. Titles opt in with `data-morph="<slug>"`.
  Browsers without view transitions, and reduced motion, change pages instantly.
- The 404 page (`src/pages/NotFound.jsx`) draws a band of the helix melted open in the middle, with
  one mismatched base pair in the accent colour (T across from G, where a C belongs).
- Scrolling is the browser's own; `src/lib/scrolling.js` only glides in-page links and holds the page
  still under the intro and the mobile menu. Anything that follows the scroll (only the nav, now)
  runs through `onScrollFrame` in `src/lib/scroll.js`, which does all its reads before any writes.
- Themes: white (default) and black. Dark values live under `:root[data-theme="dark"]` in
  `tokens.css`; `index.html` sets the theme before first paint (saved choice, else system setting),
  and `ThemeToggle.jsx` switches it with a circular view transition.
- Page metadata lives in `src/lib/meta.js`. The app applies it on navigation, and
  `scripts/prerender.mjs` (run by `npm run build`) writes a static HTML file per route with the right
  title, description, canonical URL, and Open Graph tags, plus `sitemap.xml`, so shared links preview
  correctly. `public/og.png` is the preview image. If the primary domain changes, update `SITE_URL`
  there and the URLs in `index.html` and `public/robots.txt`.
- Figure plots in `public/images/` are lossless WebP. New plots can be added as PNG or WebP; set the
  path and pixel size in `src/components/figures.jsx`. Exported plots sit straight on the page,
  and on a light mat in the dark theme and on the red.
- The nav bar holds Research, Projects, Publications, Experience, About and the CV. The phone menu
  adds Contact and Cross Sections.
- The fonts are self-hosted from the `@fontsource` packages; `src/styles/fonts.css` declares just the
  subsets in use.

## Writing a blog post

The blog is called **Cross Sections**. Its name and tagline live in `src/data/blog.js`. The address
stays `/blog`.

Posts are Markdown files in `src/posts/`. The file name becomes the address:
`src/posts/my-first-post.md` is published at `/blog/my-first-post`.

1. Copy `src/posts/_template.md` and rename it (lowercase, dashes instead of spaces).
2. Fill in the header at the top: `title`, `date` (YYYY-MM-DD), `summary`, `tags`.
3. Set `draft: false` when it's ready. Drafts only show up when running `npm run dev`.
4. Put any images in `public/blog-images/` and link them as `/blog-images/name.png`.

You can do all of this on github.com without installing anything: open `src/posts/`,
choose **Add file → Upload files** (or **Create new file**), and commit to `master`.
Vercel rebuilds the site automatically.

Coming from a rich-text document: Google Docs can export Markdown directly
(**File → Download → Markdown (.md)**). Then add the header block at the top.

The blog page says nothing is posted yet until the first published post exists.

## Deployment

Deployed on [Vercel](https://vercel.com). Push to `master` to auto-deploy. `vercel.json` rewrites
unknown paths to `index.html` so any URL works on direct load (the prerendered route files are served
first), and sets long-lived caching for the hashed build assets.
