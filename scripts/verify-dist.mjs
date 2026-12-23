/**
 * Post-build sanity checks. Fails the build if a critical artifact is missing.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import * as cheerio from 'cheerio';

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

if (errors.length) {
  console.error('verify-dist FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`verify-dist OK — ${slugs.length} posts, CNAME, feeds and core pages present.`);
