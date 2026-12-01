// מצייר איורי מאפים זמניים (SVG → JPG) ל-src/assets/placeholder.
// הם מוצגים רק כל עוד התמונות האמיתיות לא נמצאות ב-src/assets/products.
// הרצה: node scripts/draw-placeholders.cjs   (דורש playwright)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT = path.join(__dirname, '..', 'src', 'assets', 'placeholder');
fs.mkdirSync(OUT, { recursive: true });

// מחולל מספרים קבוע, כדי שהאיורים ייצאו זהים בכל הרצה
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const r = (a, b) => a + rnd() * (b - a);

function blob(cx, cy, rad, n = 28, jit = 0.06) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = rad * (1 + r(-jit, jit));
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p1 = pts[(i + 1) % n], p2 = pts[(i + 2) % n];
    const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
    d += ` Q${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`;
  }
  return d + 'Z';
}
const chip = (x, y, s, c = '#4a2a1c') =>
  `<path d="${blob(x, y, s, 6, 0.35)}" fill="${c}"/>`;
const shadow = (cx, cy, rx, ry, o = 0.18) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#3b2219" opacity="${o}"/>`;
const svg = (w, h, bg, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
const raspberry = (x, y, s) => {
  let o = `<circle cx="${x}" cy="${y}" r="${s}" fill="#c81d45"/>`;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    o += `<circle cx="${x + Math.cos(a) * s * 0.55}" cy="${y + Math.sin(a) * s * 0.55}" r="${s * 0.38}" fill="#e2335c"/>`;
  }
  return o + `<circle cx="${x - s * 0.3}" cy="${y - s * 0.35}" r="${s * 0.18}" fill="#ff8aa5" opacity=".8"/>`;
};

const art = {};

// 1. עוגיית שוקולד צ'יפס
art['cookie-chocolate-chip'] = (() => {
  let b = shadow(500, 560, 360, 330, 0.16);
  b += `<path d="${blob(500, 500, 340, 30, 0.05)}" fill="#c98b45"/>`;
  b += `<path d="${blob(492, 490, 318, 30, 0.05)}" fill="#dea55c"/>`;
  b += `<path d="${blob(480, 470, 230, 22, 0.12)}" fill="#e8b46a" opacity=".7"/>`;
  for (let i = 0; i < 14; i++) {
    const a = r(0, Math.PI * 2), d = r(20, 270);
    b += chip(500 + Math.cos(a) * d, 495 + Math.sin(a) * d, r(22, 38));
  }
  for (let i = 0; i < 12; i++) b += `<circle cx="${r(120, 880)}" cy="${r(830, 930)}" r="${r(4, 10)}" fill="#c98b45"/>`;
  return svg(1000, 1000, '#f3e8df', b);
})();

// 2. מגדל עוגיות
art['cookie-stack'] = (() => {
  let b = shadow(500, 840, 330, 50, 0.2);
  const ys = [720, 560, 400];
  ys.forEach((y, i) => {
    const rx = 300 - i * 12;
    b += `<ellipse cx="${500 + (i % 2 ? 14 : -10)}" cy="${y + 40}" rx="${rx}" ry="88" fill="#b9793a"/>`;
    b += `<ellipse cx="${500 + (i % 2 ? 14 : -10)}" cy="${y}" rx="${rx}" ry="100" fill="#dea55c"/>`;
    for (let k = 0; k < 7; k++) b += chip(500 + r(-rx * 0.75, rx * 0.75), y + r(-55, 55), r(16, 28));
  });
  return svg(1000, 1000, '#ecc9cd', b);
})();

// 3. פרוסת עוגת שוקולד
art['cake-slice-chocolate'] = (() => {
  let b = shadow(500, 800, 360, 60, 0.2);
  // דופן קדמית בשכבות
  const L = 170, R = 830, top = 420, bot = 780;
  const layers = [['#4a2a1c', 0.0], ['#f6e3cf', 0.22], ['#5c3424', 0.32], ['#f6e3cf', 0.56], ['#5c3424', 0.66]];
  layers.forEach(([c, t], i) => {
    const y = top + (bot - top) * t;
    const h = (bot - top) * ((layers[i + 1]?.[1] ?? 1) - t);
    b += `<rect x="${L}" y="${y}" width="${R - L}" height="${h + 1}" fill="${c}"/>`;
  });
  // משטח עליון
  b += `<path d="M${L},${top} L${R},${top} L${R - 140},${top - 190} L${L + 40},${top - 170} Z" fill="#3e2117"/>`;
  b += `<path d="M${L},${top} L${R},${top} L${R},${top + 26} Q${R - 80},${top + 70} ${R - 150},${top + 26} Q${R - 230},${top + 90} ${R - 330},${top + 26} Q${L + 200},${top + 80} ${L + 120},${top + 26} L${L},${top + 26}Z" fill="#3e2117"/>`;
  b += raspberry(380, 300, 42) + raspberry(500, 270, 40) + raspberry(620, 300, 42);
  b += `<path d="M${L + 30},${top - 140} l40,-6" stroke="#6b3b28" stroke-width="10" stroke-linecap="round"/>`;
  return svg(1000, 1000, '#f3e8df', b);
})();

