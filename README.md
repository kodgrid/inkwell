# Inkwell — an illustration portfolio template

A warm, paper-and-ink portfolio for an illustrator, drawn rather than rendered. Plain HTML, CSS and JavaScript: no framework, no build step, no dependencies.

**Live demo:** https://inkwell-70u.pages.dev

## What it is

Inkwell is for illustrators whose work is the argument: picture books, editorial, packaging, personal series. Cream paper, a Fraunces serif with real italic, and plates that are framed like prints on a wall with a handwritten caption underneath. The grid is deliberately uneven, so a page of drawings reads like a wall of drawings instead of a card grid.

For: illustrators, printmakers, children's book artists, designers who draw.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Hero with a taped plate, client marquee, four selected pieces on a staggered grid, about strip, commission band |
| `collection.html` | The whole drawer: six plates with a working filter by discipline and a live count |
| `piece.html` | Project page: title block, full plate, facts table, three paragraphs on the making, two spreads, next link |
| `about.html` | Self-portrait plate, biography, selected clients, recognition, commission call |
| `commissions.html` | Three rate tiers, a four-step process, and an enquiry form with inline validation |

## Design system

- **Type:** Fraunces for display and italic captions, Karla for text and labels. Both self-hosted in `assets/fonts` with a `fonts.css` map.
- **Colour:** paper `#f4ece0`, ink `#191512`, rust `#b8492b`, ochre `#d8a13a`, teal `#2c6f6a`. All tokens in `:root` in `assets/css/main.css`.
- **Illustration:** the six plates are hand-authored SVGs in `assets/art`, run through a turbulence displacement filter so the linework has a drawn wobble. They are sample art: replace them with your own scans.
- **Layout:** a 12-column grid with fixed uneven spans and offsets; plates carry a paper mat, a soft shadow and a slight rotation that straightens on hover.
- **Motion:** scroll reveals, plate hover lift, a client marquee, and a pencil that follows the pointer. Everything switches off under `prefers-reduced-motion`, and the cursor never loads on touch devices.

## Customising it

1. **Your art** — drop scans into `assets/art` and point the `<img>` tags at them. Square or 4:5 plates sit best; the CSS crops nothing.
2. **Colour** — change `--rust`, `--ochre`, `--teal` and the paper/ink pair in `:root`.
3. **The grid** — each card has a class (`card--a` … `card--f`) that sets its span and vertical offset. Reorder the classes to rehang the wall.
4. **Filters** — the chips read `data-kind` on each card. Add a kind, add a chip, and the count follows.
5. **Commission form** — validates in the browser and shows a confirmation. Set `data-endpoint` on the `<form>` and post to it to collect enquiries for real.
6. **Fonts** — swap the families in `assets/fonts/fonts.css` and the three type variables.

## Deploying

Any static host. Cloudflare Pages from this folder:

```bash
npx wrangler pages deploy . --project-name your-project
```

## Accessibility and performance

Semantic landmarks, skip link, visible focus, labelled fields with `aria-live` error text, `width`/`height` on every image, lazy loading below the fold, self-hosted fonts with `font-display: swap`, and a reduced-motion path. Tested at 360, 768, 1024 and 1440+.

## Content

June Okafor, the books, the clients and the awards are sample content for the demo, and the plates are sample art. Replace all of it before publishing.

## Licence

One licence per end product. No resale or redistribution of the template itself.

---

Built by [Kodgrid](https://github.com/kodgrid).
