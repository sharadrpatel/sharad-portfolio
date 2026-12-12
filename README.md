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
  data/        Content — edit these to update the site (profile, research, projects, publications, experience)
  sections/    Homepage sections (Hero, Now, Research, Projects, Publications, Experience, About, Contact)
  pages/       Home, case-study page (/work/:slug), 404
  components/  Nav, Footer, figures, intro, small UI primitives (section heads, filters, buttons)
  lib/         Minimal History-API router, page metadata, scroll helpers
  styles/      Design tokens and styles (fonts → tokens → base → components → sections → figures → case → motion → theme)
scripts/       Build step that writes per-route HTML and the sitemap
```

- Research entries live in `src/data/work.js`. `tier: "featured"` gives a full plate with a figure;
  `caseStudy: true` generates a page at `/work/<slug>`.
- Design, wet lab, and modeling entries (also in `work.js`) and the smaller projects in
  `src/data/projects.js` all feed the one filterable Projects index. Entries with a case study link to
  it; the rest expand in place.
- "Now" on the homepage lists `CURRENTLY` from `src/data/profile.js`.
- Every project row in the Projects index opens a short brief in place (question, what was built, the
  approach, my part, headline results, tools); entries with a case study link on to it from there. The
  brief is generated from the same fields the case-study page uses, so there is nothing extra to write.
- Colors, type, and spacing are defined once in `src/styles/tokens.css`: bone paper, near-black ink, one
  cobalt accent. The paper carries a faint grain (`--paper-grain`, SVG noise in a data URI, one tuning
  per theme). Schibsted Grotesk for structure (headings, labels, interface), Source Serif 4 for
  reading, DM Mono only for data (dates, catalog codes, tool names, figure readouts). The fonts are
  self-hosted from the `@fontsource` packages; `src/styles/fonts.css` declares just the subsets in use.
- Motion has two layers, both off under `prefers-reduced-motion`:
  - Scrubbed scenes follow the scroll both ways. `src/lib/scroll.js` gives a registered element a
    `--p` custom property (0 → 1) from one shared rAF loop, and `src/styles/scenes.css` is written
    against it: the hero name parting, the Now band opening, section titles gliding in, figures
    drawing themselves, timeline rails filling, the About passage inking in word by word
    (`ScrollWords.jsx`), and the portrait warming to color.
  - Entrances play once when something first comes into view (`Reveal.jsx`, `SectionHead`).
  The opening screen (`Intro.jsx`, drawn by `src/lib/helix.js`) is a DNA double helix in text
  characters, turning while a pulse of light travels along it and leaning a little toward the mouse;
  where the mouse rests on it, the strands melt apart and the twist relaxes. It follows the site's
  theme (ink on paper in light mode, bone on near-black in dark mode), and the melted-open bases read
  as paired letters (A with T, G with C). Scrolling, swiping up, or the arrow keys also open it, and
  on phones that allow it, tilting the phone leans the molecule. The footer's "Replay intro" plays it
  again. The same renderer draws the thin helix dividers between homepage sections
  (`HelixRule.jsx`), which turn as you scroll and melt open under the mouse to show their bases, and the link-preview image (`public/og.png`); the tab
  icon (`public/favicon.svg`) is a dot-matrix helix in the same style. The helix waits for its mono
  font (preloaded in `index.html`) before fading in. It waits for a click: "Enter" (or a click on the
  molecule, or scrolling or swiping up) slides the whole screen up and off like a cover, the
  molecule still turning on it, and the page is there underneath, rising the last few px into
  place (timings in `SLIDE_MS`, `SLIDE_EASE` and `LIFT` at the top of `Intro.jsx`).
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
  `?intro=show` to the address to see it every time, or `?intro=off` to turn it off. The tools marquee
  (`Ticker.jsx`) speeds up and turns around with the scroll.
- Selected work (`src/sections/Featured.jsx`) is three numbered rows at the top of Projects, each
  with its figure, a one-line pitch and a headline result. It scrolls normally. Edit the `PICKS`
  list there to change which projects appear, the pitch, the stat, or which figure leads.
- Page transitions (`src/lib/transition.js`, styles at the end of `motion.css`): opening a case
  study from a project row, a Selected work row, a research plate or "Next case study", the
  project's title grows into the page heading and its catalog code moves into the breadcrumb, while
  the rest of the page dips to paper and the new one rises in; going back, the heading shrinks into
  its row. Browser back and forward do the same. Titles opt in with `data-morph="<slug>"` and codes
  with `data-morph-code="<slug>"`. Browsers without view transitions, and reduced motion, change
  pages instantly.
- The 404 page (`src/pages/NotFound.jsx`) draws a band of the helix melted open in the middle, with
  one mismatched base pair in the accent colour (T across from G, where a C belongs).
- Scrolling is the browser's own; `src/lib/scrolling.js` only glides in-page links and holds the page
  still under the intro and the mobile menu. Everything that follows the scroll (scenes, the nav, the
  helix dividers) runs in one loop in `src/lib/scroll.js` (`useScrub`, `onScrollFrame`) that does all
  its reads before any writes. Add new scroll effects there rather than with a scroll listener.
- Numbers are rendered as their real values. `CountUp.jsx` only plays on a figure arriving from below
  the fold, and never leaves a placeholder on the page.
- Themes: white (default) and black. Dark values live under `:root[data-theme="dark"]` in
  `tokens.css`; `index.html` sets the theme before first paint (saved choice, else system setting),
  and `ThemeToggle.jsx` switches it with a circular view transition.
- Page metadata lives in `src/lib/meta.js`. The app applies it on navigation, and
  `scripts/prerender.mjs` (run by `npm run build`) writes a static HTML file per route with the right
  title, description, canonical URL, and Open Graph tags, plus `sitemap.xml`, so shared links preview
  correctly. `public/og.png` is the preview image. If the primary domain changes, update `SITE_URL`
  there and the URLs in `index.html` and `public/robots.txt`.
- Figure plots in `public/images/` are lossless WebP. New plots can be added as PNG or WebP; set the
  path and pixel size in `src/components/figures.jsx`. Exported plots and drawings sit on one light
  mat in both themes at a capped height; photos (`photo: true`) run edge to edge. Every case-study
  figure is captioned "Fig. N — …".
- The nav bar holds five links (Research, Projects, Publications, About, Contact). The phone menu
  lists every section; Experience and Cross Sections are also linked from the footer. Homepage
  section heads are numbered (§ 01 … § 06) in the same mono style as the catalog codes.
- `public/CV.pdf` is the downloadable CV and the factual source for site content.

## Writing a blog post

The blog is called **Cross Sections**. Its name, volume, and tagline live in `src/data/blog.js`, and
its mark is `src/components/CrossSectionsMark.jsx`. Posts are numbered as issues (No. 01, No. 02, …) in
the order they were published. The address stays `/blog`.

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

The blog page shows "No. 01 · In preparation" until the first published post exists.

## Deployment

Deployed on [Vercel](https://vercel.com). Push to `master` to auto-deploy. `vercel.json` rewrites
unknown paths to `index.html` so any URL works on direct load (the prerendered route files are served
first), and sets long-lived caching for the hashed build assets.