// 4. עוגה שלמה עם ציפוי ורוד
art['cake-whole-pink'] = (() => {
  let b = shadow(500, 850, 400, 60, 0.18);
  b += `<ellipse cx="500" cy="840" rx="390" ry="70" fill="#fffaf4"/>`;
  b += `<rect x="190" y="400" width="620" height="420" fill="#f2a7b8"/>`;
  b += `<ellipse cx="500" cy="820" rx="310" ry="60" fill="#f2a7b8"/>`;
  b += `<ellipse cx="500" cy="400" rx="310" ry="70" fill="#f7c2cd"/>`;
  // נזילות שוקולד
  let drip = `M190,400 `;
  for (let x = 190; x <= 810; x += 62) drip += `L${x},${430 + r(10, 120)} q15,22 31,0 `;
  b += `<path d="${drip} L810,400 Z" fill="#4a2a1c"/>`;
  b += `<ellipse cx="500" cy="400" rx="310" ry="70" fill="#4a2a1c"/>`;
  [[330, 380], [420, 360], [500, 395], [590, 360], [670, 382]].forEach(([x, y], i) => {
    b += `<circle cx="${x}" cy="${y - 10}" r="34" fill="#fffaf4"/><circle cx="${x}" cy="${y - 28}" r="22" fill="#fffaf4"/>`;
    if (i % 2 === 0) b += raspberry(x, y - 62, 24);
  });
  return svg(1000, 1000, '#fbe3d0', b);
})();

// 5. קאפקייק
art['cupcake'] = (() => {
  let b = shadow(500, 880, 230, 40, 0.2);
  b += `<path d="M300,560 L700,560 L650,860 L350,860 Z" fill="#d6264f"/>`;
  for (let i = 0; i < 8; i++) {
    const x1 = 320 + i * 50, x2 = 362 + i * 37;
    b += `<path d="M${x1},560 L${x2},860" stroke="#b01e40" stroke-width="12"/>`;
  }
  const tiers = [[560, 230, 70], [480, 190, 64], [410, 150, 58], [348, 100, 50]];
  tiers.forEach(([y, rx, ry]) => {
    b += `<ellipse cx="500" cy="${y + 8}" rx="${rx}" ry="${ry}" fill="#f0d6c3"/>`;
    b += `<ellipse cx="500" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff4ea"/>`;
  });
  b += `<path d="M500,300 Q510,250 540,230" stroke="#4a7a2c" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  b += `<circle cx="500" cy="300" r="44" fill="#c81d45"/><circle cx="485" cy="285" r="12" fill="#ff8aa5"/>`;
  for (let i = 0; i < 18; i++) {
    const cols = ['#e8b46a', '#d6264f', '#8fc0a9', '#4a2a1c'];
    b += `<rect x="${r(340, 650)}" y="${r(380, 600)}" width="22" height="7" rx="3.5" fill="${cols[i % 4]}" transform="rotate(${r(0, 180)} ${r(340, 650)} ${r(380, 600)})"/>`;
  }
  return svg(1000, 1000, '#f7d9df', b);
})();

// 6. דונאט
art['donut-pink'] = (() => {
  let b = shadow(500, 540, 370, 340, 0.15);
  b += `<circle cx="500" cy="500" r="350" fill="#d39250"/>`;
  b += `<path d="${blob(500, 495, 318, 18, 0.07)}" fill="#f48fb1"/>`;
  b += `<path d="${blob(470, 450, 200, 14, 0.1)}" fill="#f9b4ca" opacity=".6"/>`;
  b += `<circle cx="500" cy="500" r="105" fill="#d39250"/>`;
  b += `<circle cx="500" cy="500" r="80" fill="#dcebd8"/>`;
  const cols = ['#fffaf4', '#e8b46a', '#4a2a1c', '#8fc0a9', '#d6264f'];
  for (let i = 0; i < 60; i++) {
    const a = r(0, Math.PI * 2), d = r(130, 290);
    const x = 500 + Math.cos(a) * d, y = 500 + Math.sin(a) * d;
    b += `<rect x="${x}" y="${y}" width="26" height="8" rx="4" fill="${cols[i % 5]}" transform="rotate(${r(0, 180)} ${x} ${y})"/>`;
  }
  return svg(1000, 1000, '#dcebd8', b);
})();

// 7. בראוניז
art['brownies'] = (() => {
  let b = shadow(500, 840, 380, 50, 0.2);
  const sq = (x, y, w, h, d) => {
    let o = `<path d="M${x},${y} l${w},0 l${d},-${d * 0.6} l-${w},0 Z" fill="#6b3b28"/>`;
    o += `<path d="M${x + w},${y} l${d},-${d * 0.6} l0,${h} l-${d},${d * 0.6} Z" fill="#3e2117"/>`;
    o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#4a2a1c"/>`;
    for (let i = 0; i < 4; i++) o += `<path d="M${x + r(10, w - 40)},${y - r(8, d * 0.5)} l${r(15, 35)},${r(-6, 6)}" stroke="#8a5238" stroke-width="5" stroke-linecap="round"/>`;
    o += `<circle cx="${x + w * 0.35}" cy="${y - d * 0.3}" r="12" fill="#e8d2b0"/>`;
    return o;
  };
  b += sq(170, 620, 300, 200, 90) + sq(520, 640, 300, 180, 90) + sq(340, 450, 300, 170, 90);
  return svg(1000, 1000, '#f3e3c7', b);
})();

