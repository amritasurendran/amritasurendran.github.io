# Amrita Surendran: portfolio site

You are building Amrita's design portfolio as a static website, hosted free on GitHub Pages at **https://amritasurendran.github.io**. She is a research-led product and service designer (MSc HCI, UCD) and needs it live within a day or two for a job application. Ship a clean first version fast, then polish.

Amrita is a designer, not a developer. Explain each step in plain words before you do it, ask before anything she has to do herself (accounts, sign-ins), and never commit secrets.

## What's in this folder

- `content/home.md`: home page copy and structure
- `content/coombe.md`: Coombe case study (lead project)
- `content/design-brew.md`: Design Brew case study
- `content/prevalent-ai.md`: Prevalent AI case study, with image URLs
- `assets/cv/Amrita-Surendran-CV.pdf`: her CV, for the "View CV" and "CV" links (they open the PDF in a new tab)

**Use the words in `content/` exactly as written.** Don't rewrite, shorten, add claims, invent numbers or make up quotes. If something is missing, leave it out and list it in `TODO.md`.

## Tech

- Plain HTML, CSS and a little vanilla JavaScript. No framework, no build step, no npm. It must work by opening the files and by being served by GitHub Pages.
- Pages: `index.html`, `work/coombe/index.html`, `work/design-brew/index.html`, `work/prevalent-ai/index.html`, `work/ui-project/index.html` (switched off, see home.md), and a `404.html`.
- One shared stylesheet (`assets/css/site.css`) and one small script (`assets/js/site.js`). Use relative paths, or root-relative paths that work on `amritasurendran.github.io`.
- Images in `assets/img/`. Download the Base44 images listed in `content/` with `curl`, save them locally, and compress large ones. Don't hotlink.
- Each page gets a proper `<title>`, meta description, Open Graph tags (title, description, image) and `lang="en"`. Title format: `Page name · Amrita Surendran, research-led product and service designer`.
- Add a `README.md` explaining how to edit text, add an image, switch on the hidden UI project card, and publish a change.

## Design decisions (made by Amrita; follow them)

**Look:** keep the current design of her Base44 site: dark aubergine hero, warm cream body, saffron accent, rounded cards, generous spacing.

**Colours**
| Token | Hex | Use |
| --- | --- | --- |
| `--ink` | `#150713` | dark backgrounds, body text on light |
| `--paper` | `#FBF9F5` | text on dark |
| `--cream` | `#F9F7F3` | page background |
| `--cream-2` | `#F1ECE3` | case study sidebar, subtle panels |
| `--saffron` | `#F2B632` | the one accent: primary button, small eyebrow labels on dark, active states, the logo dot |
| `--muted` | `#4A3A46` | secondary text on cream |
| `--line` | `#E6DFD3` | borders |

Every text colour must pass WCAG AA (4.5:1, or 3:1 for text 24 px and up). The old site's small grey labels were 4.3:1, so don't use translucent ink below about 70% on cream; prefer `--muted`. Don't put saffron text on cream (it fails). Saffron on `--ink` is fine.

**Type:** two families only, from Google Fonts.
- Source Serif 4 for the name, headings and the logo (italic only for the logo). DM Sans for everything else.
- Weight 600 for Source Serif 4 headings. DM Sans body: 18 px on case study pages, 16–17 px elsewhere, line height about 1.6.
- Don't use Instrument Serif, which the old site used for the hero name.

**Hero:** make the name smaller than the old site (it was about 147 px; aim for about 88–96 px on desktop, fluid with `clamp()`). Make the role line "Research-led product and service designer" bigger (about 28–32 px) so it reads as the main message. The only button under the intro is "View CV" (primary, saffron), which opens the PDF in a new tab.

