import type { ImageMetadata } from 'astro';
import shelf from '../assets/legacy/shelf-zomato-blinkit.png';
import spotify from '../assets/legacy/spotify-card-wide.png';
import toolbox from '../assets/posts/redesigning-oneplus-shelf-from-the-ground-up-to-improve-ux-enable-partner-integrations/06.png';
import scoutResults from '../assets/posts/scaling-oneplus-scout-globally-users/02.avif';
import scoutApp from '../assets/legacy/scout-app.png';
import charging from '../assets/work/ncs/ui-1.jpeg';
import aod from '../assets/legacy/aod-swiggy.png';
import liveAlerts from '../assets/posts/eternal-never-settles-zomato-blinkit-on-oneplus-shelf/01.webp';
import shelfHero from '../assets/posts/redesigning-oneplus-shelf-from-the-ground-up-to-improve-ux-enable-partner-integrations/hero.png';
import aodZomato from '../assets/legacy/aod-zomato.png';
import contributors from '../assets/work/about/oxygenos-contributors.webp';
import cabdostWeb from '../assets/posts/helping-cab-drivers-to-file-income-tax-returns/hero.png';
import cabdostMobile from '../assets/posts/helping-cab-drivers-to-file-income-tax-returns/02.webp';

/**
 * The press front page. Each story points at one `coverage` entry in a case
 * study, matched by outlet name, so headlines, dates and figures live there.
 *
 * `color` is the outlet's own brand colour. `ink` and `inkDark` are the same
 * hue adjusted so the name stays readable on light and dark newsprint.
 */
export interface PressStory {
  id: string;
  outlet: string;
  /** Case study with the matching coverage entry. Leave out when the story is about Kireeti, and give `entry` and `more` instead. */
  slug?: string;
  entry?: { title: string; url: string; date: Date; author: string; highlight: string; summary: string; pull?: string; pullBy?: string; stat: { value: string; label: string } };
  more?: { url: string; text: string };
  section: string;
  color: string;
  ink: string;
  inkDark: string;
  /** simple-icons export, where the outlet has one. */
  icon?: string;
  mention?: string;
  image: ImageMetadata;
  imageAlt: string;
  /** CSS object-position for the crop. */
  focus?: string;
  credit?: { text: string; linkText: string; url: string };
}

const cabdostCredit = {
  text: 'As product consultant, through my firm Coalition House Private Limited, I designed and built the web app that helped establish CabDost as a tech platform before its merger with Dvara Money.',
  linkText: 'Merger press release',
  url: 'https://dvaramoney.com/wp-content/uploads/2021/01/Dvara-Money-CabDost-Merger-18Jan21.pdf',
};

/** Manu J.'s post. The old forums.oneplus.com address no longer opens; the community site kept its number. */
export const ONEPLUS_POST = 'https://community.oneplus.com/thread/1102368';

