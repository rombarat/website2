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

/*
 * איורים זמניים: מוצגים רק כל עוד אין אף תמונה אמיתית ב-src/assets/products.
 * ברגע שהתמונות האמיתיות מגיעות (npm run fetch-images או העלאה לתיקייה), הן מחליפות את כל האיורים אוטומטית.
 * TODO: אחרי שהתמונות האמיתיות באתר, אפשר למחוק את התיקייה src/assets/placeholder ואת הבלוק הזה.
 */
const placeholderFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/placeholder/*.jpg', { eager: true });
const ph = (name: string, alt: string, category: string, tags: Tag[] = [], hero = false) => ({ name, alt, category, tags, hero });
const placeholders = [
  ph('cookie-chocolate-chip', 'איור של עוגיית שוקולד צ׳יפס גדולה', 'עוגיות', ['עוגיות חמות'], true),
  ph('cake-slice-chocolate', 'איור של פרוסת עוגת שוקולד בשכבות עם פטל', 'עוגות', [], true),
  ph('cupcake', 'איור של קאפקייק עם קצפת ודובדבן', 'קינוחים אישיים', [], true),
  ph('donut-pink', 'איור של דונאט בציפוי ורוד וסוכריות צבעוניות', 'קינוחים אישיים', [], true),
  ph('fruit-tart', 'איור של טארט פירות עם תותים וקיווי', 'עוגות', [], true),
  ph('macarons', 'איור של מגדל מקרונים בשלושה צבעים', 'קינוחים אישיים', [], true),
  ph('cookie-stack', 'איור של ערימת עוגיות שוקולד צ׳יפס', 'עוגיות', ['עוגיות חמות']),
  ph('cake-whole-pink', 'איור של עוגה ורודה שלמה עם נזילת שוקולד', 'עוגות'),
  ph('cheesecake-slice', 'איור של פרוסת עוגת גבינה עם רוטב פירות יער', 'עוגות'),
  ph('brownies', 'איור של קוביות בראוניז', 'קינוחים אישיים'),
  ph('hosting-tray', 'איור של מגש אירוח עם מבחר עוגיות וקינוחים קטנים', 'מגשי אירוח'),
];
const placeholderProducts: Product[] = placeholders
  .map((p) => ({ ...p, file: `${p.name}.jpg`, image: placeholderFiles[`../assets/placeholder/${p.name}.jpg`]?.default }))
  .filter((p): p is Product & { name: string } => Boolean(p.image));

const realProducts = available.filter((p) => p.role !== 'logo-candidate');
/** האם האתר מציג כרגע איורים זמניים במקום תמונות אמיתיות */
export const usingPlaceholders = realProducts.length === 0;

export const logo = available.find((p) => p.role === 'logo-candidate');
export const products: Product[] = usingPlaceholders ? placeholderProducts : realProducts;
/** תמונה למגשי אירוח (בעמוד הבית ובעמוד האירועים) */
export const trayImage = products.find((p) => p.category === 'מגשי אירוח') ?? products.at(-1);
export const heroProducts = (() => {
  const marked = products.filter((p) => p.hero);
  return (marked.length >= 3 ? marked : products).slice(0, 6);
})();

export const categories = [...new Set(products.map((p) => p.category))];

/** כתובת קריאה לכל קטגוריה, לסינון בעמוד המוצרים (/products#cookies) */
const SLUGS: Record<string, string> = {
  'עוגיות': 'cookies',
  'עוגות': 'cakes',
  'קינוחים אישיים': 'desserts',
  'מגשי אירוח': 'trays',
  'מהוויטרינה': 'vitrine',
};
/** משפט פתיחה לעמוד של כל קטגוריה. רק עובדות שידועות על העסק. */
const LEADS: Record<string, string> = {
  'עוגיות': 'עוגיות חמות, בדיוק מה שמתחשק בערב. ואנחנו פתוחים עד חצות.',
  'מגשי אירוח': 'מגשים מתוקים לימי הולדת, לעבודה ולמפגשים. מזמינים דרך עמוד האירועים.',
};
export const categoryLead = (name: string) =>
  LEADS[name] ?? `${name} מהוויטרינה של מאנצ׳יט. רוצים לדעת מה יש היום? שאלו אותנו בוואטסאפ.`;

export const categorySlug = (name: string) =>
  SLUGS[name] ?? 'cat-' + encodeURIComponent(name).replace(/%/g, '').toLowerCase();

export const byCategory = categories.map((name) => ({
  name,
  items: products.filter((p) => p.category === name),
}));
