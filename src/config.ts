/**
 * כל פרטי העסק במקום אחד.
 * לינקים שעדיין לא התקבלו מבעל העסק נשארים ריקים (''), והאתר פשוט לא מציג אותם.
 */

// TODO: להשלים מיואב רמות. אל תמציאו כתובות.
export const INSTAGRAM_URL = '';
// TODO: קישור ההזמנה האונליין (וולט / מערכת הזמנות). כל עוד ריק, כפתורי ההזמנה פותחים וואטסאפ.
export const ORDER_URL = '';
// TODO: קישור למחירון. כל עוד ריק, לא מוצג קישור למחירון.
export const MENU_URL = '';

export const business = {
  name: 'מאנצ׳יט',
  nameEn: 'Munchit',
  chef: 'יואב רמות',
  tagline: 'קונדיטוריה באבן גבירול, פתוחה עד חצות',
  description:
    'מאנצ׳יט היא חנות קונדיטוריה של קונדיטור יואב רמות. אצלנו תוכלו למצוא פתרונות להמתיק כל אירוע או פשוט מפגש חברתי.',
  address: {
    street: 'אבן גבירול 113',
    city: 'תל אביב יפו',
    streetEn: 'Ibn Gabirol St 113',
    cityEn: 'Tel Aviv-Yafo',
    country: 'IL',
  },
  phones: [
    { display: '050-9534324', tel: '+972509534324' },
    { display: '053-3988110', tel: '+972533988110' },
  ],
  whatsapp: '972509534324',
  email: 'yoavamir2025@gmail.com',
  kosher: 'כשרות צהר',
  parking: 'יש חניון בקרבת מקום',
  features: ['עוגיות חמות', 'משלוחים והזמנה אונליין', 'אפשרויות טבעוניות', 'מנות צמחוניות'],
  ratings: [
    { source: 'גוגל מפות', score: 9.8, count: 64 },
    { source: 'וולט', score: 9.4, count: 200 },
    { source: 'איזי', score: 8.8, count: 264 },
  ],
} as const;

/**
 * שעות פתיחה. day: 0 = ראשון ... 6 = שבת. close '24:00' = חצות.
 */
export const hours = [
  { day: 0, label: 'ראשון', open: '10:00', close: '24:00' },
  { day: 1, label: 'שני', open: '10:00', close: '24:00' },
  { day: 2, label: 'שלישי', open: '10:00', close: '24:00' },
  { day: 3, label: 'רביעי', open: '10:00', close: '24:00' },
  { day: 4, label: 'חמישי', open: '10:00', close: '24:00' },
  { day: 5, label: 'שישי', open: '10:00', close: '15:30' },
  { day: 6, label: 'שבת', open: null, close: null },
] as const;

const mapsQuery = encodeURIComponent(`${business.address.street}, ${business.address.city}`);
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('מאנצ׳יט ' + business.address.street + ' ' + business.address.city)}`;
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${mapsQuery}&hl=iw&z=16&output=embed`;

export const waLink = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** כפתור ההזמנה: קישור ההזמנה האונליין אם קיים, אחרת וואטסאפ. */
export const order = ORDER_URL
  ? { href: ORDER_URL, label: 'הזמנה אונליין', external: true }
  : { href: waLink('היי מאנצ׳יט, אשמח להזמין'), label: 'הזמנה בוואטסאפ', external: true };

export const CREDIT = { name: 'רום באראט', url: 'https://romonepagermaker.com' };
