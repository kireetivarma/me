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

## Theme

View follows `html[data-theme]`, the same setting as the page: the system's theme unless the visitor picks one (Theme row in the kv menu, or the toggle on the page). Project colours stay the same in both. Near-black and very pale screens are flipped by `tone()` in `app.js`; map colours are in `INKS`.

## Analytics

Events go to the site's Google Analytics property and follow the same consent choice. In Europe (by time zone) analytics doesn't load at all until the visitor says OK, so `window.gtag` is missing until then. Never send what someone types.

| Event | Parameters | Sent when |
| --- | --- | --- |
| `view_section` | `section`, `position`, `moved_by` | A screen has been in view for about a second, once per visit to the page |
| `view_finish` | `sections_seen`, `seconds` | The chat at the end is reached |
| `view_exit` | `last_section`, `sections_seen`, `seconds` | The visitor leaves the page |
| `view_mode` | `mode` | View or Read is picked |
| `select_work` | `item_id`, `source` | A project is opened from a screen, the menu or the chat |
| `press_story_view`, `press_article_click` | `outlet` | A publisher or article is opened |
| `chat_start`, `chat_finish`, `chat_copy` | `how`, `choice`, `gave_name` | The chat is used |
| `menu_open`, `theme_change` | `theme` | The menu or theme is used |
| `social_click` | `platform`, `account` | Sent by `scripts/analytics.ts` for X, LinkedIn and Product Hunt links |
| `book_call`, `email_click` | `source` | Sent by `scripts/analytics.ts` for every page |

## Rules

- A new case study needs an entry in `stories.js` (`S`, `ORDER`, `LG`). The build stops with a clear error if it is missing.
- Figures must match the case study. Keep the asterisk on directional ones.
- To add a brand logo: put the file in `public/story/logo`, then set `i` (file name) and `x` (extension, if not webp) on its entry in `BR`.
- A link with a hash, such as `/#contact`, always opens Read.
- Without JavaScript, or if the layer fails to start, visitors get Read.
- With `prefers-reduced-motion`, scenes switch state instead of moving.
