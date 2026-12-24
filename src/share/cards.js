/**
 * What each page's link preview says and shows. See README.md in this folder.
 *
 * Case studies take their name, colour, headline, result and logos from src/story/stories.js,
 * so a preview always matches the story. Only the screens are chosen here.
 */
import { S, LG } from '../story/stories.js';

/** Screens per case study, front one first. Files are in public/story/img. `h`, `bg` and `res` replace the story's own where it wouldn't make sense, or be seen, by itself. */
const SHOW = {
  'food-delivery-aod': { phones: ['aod-base'], pill: 'pill-3', bg: '#20232b' },
  'live-alerts-shelf-food-transit-music': { phones: ['shelf15-full', 'aod-music'] },
  'oneplus-shelf': { phones: ['shelf-c', 'shelf15-full', 'shelf-old'] },
  'oneplus-scout': { phones: ['scout-b', 'scout-a'] },
  'nearby-charging-stations': { phones: ['ncs', 'ncs-note'] },
  'spotify-on-shelf': { phones: ['shelf-spotify'], float: 'sp-wide' },
  imux: { laptop: 'imux-1', phones: ['imux-m'] },
  labh: { phones: ['labh-1', 'labh-4'] },
  cabdost: { laptop: 'cab-desk', phones: ['cab-5'] },
  'product-f': { phones: ['pf-fn', 'pf-brain'], h: 'The AI-powered Product Operating System.', bg: '#13202f' },
  petfolk: { phones: ['pet-1', 'pet-3'], res: null, note: 'Screens recreated' },
  'pro-studio-space': { big: true, h: 'Casting, crew and auditions in one place.' },
  'itihasa-collective': { laptop: 'itihasa', res: ['2 months', 'to launch, not eight'] },
  'reporting-hub': { laptop: 'rh-2', note: 'Screen recreated' },
  station91: { phones: ['st91'] },
  swasth: { phones: ['sw-2', 'sw-3'], h: 'Field-ready health data collection.' },
  incola: { laptop: 'inc-1', h: 'Pay-later rental deposits, designed for trust.' },
  tymline: { laptop: 'tym-desk', phones: ['tym'] },
};

const plain = (s) => s.replace(/<[^>]+>/g, '');

export function workCard(id) {
  const s = S[id], show = SHOW[id];
  if (!s || !show) throw new Error(`No link preview for "${id}". Add its screens to SHOW in src/share/cards.js.`);
  return { kick: s.name, h: show.h ?? s.home?.h ?? s.ch[0].h, bg: s.bg, res: s.res, logos: LG[id], ...show };
}

export const PAGES = {
  home: {
    kick: 'Product leader', huge: '200M+', h: 'people reached by products I shipped.', bg: '#14161c',
    phones: ['shelf15-full', 'aod-music', 'scout-b'], logos: ['oneplus', 'oppo', 'spotify', 'google', 'snapchat', 'zomato', 'grab'],
  },
  about: { kick: 'About me', h: 'Every OnePlus device shipped with <em>my name</em> on it.', bg: '#c8030f', phones: ['contrib'], name: true, res: ['2021', 'Employee of the Year, OnePlus India'] },
  work: { kick: 'Work', h: '20+ products shipped. The problem, the calls and the results.', bg: '#e9ecf2', wall: true, logos: ['oneplus', 'oppo', 'labh', 'cabdost', 'imux', 'productf'] },
  posts: { kick: 'Writing', h: 'Notes on product, design and partnerships.', bg: '#f7f2e7', stack: true },
};

/** Articles without a case study show their own picture. `fit`: the whole picture, on its own background. */
export const FIT = ['whatsapp-personal-business-chat-pages', 'my-product-journey-in-a-decade', 'keeping-off-from-distractions'];

export const workAlt = (id) => {
  const c = workCard(id);
  return [`${c.kick}: ${plain(c.h)}`, c.res && `${c.res.join(' ')}.`].filter(Boolean).join(' ');
};
export const pageAlt = (id) => `Kireeti Varma. ${[PAGES[id].huge, plain(PAGES[id].h)].filter(Boolean).join(' ')}`;

