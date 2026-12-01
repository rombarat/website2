import type { ImageMetadata } from 'astro';

/**
 * מניפסט התמונות של מאנצ׳יט.
 *
 * התמונות עצמן יורדות אוטומטית מ-easy.co.il לתיקייה src/assets/products
 * (הסקריפט scripts/fetch-images.mjs רץ לפני כל build).
 *
 * TODO: אחרי שרואים את התמונות, למלא לכל אחת:
 *   - alt: מה רואים בתמונה (סוג העוגה / העוגייה), בלי שמות מוצרים שלא רואים
 *   - category: קטגוריה לפי מה שבאמת מופיע בתמונות (למשל עוגיות / עוגות / מגשי אירוח)
 *   - tags: 'טבעוני' / 'צמחוני' / 'עוגיות חמות', רק אם זה נכון למוצר
 *   - hero: true לתמונות שהכי מתאימות לוויטרינה בעמוד הבית
 * אל תוסיפו שמות מוצרים או מחירים שלא אושרו על ידי יואב.
 */

export type Tag = 'טבעוני' | 'צמחוני' | 'עוגיות חמות';

export interface ProductEntry {
  file: string;
  alt: string;
  category: string;
  tags: Tag[];
  hero?: boolean;
  /** התמונה הראשונה (png) היא כנראה הלוגו. לא מוצגת בגלריות עד שמאשרים. */
  role?: 'logo-candidate';
}

export const SOURCE_BASE = 'https://media.easy.co.il/images/UserThumbs/';

const DEFAULT_CATEGORY = 'מהוויטרינה';
const alt = 'מתוק מהוויטרינה של מאנצ׳יט';

export const manifest: ProductEntry[] = [
  { file: '10163382_1777796893269_0.png', alt: 'הלוגו של מאנצ׳יט', category: DEFAULT_CATEGORY, tags: [], role: 'logo-candidate' },
  { file: '10163382_1777796918496_0.jpg', alt, category: DEFAULT_CATEGORY, tags: [], hero: true },
  { file: '10163382_1777796976888_0.jpg', alt, category: DEFAULT_CATEGORY, tags: [], hero: true },
  { file: '10163382_1777796976888_1.jpg', alt, category: DEFAULT_CATEGORY, tags: [], hero: true },
  { file: '10163382_1777796976888_2.jpg', alt, category: DEFAULT_CATEGORY, tags: [], hero: true },
  { file: '10163382_1777796976888_3.jpg', alt, category: DEFAULT_CATEGORY, tags: [], hero: true },
  { file: '10163382_1777796976888_4.jpg', alt, category: DEFAULT_CATEGORY, tags: [], hero: true },
  { file: '10163382_1777796976888_5.jpg', alt, category: DEFAULT_CATEGORY, tags: [] },
  { file: '10163382_1777796976888_6.jpg', alt, category: DEFAULT_CATEGORY, tags: [] },
  { file: '10163382_1777796976888_7.jpg', alt, category: DEFAULT_CATEGORY, tags: [] },
  { file: '10163382_1777796976888_8.jpg', alt, category: DEFAULT_CATEGORY, tags: [] },
  { file: '10163382_1777796976888_9.jpg', alt, category: DEFAULT_CATEGORY, tags: [] },
];

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/products/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

export interface Product extends ProductEntry {
  image: ImageMetadata;
}

/** רק תמונות שבאמת קיימות בתיקייה. */
const available: Product[] = manifest
  .map((p) => ({ ...p, image: files[`../assets/products/${p.file}`]?.default }))
  .filter((p): p is Product => Boolean(p.image));

export const logo = available.find((p) => p.role === 'logo-candidate');
export const products = available.filter((p) => p.role !== 'logo-candidate');
export const heroProducts = (() => {
  const marked = products.filter((p) => p.hero);
  return (marked.length >= 3 ? marked : products).slice(0, 6);
})();

export const categories = [...new Set(products.map((p) => p.category))];

export const byCategory = categories.map((name) => ({
  name,
  items: products.filter((p) => p.category === name),
}));
