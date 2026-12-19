// Kontrollerar varje video mot YouTubes oEmbed (finns den, går den att bädda in)
// och sparar titeln. Kör: pnpm videos
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`../src/data/${f}.ts`, import.meta.url), 'utf8');
const src = [
  read('techniques'),
  read('glossary').replace(/'[A-Z][\w-]+', '/g, ''),
  read('grades'),
].join('\n');
const ids = new Set(
  [
    ...read('techniques').matchAll(/\w+\('[A-Z][\w-]+', '([\w-]{11})'/g),
    ...src.matchAll(/video:\s*'([\w-]{11})'/g),
  ].map((m) => m[1]),
);

let old = {};
try {
  old = JSON.parse(readFileSync(new URL('../src/data/video-meta.json', import.meta.url), 'utf8'));
} catch {}
const out = {};
let bad = 0;
for (const id of ids) {
  const r = await fetch(
    `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`,
  );
  if (!r.ok) {
    console.error(`FEL ${id}: ${r.status}`);
    bad++;
    if (old[id]) out[id] = old[id];
    continue;
  }
  const j = await r.json();
  out[id] = { title: j.title, author: j.author_name };
}
writeFileSync(
  new URL('../src/data/video-meta.json', import.meta.url),
  JSON.stringify(out, null, 1) + '\n',
);
console.log(`${Object.keys(out).length} videor ok, ${bad} fel`);
if (bad > 0) process.exit(1);