/** What a shared article says under its title. The page itself keeps its own description. */
export const POST_TEXT = {
  'bite-sized-learning-app-for-startup-founders-station91': 'Designing Station91 from zero: a bite-sized learning app for startup founders, product managers and designers.',
  'cofounding-an-nlidb-saas-product-imux': 'How I co-founded Imux, so managers could question their company database in plain English instead of SQL.',
  'data-collection-pwa-for-a-medical-ngo': 'Swasth runs free health checkups for low-income families in Mumbai. I joined their field drives, then designed a lightweight app to record them.',
  'designing-a-new-saas-model-for-rentals': 'UX and UI for Incola, an Australian startup that lets tenants pay a security deposit in easy instalments.',
  'enabling-secure-script-sharing-for-writers': 'Building an invite-only platform where writers and filmmakers share scripts, find opportunities and work together.',
  'eternal-never-settles-zomato-blinkit-on-oneplus-shelf': 'Zomato and Blinkit widgets on OnePlus Shelf: food and groceries, one swipe from the home screen.',
  'future-tech-series-imagining-a-future-with-technology-ed-01-everyday-things-at-living': 'An assistant that wakes you gently, opens the curtains and plays your morning playlist. Imagining everyday life with future tech.',
  'grok-ai-review-zomato-blinkit-widgets-on-oneplus-shelf': 'I asked Grok how OnePlus users received the Zomato and Blinkit cards on Shelf in OxygenOS 15. Here is its full answer.',
  'grok-ai-review-zomato-swiggy-food-delivery-updates-on-oneplus-aod': 'I asked Grok how OnePlus users received Zomato and Swiggy on the Always-on Display in OxygenOS 13. Here is its full answer.',
  'helping-cab-drivers-to-file-income-tax-returns': 'Many cab drivers don’t know a tax refund is waiting for them. How we designed Cabdost so they could file for it.',
  'helping-people-build-short-blogs-with-tymline': 'Tymline turns media and links on a topic into a timeline you can share. From sketches to product in three months.',
  'how-you-can-enable-cross-device-notifications-using-a-simple-ifttt': 'Carry more than one phone? Get every notification on all of them with one IFTTT recipe. No new app needed.',
  'keeping-off-from-distractions': 'My screen time was above 10 hours a day. The phone settings that brought it down to 3 or 4.',
  'my-product-journey-in-a-decade': 'From an online incubator for student founders to a Senior PM at OnePlus. A decade across product, design and development.',
  'oneplus-nearby-charging-stations-at-airport-gates': 'Low battery before boarding? How we made OnePlus phones point the way to the nearest fast-charging station.',
  'oneplus-partnership-integration-with-zomato-swiggy-for-food-deliveries-on-aod-always-on-display': 'Follow a Zomato or Swiggy order from the Always-on Display, without unlocking your phone. How the OxygenOS 13 feature works.',
  'online-last-seen-green-dots-blue-ticks-a-hypothetical-footprint': '“I know you saw the message.” On what online dots and blue ticks do to the way we reply.',
  'programming-traffic-on-streets': '“We should have taken that route!” What if everyone on the road followed the map?',
  'redesigning-oneplus-shelf-from-the-ground-up-to-improve-ux-enable-partner-integrations': 'Moving Shelf to a swipe-down cost it users. How we researched, redesigned and rebuilt it to win them back.',
  'scaling-oneplus-scout-globally-users': 'Scout finds apps, settings, contacts, files and messages from one place. How we made it faster and took it global.',
  'software-product-partnerships-and-their-large-scale-impact': 'What changes when two companies build one feature. Lessons from OnePlus with Zomato, Swiggy, Spotify and others.',
  'spotify-made-for-you-on-oneplus-shelf-integrating-music-service-on-your-mobile': 'Building a Shelf card with Spotify: start, continue or like a track without opening the app.',
  'whatsapp-personal-business-chat-pages': 'Business messages clutter the WhatsApp chat list. A mockup that gives them a page of their own.',
};

/** Whole sentences only, short enough for a preview. */
export function brief(text, max = 200) {
  let out = '';
  for (const s of text.match(/[^.?!]+[.?!]+(?=\s|$)\s*/g) ?? [text]) {
    if (out && (out + s).trim().length > max) break;
    out += s;
  }
  return out.trim();
}
