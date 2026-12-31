#!/usr/bin/env node
// Checks every realtor city page (/real-estate/<city>/) after a build:
//  - main text under 1,000 words
//  - at most 15% of its 5-word phrases shared with any other realtor city page or any city loan page
// City names are masked first, so a city-swapped template cannot pass.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const MAX = 15;
const strip = (h) => h.replace(/<(script|style|aside)[\s\S]*?<\/\1>/g, ' ').replace(/<p class="source"[\s\S]*?<\/p>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[#\w]+;/g, ' ');
const dirs = (d) => (existsSync(d) ? readdirSync(d, { withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => x.name) : []);
const skip = new Set(['buy', 'sell']);
let bad = 0;
for (const pre of ['dist', 'dist/vi']) {
  const areas = dirs(`${pre}/areas`);
  const agents = dirs(`${pre}/real-estate`).filter((x) => !skip.has(x));
  const names = [...new Set([...areas, ...agents])].map((x) => x.replace(/-/g, ' '));
  const load = (kind, slug) => {
    const html = readFileSync(`${pre}/${kind}/${slug}/index.html`, 'utf8');
    const raw = strip(html.match(/<main[\s\S]*<\/main>/)[0]).toLowerCase();
    const words = raw.match(/[\p{L}\p{N}$’'-]+/gu);
    let m = words.join(' ');
    for (const n of names) m = m.replaceAll(n, 'CITY');
    const w = m.split(' ');
    return { id: `${pre}/${kind}/${slug}`, n: words.length, g: new Set(w.slice(4).map((_, i) => w.slice(i, i + 5).join(' '))) };
  };
  const A = agents.map((s) => load('real-estate', s));
  const all = [...A, ...areas.map((s) => load('areas', s))];
  for (const a of A) {
    let top = [0, 'none'];
    for (const b of all) if (b.id !== a.id) {
      const pct = (100 * [...a.g].filter((x) => b.g.has(x)).length) / a.g.size;
      if (pct > top[0]) top = [pct, b.id];
    }
    const ok = a.n < 1000 && top[0] <= MAX;
    if (!ok) bad++;
    console.log(`${ok ? '✔' : '✖'} ${a.id}: ${a.n} words, highest overlap ${top[0].toFixed(1)}% (${top[1]})`);
  }
}
process.exit(bad ? 1 : 0);