**Logo:** a cursive lowercase "a" with a dot. Set it in **Source Serif 4 Italic 600**: an `a` in `--paper` on dark (`--ink` on light) followed by a period in `--saffron`. Use it in the header (with "Amrita Surendran" beside it on desktop), the footer and the favicon. For the favicon, make an SVG with the glyph converted to an outline path (fonts don't load inside favicons), on a rounded `--ink` square, plus a 180 px PNG apple-touch-icon.

**Header:** the logo on the left. On the right: Selected work, About, LinkedIn (opens her profile in a new tab), CV (opens the PDF). On phones, collapse into a simple menu button that opens a list, works with the keyboard and has `aria-expanded`.

**Motion:** keep it light so pages load fast. No scroll fade-ins and no content that starts invisible. Small hover transitions are fine. Respect `prefers-reduced-motion`.

**Home page order:** hero, About me, Selected work (Coombe, then Design Brew, then Prevalent AI), footer. No company logo strip.

## Case study template (keep the old site's structure; recruiters liked it)

- **Header (case study pages only):** runs full width, not in the centred container. Its left padding matches the sidebar's, so the "a." logo (with "Amrita Surendran" beside it on desktop) lines up with the sidebar text; the menu links sit flush right with the same right padding as the main content. The sidebar starts with a "← All work" link to the home page's Selected work section. The home page header stays as it is.
- **Sidebar (desktop, sticky):** project name with a saffron full stop (e.g. "Coombe."), then Role, Timeline, Company/Team/Recognition as given in the content file, then a "Contents" list of the numbered sections that highlights the section in view, and a reading progress bar. On phones it becomes a horizontally scrolling row of section chips under a slim header.
- **Hero band (dark):** eyebrow in saffron caps, title in Source Serif 4, subtitle, hero image on the right when there is one.
- **Summary block:** one-line summary, then three columns: What I did, Impact, Constraints (Coombe puts these in its "Header" section).
- **Numbered sections:** small label like `01 · CONTEXT`, a Source Serif 4 heading, then body. Tables as clean, readable tables that scroll sideways on phones. Pull quotes in Source Serif 4.
- **End:** a dark "Next case study" card linking to the next project (Coombe → Design Brew → Prevalent AI → Coombe). While Design Brew is hidden, Coombe links to Prevalent AI. There are no "Get in touch" buttons anywhere on the site: people make contact through the email and LinkedIn links in the footer.
- In `content/coombe.md` the "Header" section holds the eyebrow, title, subtitle, sidebar and summary block. Its outcome table becomes stat cards (big number, label, note).

## Placeholders: never show them on the live site

The content files contain notes for Amrita. None of these may appear on the published pages:
- Lines in *italics* starting "Upload here": these mark where an image goes. Leave that image out (no grey box, no "image slot" text, no alt text) until a file exists. Write a matching `<!-- IMAGE: ... -->` comment in the HTML at that spot so she can find it.
- Any text in **[square brackets]**: leave that sentence or bullet out, unless dropping it would leave a heading or table with nothing under it, in which case leave out the whole item.
- The Coombe "Timeline" line has only placeholders, so leave it out of the sidebar for now.
- Notes in round brackets addressed to you (like "(This About text is a first draft…)") are instructions, not page text.

Put every placeholder you left out into `TODO.md`, grouped by page, with the exact wording from the content file, so Amrita can fill them in tomorrow.

## Accessibility and quality bar

- Semantic HTML: one `h1` per page, headings in order, `<nav>`, `<main>`, `<footer>`, real `<a>` and `<button>` elements, a "Skip to content" link, visible focus styles.
- Every meaningful image has alt text (given in the content files); decorative icons get `alt=""`.
- Works from 360 px phones to wide desktops. Nothing scrolls sideways except tables inside their own scroll box.
- Before-and-after slider (Prevalent AI): built on a native `<input type="range">` so it works with a keyboard and screen reader.
- Check every link, including the CV PDF and the mailto links.
- Lighthouse on the home page should be 90+ for Performance, Accessibility, Best Practices and SEO. Run it if you can and fix what it flags.

## Publishing to GitHub Pages

The GitHub username is **amritasurendran**. If Amrita doesn't have the account yet, ask her to create it at github.com with exactly that username; she does the sign-up herself.

1. Install the GitHub CLI (`gh`) if it's missing, and ask Amrita to run `gh auth login` herself (it opens her browser).
2. `git init`, commit everything, and create a **public** repository named exactly `amritasurendran.github.io` under her account (`gh repo create amritasurendran.github.io --public --source=. --push`).
3. Make sure Pages is set to deploy from the `main` branch, root folder (`gh api` or the repository's Settings › Pages).
4. Wait for the deploy, then open https://amritasurendran.github.io and check the home page, all three case studies, the CV link and a phone-width view.
5. Show Amrita how to publish future edits: change a file, then ask you to commit and push.

Never commit anything private (passwords, tokens, `.env` files). Add a `.gitignore` for `.DS_Store` and similar.

## Order of work

1. Shared CSS, header, footer and the home page. Show Amrita locally (`python3 -m http.server` and open the link).
2. The Prevalent AI case study (finished content, so it proves out the template).
3. Coombe, then Design Brew.
4. Favicon, meta tags, 404 page, README, TODO.md.
5. Accessibility and link check, then publish.
