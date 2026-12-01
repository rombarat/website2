import { hours } from '../config';

export type OpenState = 'open' | 'opens-later' | 'shabbat';

export interface Status {
  state: OpenState;
  title: string;
  detail: string;
  /** 0 = ראשון ... 6 = שבת, לפי שעון ישראל */
  today: number;
}

const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

const DAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

/** השעה והיום הנוכחיים בירושלים, בלי תלות באזור הזמן של הדפדפן. */
export function jerusalemNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jerusalem',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return { day: DAY_INDEX[get('weekday')] ?? 0, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

const closeLabel = (close: string, day: number) =>
  close === '24:00' ? 'עד חצות הלילה' : day === 5 ? `עד ${close} היום` : `עד ${close}`;

export function getStatus(date = new Date()): Status {
  const { day, minutes } = jerusalemNow(date);
  const h = hours[day];

  if (h.open && h.close) {
    const open = toMin(h.open);
    const close = toMin(h.close);
    if (minutes >= open && minutes < close) {
      return { state: 'open', title: 'פתוח עכשיו', detail: closeLabel(h.close, day), today: day };
    }
    if (minutes < open) {
      return {
        state: 'opens-later',
        title: `נפתח ב-${h.open}`,
        detail: `ופתוח ${closeLabel(h.close, day)}`,
        today: day,
      };
    }
  }

  // אחרי הסגירה בשישי, או בשבת
  if (day === 5 || day === 6) {
    return { state: 'shabbat', title: 'שבת שלום', detail: 'נתראה ביום ראשון ב-10:00', today: day };
  }

  // אחרי חצות כבר מדובר ביום הבא, כך שלכאן מגיעים רק אם השעות ישתנו בעתיד
  const next = hours[(day + 1) % 7];
  return {
    state: 'opens-later',
    title: next.open ? `נפתח מחר ב-${next.open}` : 'סגור עכשיו',
    detail: 'מחכים לכם',
    today: day,
  };
}
