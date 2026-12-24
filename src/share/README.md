# Link previews

The picture and text people see when a page is shared on X, LinkedIn, WhatsApp, Slack and others. Every page gets its own 1200 x 630 JPEG, drawn at build time to `/share/...`.

- `cards.js`: what each card says and shows.
- `render.js`: how it is drawn, in the site's fonts.
- `pages/share/[...card].jpg.ts`: which cards are built.

## Adding a page

- **Case study**: name, colour, headline, result and logos come from `src/story/stories.js`. Add its screens to `SHOW`. The build stops if it's missing.
- **Article**: the card is made from its title, date and picture, or from the case study that lists it in `relatedPosts`. Add a sentence to `POST_TEXT`, or its own description is used.

## Rules

- Keep the bottom left corner free of key facts. X prints the page title over it.
- Keep the asterisk on directional figures. The card adds the footnote.
- Under 300 KB, or WhatsApp may skip it. `npm run verify` checks this.
- Networks keep old previews for days. After a deploy, refresh LinkedIn with its Post Inspector.
