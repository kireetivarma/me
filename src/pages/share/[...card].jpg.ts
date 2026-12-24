/** Link previews: /share/home.jpg, /share/work/<slug>.jpg, /share/post/<slug>.jpg */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { draw } from '../../share/render.js';
import { PAGES, FIT, workCard } from '../../share/cards.js';

/** The article's own picture, as a file on disk. */
const hero = (post: CollectionEntry<'posts'>) => {
  const m = readFileSync(post.filePath!, 'utf8').match(/^heroImage:\s*["']?(.+?)["']?\s*$/m);
  return m && join(dirname(post.filePath!), m[1]);
};

export const getStaticPaths: GetStaticPaths = async () => {
  const work = await getCollection('work', ({ data }) => !data.draft);
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort((a, b) => +b.data.pubDate - +a.data.pubDate);
  const about = new Map(work.flatMap((w) => w.data.relatedPosts.map((p) => [typeof p === 'string' ? p : (p as { id: string }).id, w.id] as const)));

  const postCard = (p: (typeof posts)[number]) => {
    const kick = 'Article', sub = p.data.pubDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long' }), w = about.get(p.id);
    if (w) {
      const { res, logos, h, kick: name, ...c } = workCard(w);
      if (!c.big) return { ...c, kick, h: p.data.title, sub: `${name} · ${sub}` };
    }
    const photo = hero(p);
    return { kick, h: p.data.title, sub, bg: '#f7f2e7', ...(photo ? { photo, fit: FIT.includes(p.id) } : {}) };
  };
  const stack = ['software-product-partnerships-and-their-large-scale-impact', 'future-tech-series-imagining-a-future-with-technology-ed-01-everyday-things-at-living', 'my-product-journey-in-a-decade']
    .map((id) => posts.find((p) => p.id === id)).filter((p) => !!p).map((p) => hero(p!));

  return [
    ...Object.entries(PAGES).map(([id, c]) => ({ params: { card: id }, props: { c: id === 'posts' ? { ...c, stack } : c } })),
    ...work.map((w) => ({ params: { card: `work/${w.id}` }, props: { c: workCard(w.id) } })),
    ...posts.map((p) => ({ params: { card: `post/${p.id}` }, props: { c: postCard(p) } })),
  ];
};

export const GET: APIRoute = async ({ props }) => new Response(new Uint8Array(await draw(props.c)), { headers: { 'Content-Type': 'image/jpeg' } });