export const press: PressStory[] = [
  { id: 'android-police', outlet: 'Android Police', slug: 'live-alerts-shelf-food-transit-music', section: 'Live Alerts', color: '#dd1a4f', ink: '#c9143f', inkDark: '#ff7a9b', mention: 'Lead story', image: shelf, imageAlt: 'Zomato and Blinkit on OnePlus Shelf', focus: '50% 12%' },
  { id: 'xda-developers', outlet: 'XDA Developers', slug: 'spotify-on-shelf', section: 'Spotify on Shelf', color: '#ea7100', ink: '#a85100', inkDark: '#ff9a3d', icon: 'siXdadevelopers', mention: 'Kireeti quoted', image: spotify, imageAlt: 'Spotify card on OnePlus Shelf', focus: '4% 50%' },
  { id: 'google', outlet: 'Google', slug: 'live-alerts-shelf-food-transit-music', section: 'Live Alerts', color: '#1a73e8', ink: '#1558b8', inkDark: '#8ab4ff', icon: 'siGoogle', mention: 'Named by Google', image: liveAlerts, imageAlt: 'Live Alerts at the top of a OnePlus phone', focus: '100% 20%' },
  {
    id: 'oneplus-community', outlet: 'OnePlus Community', section: 'Joining OnePlus', color: '#eb0029', ink: '#c80021', inkDark: '#ff7d85', icon: 'siOneplus', mention: 'Kireeti’s hiring announced',
    image: contributors, imageAlt: 'OxygenOS contributors page, with @kireetivarma on the list', focus: '50% 96%',
    entry: {
      title: 'Thank you! Recognizing OnePlus 5 and 5T Closed Beta Testers', url: ONEPLUS_POST, date: new Date('2019-09-11'), author: 'Manu J., OnePlus',
      highlight: 'Closed Beta Testers', summary: 'OnePlus thanks its closed beta testers, and announces that one of them, Kireeti, now works there.',
      pull: 'has joined us at OnePlus Hyderabad office, as a Product Manager', pullBy: 'Manu J., on Kireeti', stat: { value: '2019', label: 'hired from the OxygenOS beta group' },
    },
    more: { url: '/about/', text: 'Read my story →' },
  },
  { id: 'beebom', outlet: 'Beebom', slug: 'oneplus-shelf', section: 'OnePlus Shelf', color: '#8a3fd1', ink: '#7a33bd', inkDark: '#c79bff', image: toolbox, imageAlt: 'The Toolbox on the redesigned OnePlus Shelf', focus: '50% 42%' },
  { id: 'oneplus', outlet: 'OnePlus', slug: 'oneplus-shelf', section: 'OnePlus Shelf', color: '#eb0029', ink: '#c80021', inkDark: '#ff7d85', icon: 'siOneplus', image: shelfHero, imageAlt: 'The redesigned Shelf on the OnePlus website', focus: '30% 60%' },
  { id: 'android-authority', outlet: 'Android Authority', slug: 'oneplus-scout', section: 'OnePlus Scout', color: '#0b4a3a', ink: '#0b4a3a', inkDark: '#7fd3b4', image: scoutResults, imageAlt: 'App results in OnePlus Scout', focus: '50% 28%' },
  { id: '9to5google', outlet: '9to5Google', slug: 'oneplus-scout', section: 'OnePlus Scout', color: '#28641c', ink: '#28641c', inkDark: '#8fce7f', image: scoutResults, imageAlt: 'App results in OnePlus Scout', focus: '50% 40%' },
  { id: 'techradar', outlet: 'TechRadar', slug: 'oneplus-scout', section: 'OnePlus Scout', color: '#e30885', ink: '#c0066f', inkDark: '#ff7ac4', image: scoutApp, imageAlt: 'App shortcuts from OnePlus Scout', focus: '50% 50%' },
  { id: 'gsmarena', outlet: 'GSMArena', slug: 'nearby-charging-stations', section: 'Charging Stations', color: '#d50000', ink: '#c00000', inkDark: '#ff7d78', icon: 'siGsmarenadotcom', image: charging, imageAlt: 'Charging Stations screen on a OnePlus phone', focus: '50% 40%' },
  { id: 'business-standard', outlet: 'Business Standard', slug: 'food-delivery-aod', section: 'Food Delivery on AOD', color: '#ad1117', ink: '#ad1117', inkDark: '#ff8583', image: aod, imageAlt: 'Swiggy order status on the Always-on Display', focus: '22% 50%' },
  { id: 'oppo', outlet: 'OPPO', slug: 'food-delivery-aod', section: 'Food Delivery on AOD', color: '#046a38', ink: '#046a38', inkDark: '#6fd39b', image: aodZomato, imageAlt: 'Zomato order steps beside the Always-on Display', focus: '10% 60%' },
  { id: 'yourstory', outlet: 'YourStory', slug: 'cabdost', section: 'Cabdost', color: '#d0262d', ink: '#b91d24', inkDark: '#ff8287', image: cabdostWeb, imageAlt: 'The Cabdost web app', focus: '50% 30%', credit: cabdostCredit },
  { id: 'the-better-india', outlet: 'The Better India', slug: 'cabdost', section: 'Cabdost', color: '#094a91', ink: '#094a91', inkDark: '#8abfff', image: cabdostMobile, imageAlt: 'Cabdost onboarding screens', focus: '16% 40%', credit: cabdostCredit },
];
