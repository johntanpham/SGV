#!/usr/bin/env node
// Checks every realtor city page (/real-estate/<city>/) after a build:
//  - main text under 1,000 words
//  - at most 10% alike (John's rule) compared with EVERY other page on the site in the same language,
//    measured twice: shared 5-word phrases and shared 3-word phrases (the 3-word test also catches light rewording)
// City names are masked first, so a city-swapped template cannot pass. Repeated call buttons and source links are ignored.
import { readFileSync } from 'node:fs';
import { htmlPages } from './lib/build-inspect.mjs';
const MAX = 10;
const strip = (h) => h.replace(/<(script|style|aside)[\s\S]*?<\/\1>/g, ' ').replace(/<p class="source"[\s\S]*?<\/p>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[#\w]+;/g, ' ');
const pages = htmlPages('dist').filter((p) => !p.path.endsWith('404.html'));
const cityRe = /^\/(?:vi\/)?real-estate\/(?!buy\/|sell\/)([a-z-]+)\/$/;
const names = [...new Set(pages.map((p) => p.path.match(cityRe)?.[1] ?? p.path.match(/^\/areas\/([a-z-]+)\/$/)?.[1]).filter(Boolean))].map((x) => x.replace(/-/g, ' '));
const grams = (w, k) => new Set(w.slice(k - 1).map((_, i) => w.slice(i, i + k).join(' ')));
const docs = pages.map((p) => {
  const main = readFileSync(`dist${p.path}index.html`, 'utf8').match(/<main[\s\S]*<\/main>/)[0];
  const words = strip(main).toLowerCase().match(/[\p{L}\p{N}$’'-]+/gu);
  let m = words.join(' ');
  for (const n of names) m = m.replaceAll(n, 'CITY');
  const w = m.split(' ');
  return { path: p.path, vi: p.path.startsWith('/vi/'), n: words.length, g5: grams(w, 5), g3: grams(w, 3) };
});
const share = (a, b) => (100 * [...a].filter((x) => b.has(x)).length) / a.size;
let bad = 0;
for (const a of docs.filter((d) => cityRe.test(d.path))) {
  const top = (k) => docs.filter((b) => b !== a && b.vi === a.vi).map((b) => [share(a[k], b[k]), b.path]).sort((x, y) => y[0] - x[0])[0];
  const [t5, t3] = [top('g5'), top('g3')];
  const ok = a.n < 1000 && t5[0] <= MAX && t3[0] <= MAX;
  if (!ok) bad++;
  console.log(`${ok ? '✔' : '✖'} ${a.path}: ${a.n} words; 5-word overlap ${t5[0].toFixed(1)}% (${t5[1]}); 3-word overlap ${t3[0].toFixed(1)}% (${t3[1]}); limit ${MAX}%`);
}
process.exit(bad ? 1 : 0);
