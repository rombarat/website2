# מאנצ׳יט: אתר הקונדיטוריה

אתר תדמית סטטי לקונדיטוריה מאנצ׳יט של הקונדיטור יואב רמות, אבן גבירול 113, תל אביב.
נבנה עם Astro ו-Tailwind CSS, בעברית ו-RTL.

## הרצה מקומית

```bash
npm install
npm run fetch-images   # מוריד את 12 התמונות מ-easy.co.il ל-src/assets/products
npm run dev            # http://localhost:4321
npm run build          # בנייה ל-dist/
```

## לפני העלייה לאוויר

> **מצב נוכחי:** האתר מציג איורי מאפים זמניים (`src/assets/placeholder/`), כי התמונות האמיתיות עדיין לא נכנסו.
> ברגע שיש לפחות תמונה אמיתית אחת ב-`src/assets/products/`, כל האיורים מתחלפים בתמונות האמיתיות אוטומטית.
> האיורים נוצרים מחדש עם `node scripts/draw-placeholders.cjs` (דורש Playwright).

1. **תמונות:** להריץ `npm run fetch-images` ולבצע commit לתמונות שב-`src/assets/products`.
   הסקריפט רץ גם אוטומטית לפני כל build (גם ב-Vercel), אבל עדיף שהתמונות יישמרו בריפו.
2. **תיאור התמונות:** ב-`src/lib/products.ts` למלא לכל תמונה `alt` (מה רואים בה), `category` ו-`tags`,
   ולסמן `hero: true` לתמונות הוויטרינה. הקטגוריות והסינון בעמוד המוצרים נבנים מזה אוטומטית.
   התמונה הראשונה (png) מסומנת כמועמדת ללוגו ולא מוצגת בגלריות.
3. **לינקים:** ב-`src/config.ts` למלא `INSTAGRAM_URL`, `ORDER_URL` ו-`MENU_URL`.
   כל עוד הם ריקים, האתר לא מציג אותם, וכפתורי ההזמנה פותחים וואטסאפ.
4. **דומיין:** להגדיר ב-Vercel משתנה סביבה `SITE_URL` (למשל `https://munchit.co.il`).
   ברירת המחדל היא `https://munchit.vercel.app`. הכתובת משמשת ל-sitemap, ל-canonical ול-Open Graph.
5. לחפש `TODO` בקוד: שם מופיעים הפרטים שעוד צריך לקבל מיואב.

## פריסה ל-Vercel דרך GitHub

1. לדחוף את הריפו ל-GitHub.
2. ב-[vercel.com/new](https://vercel.com/new) לבחור **Import Git Repository** ואת הריפו.
3. Vercel מזהה Astro אוטומטית:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. תחת **Environment Variables** להוסיף `SITE_URL` עם הכתובת הסופית.
5. **Deploy**. מכאן כל push לענף הראשי מעלה גרסה חדשה, וכל ענף אחר מקבל כתובת Preview.
6. דומיין משלכם: Project → Settings → Domains.

## מבנה

```
src/
  config.ts              כל פרטי העסק: טלפונים, שעות, לינקים
  lib/products.ts        מניפסט התמונות: alt, קטגוריה, תגיות
  lib/openStatus.ts      "פתוח עכשיו" / "נפתח ב-10:00" / "שבת שלום" לפי שעון ישראל
  lib/pages.ts           מפת האתר: התפריט, הפוטר, פירורי הלחם וקישורי "להמשך באתר" נבנים ממנה
  components/            Header, Footer, HeroVitrine, ProductShelf, HoursTable, MapEmbed…
  pages/                 בית, מוצרים (+ עמוד לכל קטגוריה ב-products/[slug]), אירועים, הקונדיטור,
                         שאלות נפוצות, צור קשר, הצהרת נגישות, 404
scripts/fetch-images.mjs הורדת התמונות מ-easy.co.il
public/                  favicon, אייקונים, og.png (תמונת שיתוף כשאין תמונת מוצר)
```

## מה כבר בפנים

- אתר מרובה עמודים, לא דף נחיתה: לכל עמוד כתובת, title ו-description משלו, פירורי לחם (כולל BreadcrumbList),
  קישורי "להמשך באתר" בסוף כל עמוד פנימי, ורשימת עמודים בפוטר.
- כותרת ה-hero מתעדכנת לפי השעה בירושלים: פתוח עכשיו, נפתח ב-10:00, או שבת שלום.
- טופס הצעה למגשי אירוח שבונה הודעה ופותח וואטסאפ ל-050-9534324.
- כפתור וואטסאפ צף וקישורי `tel:` לשני הטלפונים.
- SEO: title ו-description לכל עמוד, Open Graph, sitemap, robots.txt ו-schema.org `Bakery`
  עם כתובת, טלפונים, שעות פתיחה ו-aggregateRating.
- נגישות: WCAG AA, פוקוס גלוי, קישור דילוג לתוכן, `prefers-reduced-motion`, טפסים עם הודעות שגיאה.
- תמונות דרך `astro:assets`: WebP, srcset ו-lazy loading.

עיצוב ופיתוח: [רום באראט](https://romonepagermaker.com)
