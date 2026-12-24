# View mode (story layer)

`home`, `about` and every case study open in **View**: a scroll-driven story. **Read** is the page itself, unchanged. The switch is on every one of those pages, and the choice is remembered in `localStorage` (`kv-mode`).

| File | What it holds |
| --- | --- |
| `stories.js` | All copy, chapters, brand marks and links. Edit text here. |
| `app.js` | The engine: scenes, scrolling, the next arrow, the chat ending, the switch. |
| `app.css` | Styles. They live in a shadow root, so they can't affect the site. |
| `region.js` | The visitor's country, from the device's time zone, for the Impact screen. Rupee conversions are fixed rates, so refresh them now and then. |
| `press.ts` | Press clippings, built from `data/press.ts` and each case study's `coverage`. |
| `points.json` | 200 dots, spread evenly over the reach countries (not by market). |
| `../components/StoryMode.astro` | Mounts the layer on a page. |
| `../pages/story/map.json.ts` | Map data, built from `world-map.json` and `cities.ts`. |
| `/public/story` | Phone and laptop screens, and brand logos. |

## Rules

- A new case study needs an entry in `stories.js` (`S`, `ORDER`, `LG`). The build stops with a clear error if it is missing.
- Figures must match the case study. Keep the asterisk on directional ones.
- To add a brand logo: put the file in `public/story/logo`, then set `i` (file name) and `x` (extension, if not webp) on its entry in `BR`.
- A link with a hash, such as `/#contact`, always opens Read.
- Without JavaScript, or if the layer fails to start, visitors get Read.
- With `prefers-reduced-motion`, scenes switch state instead of moving.
