/**
 * Post-build sanity checks. Fails the build if a critical artifact is missing.
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import * as cheerio from 'cheerio';
import sharp from 'sharp';

const dist = new URL('../dist', import.meta.url).pathname;
const errors = [];

// Custom domain must survive every deploy.
const cname = join(dist, 'CNAME');
if (!existsSync(cname)) errors.push('dist/CNAME missing');
else if (readFileSync(cname, 'utf8').trim() !== 'kireetivarma.me') errors.push('dist/CNAME has wrong domain');

// Every blog post must build at /post/<slug>/.
const postsSrc = new URL('../src/content/posts', import.meta.url).pathname;
const slugs = readdirSync(postsSrc)
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.replace(/\.md$/, ''));
for (const slug of slugs) {
  if (!existsSync(join(dist, 'post', slug, 'index.html'))) errors.push(`missing dist/post/${slug}/index.html`);
}

// Core pages and feeds.
for (const p of ['index.html', 'about/index.html', 'work/index.html', 'posts/index.html', '404.html', 'rss.xml', 'sitemap-index.xml']) {
  if (!existsSync(join(dist, p))) errors.push(`missing dist/${p}`);
}

// Every case study must build.
const workSrc = new URL('../src/content/work', import.meta.url).pathname;
for (const f of readdirSync(workSrc).filter((f) => f.endsWith('.mdx'))) {
  const slug = f.replace(/\.mdx$/, '');
  if (!existsSync(join(dist, 'work', slug, 'index.html'))) errors.push(`missing dist/work/${slug}/index.html`);
}

// Every story on the press front page needs a headline, a date and a link to the original.
if (existsSync(join(dist, 'index.html'))) {
  const $ = cheerio.load(readFileSync(join(dist, 'index.html'), 'utf8'));
  const stories = $('[data-press-story]');
  if (!stories.length) errors.push('press front page has no stories');
  stories.each((_, el) => {
    const id = $(el).attr('data-press-story');
    if (!$(el).find('h3').text().trim()) errors.push(`press story ${id}: missing headline`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test($(el).attr('data-date') ?? '')) errors.push(`press story ${id}: missing date`);
    if (!/^https:\/\//.test($(el).find('[data-press-article]').attr('href') ?? '')) errors.push(`press story ${id}: missing article link`);
  });
}

// View mode: every page that has a story keeps its real content, and no story file may be missing.
const storyPages = ['index.html', 'about/index.html', ...readdirSync(workSrc).filter((f) => f.endsWith('.mdx')).map((f) => `work/${f.replace(/\.mdx$/, '')}/index.html`)];
for (const p of storyPages.filter((p) => existsSync(join(dist, p)))) {
  const $ = cheerio.load(readFileSync(join(dist, p), 'utf8'));
  if (!$('#story-data').length) errors.push(`${p}: story layer missing`);
  if (!$('#page main h1').length) errors.push(`${p}: page content missing under the story`);
}
const storySrc = ['app.js', 'stories.js', 'press.ts'].map((f) => readFileSync(new URL(`../src/story/${f}`, import.meta.url), 'utf8')).join('\n');
const logos = [...storySrc.matchAll(/"i": "([\w-]+)"(?:, "x": "(\w+)")?/g)].map((m) => `logo/${m[1]}.${m[2] ?? 'webp'}`);
const screens = [...storySrc.matchAll(/(?:thumb:|\bimg\(|PHONE\('img',|PHONE\('pan',|LAP\('img',|FREE\('float',)\s*'([\w-]+)'/g)].filter((m) => !m[1].endsWith('-')).map((m) => `img/${m[1]}.webp`);
for (const m of storySrc.matchAll(/'seq',\s*\[([^\]]+)\]/g)) screens.push(...m[1].split(',').map((n) => `img/${n.trim().slice(1, -1)}.webp`));
for (const f of new Set([...logos, ...screens, 'img/screens.webp', 'img/states.webp'])) {
  if (!existsSync(join(dist, 'story', f))) errors.push(`missing dist/story/${f}`);
}

// Link previews: every page needs a title, a description and its own 1200 x 630 picture that exists.
const cards = new Map();
for (const f of readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const $ = cheerio.load(readFileSync(join(dist, f), 'utf8'));
  if ($('meta[http-equiv="refresh"]').length) continue;
  const og = (p) => $(`meta[property="og:${p}"]`).attr('content') ?? '';
  const file = og('image').replace('https://kireetivarma.me/', '');
  if (!og('title') || !og('description') || !og('image:alt')) errors.push(`${f}: link preview text missing`);
  if (/…$/.test(og('description'))) errors.push(`${f}: link preview description is cut off. Add one to POST_TEXT in src/share/cards.js`);
  if (!existsSync(join(dist, file))) { errors.push(`${f}: link preview picture missing (${file})`); continue; }
  const { width, height, size } = { ...(await sharp(join(dist, file)).metadata()), size: statSync(join(dist, file)).size };
  if (width !== 1200 || height !== 630) errors.push(`${f}: link preview is ${width}x${height}, not 1200x630`);
  if (size > 300_000) errors.push(`${f}: link preview is over 300 KB, too big for WhatsApp`);
  if (f !== '404.html' && cards.has(file)) errors.push(`${f}: shares its link preview with ${cards.get(file)}`);
  if (f !== '404.html') cards.set(file, f);
}

if (errors.length) {
  console.error('verify-dist FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`verify-dist OK — ${slugs.length} posts, CNAME, feeds, core pages and ${cards.size} link previews present.`);