// 8. טארט פירות
art['fruit-tart'] = (() => {
  let b = shadow(500, 540, 390, 360, 0.15);
  b += `<path d="${blob(500, 500, 370, 44, 0.035)}" fill="#c98b45"/>`;
  b += `<circle cx="500" cy="500" r="330" fill="#dea55c"/>`;
  b += `<circle cx="500" cy="500" r="305" fill="#fff0d6"/>`;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2, x = 500 + Math.cos(a) * 215, y = 500 + Math.sin(a) * 215;
    b += `<path d="M${x},${y - 55} C${x + 60},${y - 40} ${x + 45},${y + 40} ${x},${y + 58} C${x - 45},${y + 40} ${x - 60},${y - 40} ${x},${y - 55}Z" fill="#d6264f" transform="rotate(${(a * 180) / Math.PI + 90} ${x} ${y})"/>`;
    b += `<path d="M${x},${y - 30} C${x + 25},${y - 20} ${x + 20},${y + 20} ${x},${y + 32} C${x - 20},${y + 20} ${x - 25},${y - 20} ${x},${y - 30}Z" fill="#f48fb1" transform="rotate(${(a * 180) / Math.PI + 90} ${x} ${y})"/>`;
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3, x = 500 + Math.cos(a) * 110, y = 500 + Math.sin(a) * 110;
    b += `<circle cx="${x}" cy="${y}" r="58" fill="#7aa33a"/><circle cx="${x}" cy="${y}" r="44" fill="#9cc94e"/><circle cx="${x}" cy="${y}" r="12" fill="#fff6d8"/>`;
    for (let k = 0; k < 8; k++) b += `<circle cx="${x + Math.cos(k) * 26}" cy="${y + Math.sin(k) * 26}" r="3.5" fill="#2c2a1a"/>`;
  }
  for (let i = 0; i < 9; i++) b += `<circle cx="${500 + r(-40, 40)}" cy="${500 + r(-40, 40)}" r="20" fill="#3b4a8c"/>`;
  return svg(1000, 1000, '#e8efe1', b);
})();

// 9. מקרונים
art['macarons'] = (() => {
  let b = shadow(500, 850, 300, 45, 0.2);
  const mac = (y, shell, fill, rx = 250) => {
    let o = `<ellipse cx="500" cy="${y + 70}" rx="${rx}" ry="62" fill="${shell}" filter="brightness(0.9)"/>`;
    o += `<rect x="${500 - rx}" y="${y + 40}" width="${rx * 2}" height="34" fill="${shell}"/>`;
    o += `<rect x="${500 - rx + 18}" y="${y + 2}" width="${(rx - 18) * 2}" height="40" rx="18" fill="${fill}"/>`;
    o += `<ellipse cx="500" cy="${y}" rx="${rx}" ry="60" fill="${shell}"/>`;
    o += `<rect x="${500 - rx}" y="${y - 40}" width="${rx * 2}" height="40" fill="${shell}"/>`;
    o += `<ellipse cx="500" cy="${y - 40}" rx="${rx}" ry="56" fill="${shell}"/>`;
    o += `<ellipse cx="450" cy="${y - 54}" rx="${rx * 0.5}" ry="18" fill="#fff" opacity=".25"/>`;
    return o;
  };
  b += mac(720, '#8fc0a9', '#f6f0e1') + mac(510, '#f2a7b8', '#fff4ea', 235) + mac(300, '#6b3b28', '#e8b46a', 220);
  return svg(1000, 1000, '#f9ede4', b);
})();

