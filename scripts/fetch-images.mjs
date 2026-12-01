// מוריד את תמונות העסק מ-easy.co.il ל-src/assets/products, רק אם הן עדיין לא שם.
// רץ אוטומטית לפני `npm run build` (prebuild), וגם ידנית: `npm run fetch-images`.
// אם אין רשת, הסקריפט מדפיס אזהרה וממשיך, כדי שה-build לא ייכשל.
import { mkdir, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const BASE = 'https://media.easy.co.il/images/UserThumbs/';
const FILES = [
  '10163382_1777796893269_0.png',
  '10163382_1777796918496_0.jpg',
  ...Array.from({ length: 10 }, (_, i) => `10163382_1777796976888_${i}.jpg`),
];

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dir = path.join(root, 'src', 'assets', 'products');
await mkdir(dir, { recursive: true });

let fetched = 0;
let failed = 0;
for (const name of FILES) {
  const dest = path.join(dir, name);
  try {
    await access(dest);
    continue; // כבר קיים
  } catch {}
  try {
    const res = await fetch(BASE + name, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 1000) throw new Error('file too small');
    await writeFile(dest, buf);
    fetched++;
  } catch (err) {
    failed++;
    console.warn(`[fetch-images] could not download ${name}: ${err.message}`);
  }
}
console.log(`[fetch-images] downloaded ${fetched}, missing ${failed}, total ${FILES.length}`);
