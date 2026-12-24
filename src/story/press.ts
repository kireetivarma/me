import type { CollectionEntry } from 'astro:content';
import { press } from '../data/press';

/** Screen shown on each clipping, and how it is cropped. Files are in public/story/img. */
const SCREENS: Record<string, [string, string]> = {
  'android-police': ['shelf15', '50% 14%'],
  'xda-developers': ['sp-wide', '50% 40%'],
  google: ['live-top', '50% 0'],
  'oneplus-community': ['name-card', '50% 50%'],
  beebom: ['shelf-c', '50% 12%'],
  gsmarena: ['ncs', '50% 24%'],
  'business-standard': ['aod-music', '50% 36%'],
  oneplus: ['shelf-a', '50% 30%'],
  oppo: ['aod-steps', '0 40%'],
  yourstory: ['cab-desk', '0 0'],
  'android-authority': ['scout-a', '50% 30%'],
  '9to5google': ['scout-b', '50% 27%'],
  techradar: ['scout-a', '50% 45%'],
  'the-better-india': ['cab-2', '50% 0'],
};
const ORDER = Object.keys(SCREENS);

/** Clippings for the story, built from the same coverage entries as the press front page. */
export function storyPress(work: CollectionEntry<'work'>[]) {
  return press
    .filter((p) => SCREENS[p.id])
    .sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id))
    .map((p) => {
      const c = p.entry ?? work.find((w) => w.id === p.slug)?.data.coverage.find((x) => x.outlet === p.outlet);
      if (!c?.date || !c.highlight || !c.summary || !c.stat) throw new Error(`Story press "${p.id}": coverage entry in work/${p.slug}.mdx is incomplete.`);
      const [img, focus] = SCREENS[p.id];
      return {
        id: p.id, o: p.outlet, w: p.slug ?? '', ink: p.ink, t: c.title, h: c.highlight, u: c.url,
        d: c.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }),
        by: c.author ?? '', q: c.pull ?? '', qb: c.pullBy ?? '', s: [c.stat.value, c.stat.label], m: c.summary, img, f: focus,
      };
    });
}
