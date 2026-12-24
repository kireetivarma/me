/** Draws a 1200 x 630 link preview at build time. Text is set in the site's own fonts. */
import satori from 'satori';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { BR } from '../story/stories.js';

const W = 1200, H = 630;
const font = (p) => readFileSync(`node_modules/@fontsource/${p}.woff`);
const fonts = [
  { name: 'SG', weight: 600, style: 'normal', data: font('space-grotesk/files/space-grotesk-latin-600-normal') },
  { name: 'Inter', weight: 500, style: 'normal', data: font('inter/files/inter-latin-500-normal') },
  { name: 'Inter', weight: 500, style: 'normal', data: font('inter/files/inter-latin-ext-500-normal') },
  { name: 'Serif', weight: 400, style: 'italic', data: font('instrument-serif/files/instrument-serif-latin-400-italic') },
];

const el = (style, children, type = 'div', rest = {}) => ({ type, props: { style: { display: 'flex', ...style }, children, ...rest } });
const pic = (src, width, height, style = {}) => el({ width, height, ...style }, undefined, 'img', { src, width, height });
const abs = (style, children) => el({ position: 'absolute', ...style }, children);

const lum = (h) => {
  const n = parseInt(h.slice(1), 16), f = (v) => ((v /= 255) <= 0.04 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(n >> 16) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255);
};

/** Any picture, cut to a size, as a data URI satori can read. Drawn at 1.5x so rotated screens stay sharp. */
async function shot(file, w, h, { position = 'top', fit = 'cover', background } = {}) {
  const buf = await sharp(file).resize(Math.round(w * 1.5), Math.round(h * 1.5), { fit, position, background }).png().toBuffer();
  return `data:image/png;base64,${buf.toString('base64')}`;
}
const screen = (n) => `public/story/img/${n}.webp`;

/** A short screen keeps its full width, on white, instead of losing its sides. */
async function screenOn(name, w, h) {
  const r = await ratioOf(screen(name));
  return shot(screen(name), w, h, 1 / r < 1.95 ? { fit: 'contain', background: '#fff' } : {});
}

/* ---------- devices ---------- */
async function phone(name, w, over) {
  const pad = w * 0.032, iw = w - pad * 2, ih = Math.round(iw * 2.155);
  return el({ width: w, height: ih + pad * 2, padding: pad, borderRadius: w * 0.155, background: '#050506', border: `${Math.max(2, w * 0.008)}px solid #7f8692`, boxShadow: '0 40px 80px rgba(0,0,0,.42)' }, [
    el({ width: iw, height: ih, borderRadius: w * 0.125, overflow: 'hidden', position: 'relative', background: '#000' }, [pic(await screenOn(name, iw, ih), iw, ih), ...(over ? [over(iw, ih)] : [])]),
  ]);
}
async function laptop(name, w) {
  const pad = 14, iw = w - pad * 2, ih = Math.round(iw / 1.55);
  return el({ flexDirection: 'column', alignItems: 'center' }, [
    el({ width: w, height: ih + pad * 2, padding: pad, borderRadius: 22, background: '#0b0c0f', border: '2px solid #7f8692', boxShadow: '0 40px 80px rgba(0,0,0,.38)' }, [el({ borderRadius: 8, overflow: 'hidden' }, [pic(await shot(screen(name), iw, ih), iw, ih)])]),
    el({ width: w * 1.12, height: 16, borderRadius: '3px 3px 16px 16px', background: '#aab0ba' }),
  ]);
}
const at = (node, left, top, rot = 0) => abs({ left, top, transform: `rotate(${rot}deg)` }, [node]);

