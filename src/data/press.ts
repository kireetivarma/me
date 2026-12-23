import type { ImageMetadata } from 'astro';
import shelf from '../assets/legacy/shelf-zomato-blinkit.png';
import spotify from '../assets/legacy/spotify-card-wide.png';
import toolbox from '../assets/posts/redesigning-oneplus-shelf-from-the-ground-up-to-improve-ux-enable-partner-integrations/06.png';
import scoutResults from '../assets/posts/scaling-oneplus-scout-globally-users/02.avif';
import scoutApp from '../assets/legacy/scout-app.png';
import charging from '../assets/work/ncs/ui-1.jpeg';
import aod from '../assets/legacy/aod-swiggy.png';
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
  slug: string;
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

export const press: PressStory[] = [
  { id: 'android-police', outlet: 'Android Police', slug: 'live-alerts-shelf-food-transit-music', section: 'Live Alerts', color: '#dd1a4f', ink: '#c9143f', inkDark: '#ff7a9b', mention: 'Lead story', image: shelf, imageAlt: 'Zomato and Blinkit on OnePlus Shelf', focus: '50% 12%' },
  { id: 'xda-developers', outlet: 'XDA Developers', slug: 'spotify-on-shelf', section: 'Spotify on Shelf', color: '#ea7100', ink: '#a85100', inkDark: '#ff9a3d', icon: 'siXdadevelopers', mention: 'Kireeti quoted', image: spotify, imageAlt: 'Spotify card on OnePlus Shelf', focus: '4% 50%' },
  { id: 'beebom', outlet: 'Beebom', slug: 'oneplus-shelf', section: 'OnePlus Shelf', color: '#8a3fd1', ink: '#7a33bd', inkDark: '#c79bff', image: toolbox, imageAlt: 'The Toolbox on the redesigned OnePlus Shelf', focus: '50% 42%' },
  { id: 'android-authority', outlet: 'Android Authority', slug: 'oneplus-scout', section: 'OnePlus Scout', color: '#0b4a3a', ink: '#0b4a3a', inkDark: '#7fd3b4', image: scoutResults, imageAlt: 'App results in OnePlus Scout', focus: '50% 28%' },
  { id: '9to5google', outlet: '9to5Google', slug: 'oneplus-scout', section: 'OnePlus Scout', color: '#28641c', ink: '#28641c', inkDark: '#8fce7f', image: scoutResults, imageAlt: 'App results in OnePlus Scout', focus: '50% 40%' },
  { id: 'techradar', outlet: 'TechRadar', slug: 'oneplus-scout', section: 'OnePlus Scout', color: '#e30885', ink: '#c0066f', inkDark: '#ff7ac4', image: scoutApp, imageAlt: 'App shortcuts from OnePlus Scout', focus: '50% 50%' },
  { id: 'gsmarena', outlet: 'GSMArena', slug: 'nearby-charging-stations', section: 'Charging Stations', color: '#d50000', ink: '#c00000', inkDark: '#ff7d78', icon: 'siGsmarenadotcom', image: charging, imageAlt: 'Charging Stations screen on a OnePlus phone', focus: '50% 40%' },
  { id: 'business-standard', outlet: 'Business Standard', slug: 'food-delivery-aod', section: 'Food Delivery on AOD', color: '#ad1117', ink: '#ad1117', inkDark: '#ff8583', image: aod, imageAlt: 'Swiggy order status on the Always-on Display', focus: '22% 50%' },
  { id: 'yourstory', outlet: 'YourStory', slug: 'cabdost', section: 'Cabdost', color: '#d0262d', ink: '#b91d24', inkDark: '#ff8287', image: cabdostWeb, imageAlt: 'The Cabdost web app', focus: '50% 30%', credit: cabdostCredit },
  { id: 'the-better-india', outlet: 'The Better India', slug: 'cabdost', section: 'Cabdost', color: '#094a91', ink: '#094a91', inkDark: '#8abfff', image: cabdostMobile, imageAlt: 'Cabdost onboarding screens', focus: '16% 40%', credit: cabdostCredit },
];
