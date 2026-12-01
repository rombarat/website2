/** מפת האתר: מקור אחד לתפריט, לפוטר, לפירורי הלחם ולקישורי "להמשך". */
export interface SitePage {
  href: string;
  label: string;
  /** שורה קצרה לכרטיס "להמשך" */
  blurb: string;
  inNav: boolean;
}

export const pages: SitePage[] = [
  { href: '/', label: 'בית', blurb: 'הוויטרינה, השעות ומה פתוח עכשיו.', inNav: true },
  { href: '/products', label: 'המוצרים שלנו', blurb: 'מה יש על המדפים, כולל אפשרויות טבעוניות וצמחוניות.', inNav: true },
  { href: '/events', label: 'אירועים ומגשי אירוח', blurb: 'מגשים מתוקים ליום הולדת, לעבודה או למפגש. בקשת הצעה בוואטסאפ.', inNav: true },
  { href: '/chef', label: 'הקונדיטור', blurb: 'הכירו את יואב רמות, הקונדיטור שמאחורי מאנצ׳יט.', inNav: true },
  { href: '/contact', label: 'צור קשר והגעה', blurb: 'כתובת, טלפונים, שעות פתיחה, מפה וחניה.', inNav: true },
  { href: '/accessibility', label: 'הצהרת נגישות', blurb: 'מה עשינו כדי שהאתר יהיה נגיש לכולם.', inNav: false },
];

export const pageByHref = (href: string) => pages.find((p) => p.href === href);

/** איזה עמודים להציע בסוף כל עמוד פנימי */
export const nextFor: Record<string, string[]> = {
  '/products': ['/events', '/contact'],
  '/events': ['/products', '/chef'],
  '/chef': ['/products', '/events'],
  '/contact': ['/products', '/events'],
  '/accessibility': ['/contact', '/'],
};