/* ---------- small parts ---------- */
async function tile(k) {
  const b = BR[k], T = 54, box = (w, bg, kids) => el({ height: T, width: w, borderRadius: 15, background: bg, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', border: '1px solid rgba(15,19,26,.1)' }, kids);
  if (!b.d && !b.i) return el({ height: T, padding: '0 16px', borderRadius: 15, background: '#fff', alignItems: 'center', fontFamily: 'SG', fontSize: 23, color: b.c, border: '1px solid rgba(15,19,26,.1)' }, b.n);
  let file, ratio, h;
  if (b.d) {
    const [, , vw, vh] = b.v.split(' ').map(Number);
    ratio = vw / vh;
    h = ratio > 1.6 ? Math.min(30, 74 / ratio) : 32;
    file = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.v}" width="${h * ratio * 4}" height="${h * 4}"><path fill="${b.h === '#FFFC00' ? '#000' : b.h}" d="${b.d}"/></svg>`);
  } else {
    file = `public/story/logo/${b.i}.${b.x ?? 'webp'}`;
    const m = await sharp(file).metadata();
    ratio = m.width / m.height;
    h = b.p ? 36 : T;
  }
  const w = Math.round(h * ratio), png = await sharp(file, b.d ? {} : { density: 300 }).resize(w * 3).png().toBuffer();
  const bg = b.b ?? (b.h === '#FFFC00' ? b.h : '#fff');
  return box(b.i && !b.p ? w : Math.max(T, w + 26), bg, [pic(`data:image/png;base64,${png.toString('base64')}`, w, h)]);
}

/** <em> is the serif accent. Words are separate boxes so the two faces wrap together. */
function words(html, size, color) {
  const out = [];
  html.replace(/"(.*?)"/g, '“$1”').split(/(<em>.*?<\/em>)/).forEach((part) => {
    const em = part.startsWith('<em>');
    part.replace(/<\/?em>/g, '').split(/\s+/).filter(Boolean).forEach((w) => out.push([w, em]));
  });
  // Punctuation straight after an accent belongs to it.
  const joined = [];
  for (const [w, em] of out) /^[.,?!]$/.test(w) && joined.length ? (joined[joined.length - 1][0] += w) : joined.push([w, em]);
  return el({ flexWrap: 'wrap', alignItems: 'baseline', color }, joined.map(([w, em]) =>
    el({ fontFamily: em ? 'Serif' : 'SG', fontStyle: em ? 'italic' : 'normal', fontSize: em ? size * 1.1 : size, letterSpacing: em ? '-.02em' : '-.04em', lineHeight: 1.05, marginRight: size * 0.22 }, w)));
}
const sizeFor = (t, steps) => steps.find(([n]) => t.replace(/<[^>]+>/g, '').length <= n)[1];

const brand = (kick, ink, mute) => el({ alignItems: 'center' }, [
  el({ width: 52, height: 52, borderRadius: 15, background: '#e00413', color: '#fff', fontFamily: 'SG', fontSize: 26, letterSpacing: '-.04em', alignItems: 'center', justifyContent: 'center', marginRight: 16, border: '2px solid rgba(255,255,255,.5)' }, 'kv'),
  el({ fontFamily: 'SG', fontSize: 28, letterSpacing: '-.02em', color: ink }, 'Kireeti Varma'),
  el({ width: 2, height: 24, background: ink, opacity: 0.28, margin: '0 16px' }),
  el({ fontFamily: 'SG', fontSize: 28, letterSpacing: '-.02em', color: mute }, kick),
]);

/* ---------- the card ---------- */
/**
 * @param {object} c  kick, h, bg, and any of: huge, res, logos, phones, laptop, pill, float, name, wall, stack, photo, fit, big, note
 */
export async function draw(c) {
  const light = lum(c.bg) > 0.25, ink = light ? '#0f131a' : '#fff', mute = light ? '#3c4552' : 'rgba(255,255,255,.8)';
  const right = [];

  if (c.laptop) {
    right.push(at(await laptop(c.laptop, c.phones ? 560 : 600), c.phones ? 700 : 690, c.phones ? 128 : 136, 0));
    if (c.phones) right.push(at(await phone(c.phones[0], 172), 652, 262, 0));
  } else if (c.phones) {
    const p = c.phones, over = c.pill && await pillOn(c.pill);
    if (p.length === 1) right.push(at(await phone(p[0], 330, over), 770, 74, 5));
    if (p.length === 2) right.push(at(await phone(p[1], 270), 912, 34, 9), at(await phone(p[0], 292), 712, 104, -4));
    if (p.length === 3) right.push(at(await phone(p[2], 226), 964, 14, 12), at(await phone(p[1], 246), 832, 66, 4), at(await phone(p[0], 268), 684, 128, -5));
  }
  if (c.float) {
    const w = 400, h = Math.round(w / (await ratioOf(screen(c.float))));
    right.push(abs({ left: 716, top: 330, borderRadius: 30, overflow: 'hidden', boxShadow: '0 30px 70px rgba(0,0,0,.5)' }, [pic(await shot(screen(c.float), w, h, { fit: 'fill' }), w, h)]));
  }
  if (c.name) {
    const w = 470, h = Math.round(w / (await ratioOf(screen('name'))));
    right.push(abs({ left: 680, top: 322, padding: '14px 20px', borderRadius: 26, background: '#000', border: '4px solid #fff', boxShadow: '0 30px 70px rgba(0,0,0,.5)' }, [pic(await shot(screen('name'), w - 48, h - 7, { fit: 'fill' }), w - 48, h - 7)]));
  }
  if (c.wall) {
    const w = 620, h = 772;
    right.push(abs({ left: 700, top: -70, transform: 'rotate(7deg)', borderRadius: 34, overflow: 'hidden', boxShadow: '0 40px 90px rgba(15,19,26,.35)' }, [pic(await shot(screen('screens'), w, h), w, h)]));
  }
  if (c.stack) {
    const spots = [[948, 8, 9], [820, 116, -3], [700, 262, -8]];
    for (const [i, f] of c.stack.entries()) right.push(abs({ left: spots[i][0], top: spots[i][1], transform: `rotate(${spots[i][2]}deg)`, borderRadius: 22, overflow: 'hidden', border: '8px solid #fff', boxShadow: '0 30px 60px rgba(15,19,26,.3)' }, [pic(await shot(f, 400, 262, { position: 'centre' }), 400, 262)]));
  }
  if (c.photo) {
    const w = 500;
    // The whole picture sits on a soft, stretched copy of itself, so there is no edge.
    const src = c.fit
      ? await sharp(await sharp(c.photo).resize(w, H, { fit: 'fill' }).blur(60).toBuffer()).composite([{ input: await sharp(c.photo).resize({ width: w }).toBuffer() }]).png().toBuffer()
      : c.photo;
    right.push(abs({ right: 0, top: 0 }, [pic(await shot(src, w, H, { position: 'centre' }), w, H)]));
  }
  if (c.big) right.push(abs({ right: 64, top: 150, flexDirection: 'column', alignItems: 'flex-end', color: ink, fontFamily: 'SG' }, [el({ fontSize: 250, letterSpacing: '-.07em', lineHeight: 0.9 }, c.res[0]), el({ fontSize: 44, letterSpacing: '-.03em', marginTop: 18 }, c.res[1])]));

  const width = c.photo ? 580 : c.big ? 520 : c.laptop ? 570 : 600;
  const size = c.huge ? 58 : sizeFor(c.h, [[34, 78], [46, 68], [72, 60], [96, 52], [999, 44]]);
  const tiles = c.logos ? await Promise.all(c.logos.map(tile)) : [];
  const left = el({ position: 'absolute', left: 60, top: 50, width, height: H - 100, flexDirection: 'column' }, [
    el({ width: 900 }, [brand(c.kick, ink, mute)]),
    el({ flexDirection: 'column', marginTop: c.huge ? 46 : 52, width }, [
      ...(c.huge ? [el({ fontFamily: 'SG', fontSize: 184, letterSpacing: '-.075em', lineHeight: 0.86, color: ink, marginLeft: -10, marginBottom: 18 }, c.huge)] : []),
      words(c.h, size, ink),
    ]),
    ...(c.res && !c.big ? [el({ alignItems: 'baseline', marginTop: 34, color: ink, width }, [
      el({ fontFamily: 'SG', fontSize: 66, letterSpacing: '-.05em', lineHeight: 1, marginRight: 14, flexShrink: 0 }, c.res[0]),
      el({ fontFamily: 'Inter', fontSize: 28, lineHeight: 1.2, color: mute, flexShrink: 1 }, c.res[1]),
    ])] : []),
    ...(c.sub ? [el({ fontFamily: 'Inter', fontSize: 26, marginTop: 28, color: mute }, c.sub)] : []),
    ...(tiles.length ? [el({ flexWrap: 'wrap', gap: 10, marginTop: 30 }, tiles)] : []),
  ]);
  const note = c.note || c.res?.[0].includes('*') ? [abs({ right: 24, bottom: 16, padding: '5px 12px', borderRadius: 99, background: 'rgba(0,0,0,.62)', color: '#fff', fontFamily: 'Inter', fontSize: 17 }, c.note ?? '* Directional figure')] : [];

  const svg = await satori(el({ width: W, height: H, background: c.bg, position: 'relative', overflow: 'hidden' }, [...right, left, ...note]), { width: W, height: H, fonts });
  return sharp(Buffer.from(svg), { unlimited: true }).resize(W, H).flatten({ background: c.bg }).jpeg({ quality: 88, chromaSubsampling: '4:4:4', mozjpeg: true }).toBuffer();
}

const ratioOf = async (f) => { const m = await sharp(f).metadata(); return m.width / m.height; };
async function pillOn(name) {
  const r = await ratioOf(screen(name)), src = await shot(screen(name), 280, 280 / r, { fit: 'fill' });
  return (iw, ih) => { const w = Math.round(iw * 0.86); return abs({ left: (iw - w) / 2, top: ih * 0.485 }, [pic(src, w, Math.round(w / r))]); };
}