// 10. פרוסת עוגת גבינה
art['cheesecake-slice'] = (() => {
  let b = shadow(500, 800, 360, 55, 0.2);
  b += `<path d="M160,700 L840,700 L840,770 L160,770Z" fill="#c98b45"/>`;
  b += `<path d="M160,430 L840,430 L840,700 L160,700Z" fill="#fff3d9"/>`;
  b += `<path d="M160,430 L840,430 L700,250 L220,270Z" fill="#fff8e8"/>`;
  b += `<path d="M160,430 L840,430 L700,250 L220,270Z" fill="#c81d45"/>`;
  let drip = 'M160,430 ';
  for (let x = 160; x <= 840; x += 68) drip += `L${x},${450 + r(0, 90)} q17,26 34,0 `;
  b += `<path d="${drip} L840,430 Z" fill="#c81d45"/>`;
  b += raspberry(420, 320, 36) + raspberry(560, 300, 36);
  return svg(1000, 1000, '#ece3f1', b);
})();

// 11. מגש אירוח (רוחבי)
art['hosting-tray'] = (() => {
  let b = shadow(600, 500, 520, 330, 0.18);
  b += `<rect x="90" y="140" width="1020" height="620" rx="60" fill="#fffaf4"/>`;
  b += `<rect x="120" y="170" width="960" height="560" rx="44" fill="#f3e8df"/>`;
  const cell = (cx, cy, kind) => {
    if (kind === 0) { let o = `<path d="${blob(cx, cy, 70, 18, 0.06)}" fill="#dea55c"/>`; for (let i = 0; i < 5; i++) o += chip(cx + r(-40, 40), cy + r(-40, 40), r(9, 14)); return o; }
    if (kind === 1) return `<circle cx="${cx}" cy="${cy}" r="70" fill="#d6264f"/><circle cx="${cx}" cy="${cy}" r="54" fill="#fff4ea"/><circle cx="${cx}" cy="${cy}" r="34" fill="#f0d6c3"/><circle cx="${cx}" cy="${cy}" r="16" fill="#c81d45"/>`;
    if (kind === 2) return `<circle cx="${cx}" cy="${cy}" r="62" fill="#8fc0a9"/><circle cx="${cx}" cy="${cy}" r="48" fill="#a6d1bc"/>`;
    if (kind === 3) return `<rect x="${cx - 62}" y="${cy - 62}" width="124" height="124" rx="10" fill="#4a2a1c"/><rect x="${cx - 50}" y="${cy - 50}" width="100" height="100" rx="8" fill="#5c3424"/><circle cx="${cx + 18}" cy="${cy - 14}" r="11" fill="#e8d2b0"/>`;
    if (kind === 4) return `<path d="${blob(cx, cy, 68, 24, 0.03)}" fill="#c98b45"/><circle cx="${cx}" cy="${cy}" r="54" fill="#fff0d6"/>` + raspberry(cx - 14, cy - 8, 18) + raspberry(cx + 20, cy + 14, 16);
    return `<circle cx="${cx}" cy="${cy}" r="62" fill="#f2a7b8"/><circle cx="${cx}" cy="${cy}" r="48" fill="#f7c2cd"/>`;
  };
  let k = 0;
  for (let row = 0; row < 3; row++) for (let col = 0; col < 6; col++) b += cell(225 + col * 150, 280 + row * 170, (k++ + row) % 6);
  return svg(1200, 900, '#e8b46a', b);
})();

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const [name, markup] of Object.entries(art)) {
    const w = Number(markup.match(/width="(\d+)"/)[1]), h = Number(markup.match(/height="(\d+)"/)[1]);
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<html><body style="margin:0">${markup}</body></html>`);
    await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 88 });
    console.log('drew', name);
  }
  await browser.close();
})();
