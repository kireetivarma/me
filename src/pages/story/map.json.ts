import world from '../../data/world-map.json';
import { cities } from '../../data/cities';
import points from '../../story/points.json';

/** Countries lit on the map: the OnePlus reach list used in the journey section. */
const reach = 'US CA GB IE FR DE IT ES PT NL BE AT CH SE NO DK FI PL CZ SK HU RO BG GR HR SI LT LV EE TH SG MY ID PH VN IN'.split(' ');
/** Lit more softly: other places OPPO phones, which run the same software, are sold. China is left out. */
const more = 'MX BR CO PE CL AR MA DZ TN EG SA AE QA OM NG KE ZA TR RU KZ PK BD LK NP MM KH LA JP TW AU NZ'.split(' ');
const x = (lng: number) => +(((lng + 180) / 360) * 1000).toFixed(1);
const y = (lat: number) => +(((90 - lat) / 180) * 500).toFixed(1);

/** Map data for Story mode, built from the same sources as the journey map. `pts` are 200 dots: most sit in `reach`, a few in each country of `more`. */
export const GET = () =>
  new Response(
    JSON.stringify({
      land: (world.countries as { iso: string; d: string }[]).filter((c) => c.iso !== 'AQ').map((c) => [c.iso, c.d]),
      reach,
      more,
      pts: points,
      cities: Object.fromEntries(Object.entries(cities).map(([k, c]) => [k, [c.name, x(c.lng), y(c.lat)]])),
    }),
    { headers: { 'Content-Type': 'application/json' } },
  );
