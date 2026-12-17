// Edition 03 blog covers: original vector artwork in the site's brand colours
// (navy, amber, teal) with the round AA emblem. No third-party logos or images.
//
// Usage:
//   node scripts/generate-blog-edition-03.mjs                 # every topic in TOPICS below
//   node scripts/generate-blog-edition-03.mjs --slug my-post  # one article, motif from its category
//
// For each article it writes public/images/blog/edition-03/<slug>-cover{.jpg,.webp,-1200.webp},
// keeps the SVG source in design/blog-covers-edition-03/, registers the cover in
// src/lib/blog-tiles.json and sets cover/coverAlt in the EN and AR front matter when they are empty.
import {createRequire} from 'node:module';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

const req = createRequire(createRequire(import.meta.url).resolve('astro/package.json'));
const sharp = req('sharp');

const OUT = 'public/images/blog/edition-03';
const SRC = 'design/blog-covers-edition-03';
const REGISTRY = 'src/lib/blog-tiles.json';

// Palette
const NAVY = '#0b1730', NAVY2 = '#13295a', INK = '#0f2347';
const AMBER = '#f59e0b', AMBER2 = '#fbbf24', TEAL = '#2dd4bf', SKY = '#60a5fa', LILAC = '#a78bfa', MIST = '#e2e8f0';
const GLASS = 'rgba(255,255,255,0.07)', EDGE = 'rgba(255,255,255,0.18)';

// Small SVG helpers
const rect = (x, y, w, h, fill, r = 14, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const glass = (x, y, w, h, r = 22) => rect(x, y, w, h, GLASS, r, `stroke="${EDGE}" stroke-width="1.5"`);
const circ = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const ring = (x, y, r, stroke, w = 2, op = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${w}" opacity="${op}"/>`;
const line = (d, stroke, w = 6, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const fillPath = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const bars = (x, y, n, gap, color, widths = [120, 80, 100, 60]) => Array.from({length: n}, (_, i) => rect(x, y + i * gap, widths[i % widths.length], 9, color, 4.5)).join('');
const tick = (x, y, s = 1, c = NAVY) => line(`M${x - 14 * s} ${y}l${10 * s} ${10 * s} ${20 * s} -${22 * s}`, c, 7 * s);
const spark = (x, y, s, c) => fillPath(`M${x} ${y - s}C${x + s * .18} ${y - s * .18} ${x + s * .18} ${y - s * .18} ${x + s} ${y}C${x + s * .18} ${y + s * .18} ${x + s * .18} ${y + s * .18} ${x} ${y + s}C${x - s * .18} ${y + s * .18} ${x - s * .18} ${y + s * .18} ${x - s} ${y}C${x - s * .18} ${y - s * .18} ${x - s * .18} ${y - s * .18} ${x} ${y - s}Z`, c);
const arrowHead = (x, y, c, dir = 'r') => {
  const d = {r: `M${x - 16} ${y - 13}L${x} ${y}L${x - 16} ${y + 13}`, d: `M${x - 13} ${y - 16}L${x} ${y}L${x + 13} ${y - 16}`}[dir];
  return line(d, c, 6);
};
const doc = (x, y, w, h, accent) => glass(x, y, w, h, 18) + rect(x + 22, y + 26, w * .45, 10, accent, 5) + bars(x + 22, y + 58, 4, 24, 'rgba(226,232,240,0.45)', [w * .7, w * .5, w * .62, w * .38]);

// One illustration per motif. Each draws inside the 1200x630 frame, roughly centred at x=720.
const MOTIFS = {
  // AI in asset accounting: an asset block with a declining value line and an assistant spark
  'asset-ai': () =>
    glass(430, 150, 560, 330) +
    line('M480 420V200M480 420H950', 'rgba(226,232,240,0.35)', 3) +
    line('M500 220H600V270H700V320H800V365H920', TEAL, 9) +
    [[500, 220], [700, 320], [920, 365]].map(([x, y]) => circ(x, y, 11, AMBER)).join('') +
    rect(520, 300, 110, 90, 'rgba(96,165,250,0.25)', 14) + rect(545, 325, 60, 12, SKY, 6) + rect(545, 350, 40, 12, SKY, 6) +
    circ(905, 175, 52, AMBER) + spark(905, 175, 30, NAVY) + spark(950, 125, 12, AMBER2),

  // AR assistant and dispute resolution: invoice, conversation bubbles, resolved tick
  'dispute': () =>
    doc(400, 130, 250, 320, AMBER) +
    fillPath('M690 170h250a24 24 0 0 1 24 24v70a24 24 0 0 1-24 24H760l-40 32v-32h-30a24 24 0 0 1-24-24v-70a24 24 0 0 1 24-24Z', 'rgba(45,212,191,0.22)', `stroke="${TEAL}" stroke-width="2"`) +
    bars(712, 205, 3, 24, TEAL, [190, 150, 110]) +
    fillPath('M740 340h210a24 24 0 0 1 24 24v60a24 24 0 0 1-24 24h-40v32l-40-32H740a24 24 0 0 1-24-24v-60a24 24 0 0 1 24-24Z', 'rgba(251,191,36,0.2)', `stroke="${AMBER}" stroke-width="2"`) +
    bars(760, 372, 2, 26, AMBER2, [170, 120]) +
    circ(640, 440, 42, TEAL) + tick(640, 440, 1.1),

  // Financial close with agents: checklist board orbited by agent nodes
  'close-agents': () =>
    ring(700, 315, 225, EDGE, 2) + ring(700, 315, 160, 'rgba(45,212,191,0.35)', 2, .9) +
    glass(580, 170, 240, 290) + rect(580, 170, 240, 60, 'rgba(245,158,11,0.85)', 22) + rect(580, 205, 240, 25, 'rgba(245,158,11,0.85)', 0) +
    [0, 1, 2, 3].map(i => circ(620, 268 + i * 48, 13, i < 3 ? TEAL : 'rgba(226,232,240,0.25)') + (i < 3 ? tick(620, 268 + i * 48, .55) : '') + rect(650, 263 + i * 48, 130 - i * 18, 10, 'rgba(226,232,240,0.55)', 5)).join('') +
    [[700, 90, SKY], [925, 315, LILAC], [700, 540, AMBER2], [475, 315, TEAL]].map(([x, y, c]) => circ(x, y, 26, c) + spark(x, y, 12, NAVY)).join(''),

  // Group consolidation: entity cards flowing into one group report
  'consolidation': () =>
    [[390, 130, SKY], [390, 265, TEAL], [390, 400, LILAC]].map(([x, y, c]) => glass(x, y, 170, 100, 18) + rect(x + 20, y + 22, 70, 12, c, 6) + bars(x + 20, y + 50, 2, 20, 'rgba(226,232,240,0.45)', [120, 90])).join('') +
    line('M560 180C640 180 640 315 720 315M560 315H720M560 450C640 450 640 315 720 315', 'rgba(226,232,240,0.5)', 4) +
    arrowHead(735, 315, AMBER) +
    glass(760, 185, 220, 260, 24) + rect(785, 210, 170, 14, AMBER, 7) +
    [0, 1, 2, 3].map(i => rect(790 + i * 42, 400 - (60 + i * 32), 28, 60 + i * 32, i === 3 ? AMBER : 'rgba(96,165,250,0.7)', 6)).join(''),

  // Cash and treasury: cash position waves, coins and a liquidity gauge
  'cash': () =>
    glass(420, 140, 560, 340) +
    fillPath('M440 400C520 330 580 380 650 320S800 260 860 300 960 250 960 250V460H440Z', 'rgba(45,212,191,0.22)') +
    line('M440 400C520 330 580 380 650 320S800 260 860 300 960 250 960 250', TEAL, 7) +
    [[520, 205, 34], [585, 190, 28], [640, 215, 22]].map(([x, y, r]) => circ(x, y, r, AMBER, `stroke="${AMBER2}" stroke-width="4"`) + ring(x, y, r * .6, NAVY, 3, .5)).join('') +
    line('M820 220a60 60 0 1 1 120 0', 'rgba(226,232,240,0.35)', 12) + line('M820 220a60 60 0 0 1 95 -48', AMBER, 12) + circ(880, 220, 9, MIST),

  // ERP: a central core with connected business modules
  'erp': () => {
    const hex = (x, y, r, fill, extra = '') => fillPath(`M${x} ${y - r}L${x + r * .87} ${y - r / 2}V${y + r / 2}L${x} ${y + r}L${x - r * .87} ${y + r / 2}V${y - r / 2}Z`, fill, extra);
    const ring6 = [[700, 115], [880, 215], [880, 415], [700, 515], [520, 415], [520, 215]];
    const cols = [SKY, TEAL, AMBER2, LILAC, SKY, TEAL];
    return ring6.map(([x, y]) => line(`M700 315L${x} ${y}`, 'rgba(226,232,240,0.3)', 3)).join('') +
      ring6.map(([x, y], i) => hex(x, y, 58, GLASS, `stroke="${cols[i]}" stroke-width="3"`) + rect(x - 22, y - 6, 44, 12, cols[i], 6)).join('') +
      hex(700, 315, 96, 'rgba(245,158,11,0.9)') + hex(700, 315, 58, NAVY) + circ(700, 315, 18, AMBER2);
  },

  // Egyptian standards: a stack of standard volumes with a location pin
  'standards-eg': () =>
    [0, 1, 2, 3, 4].map(i => rect(450 + i * 70, 200 - (i % 2) * 30, 56, 270 + (i % 2) * 30, [SKY, TEAL, AMBER, LILAC, 'rgba(226,232,240,0.8)'][i], 10) + rect(462 + i * 70, 240 - (i % 2) * 30, 32, 8, NAVY, 4) + rect(462 + i * 70, 260 - (i % 2) * 30, 22, 8, NAVY, 4)).join('') +
    rect(420, 470, 390, 18, 'rgba(226,232,240,0.35)', 9) +
    fillPath('M900 150c-50 0-88 38-88 86 0 68 88 158 88 158s88-90 88-158c0-48-38-86-88-86Z', AMBER) + circ(900, 236, 34, NAVY) + circ(900, 236, 14, AMBER2) +
    fillPath('M830 440a70 22 0 1 0 140 0a70 22 0 1 0-140 0', 'rgba(245,158,11,0.25)'),

  // IFRS 18: an income statement split into defined categories with subtotals
  'ifrs-pl': () =>
    glass(430, 110, 420, 410) + rect(460, 140, 180, 16, MIST, 8) +
    [[SKY, 3], [TEAL, 2], [LILAC, 2]].map(([c, n], k) => {
      const y = 185 + k * 105;
      return rect(460, y, 10, 80, c, 5) + bars(490, y + 8, n, 24, 'rgba(226,232,240,0.5)', [200, 150, 170]) + rect(490, y + 70, 330, 4, c, 2);
    }).join('') +
    rect(870, 180, 150, 60, AMBER, 16) + rect(890, 202, 70, 14, NAVY, 7) +
    rect(870, 270, 150, 60, 'rgba(245,158,11,0.35)', 16) + rect(890, 292, 90, 14, MIST, 7) +
    rect(870, 360, 150, 60, 'rgba(245,158,11,0.2)', 16) + rect(890, 382, 55, 14, MIST, 7) +
    line('M850 210H870M850 300H870M850 390H870', AMBER, 3),

  // Production variances: gear with plan versus actual bars and a gap marker
  'variance': () => {
    const teeth = Array.from({length: 10}, (_, i) => {
      const a = i * Math.PI / 5;
      return `<rect x="-14" y="-122" width="28" height="36" rx="6" fill="${AMBER}" transform="translate(520 315) rotate(${a * 180 / Math.PI})"/>`;
    }).join('');
    return teeth + circ(520, 315, 98, AMBER) + circ(520, 315, 44, NAVY) + circ(520, 315, 16, AMBER2) +
      glass(680, 150, 330, 320) + line('M710 430H980', 'rgba(226,232,240,0.4)', 3) +
      [[740, 150, 175], [820, 200, 240], [900, 120, 135]].map(([x, plan, act]) => rect(x, 430 - plan, 26, plan, 'rgba(96,165,250,0.75)', 6) + rect(x + 32, 430 - act, 26, act, TEAL, 6)).join('') +
      line('M820 230H880M820 190H880', AMBER2, 3, 'stroke-dasharray="6 7"') + line('M890 192V228', AMBER2, 4);
  },

  // E-invoice and e-receipt: a receipt, a code pattern and a signal to the tax system
  'e-invoice': () => {
    const pattern = [];
    for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if ((r * 7 + c * 3 + r * c) % 3 !== 0 || (r < 2 && c < 2) || (r > 4 && c < 2) || (r < 2 && c > 4)) pattern.push(rect(560 + c * 17, 320 + r * 17, 14, 14, NAVY, 2));
    return fillPath('M480 110h260v390l-26-18-26 18-26-18-26 18-26-18-26 18-26-18-26 18-26-18-26 18Z', MIST) +
      rect(510, 145, 140, 14, AMBER, 7) + bars(510, 185, 4, 26, 'rgba(15,35,71,0.45)', [200, 150, 180, 110]) +
      rect(548, 308, 144, 144, 'rgba(15,35,71,0.08)', 10) + pattern.join('') +
      [70, 115, 160].map((r, i) => line(`M${800} ${300 - r * .7}a${r} ${r} 0 0 1 0 ${r * 1.4}`, i === 2 ? AMBER : TEAL, 6, `opacity="${1 - i * .2}"`)).join('') +
      circ(960, 300, 46, AMBER) + tick(960, 300, 1.15);
  },

  // Clean core: a clean standard cube with extensions kept outside it
  'clean-core': () => {
    const cube = (x, y, s, top, left, right) =>
      fillPath(`M${x} ${y - s}L${x + s * .87} ${y - s / 2}L${x} ${y}L${x - s * .87} ${y - s / 2}Z`, top) +
      fillPath(`M${x - s * .87} ${y - s / 2}L${x} ${y}V${y + s}L${x - s * .87} ${y + s / 2}Z`, left) +
      fillPath(`M${x + s * .87} ${y - s / 2}L${x} ${y}V${y + s}L${x + s * .87} ${y + s / 2}Z`, right);
    return ring(700, 330, 230, 'rgba(45,212,191,0.4)', 3) + ring(700, 330, 230, TEAL, 3, 1).replace('/>', ' stroke-dasharray="4 18"/>') +
      cube(700, 320, 110, MIST, '#94a3b8', '#cbd5e1') +
      [[470, 170, SKY], [940, 200, LILAC], [930, 470, TEAL], [480, 480, AMBER2]].map(([x, y, c]) => cube(x, y, 34, c, 'rgba(15,23,42,0.35)', 'rgba(15,23,42,0.2)') + line(`M${x} ${y}L${(x + 700) / 2} ${(y + 330) / 2}`, 'rgba(226,232,240,0.3)', 3, 'stroke-dasharray="5 9"')).join('') +
      circ(700, 160, 22, AMBER) + tick(700, 160, .7);
  },

  // Sustainability reporting: a report with a chart and a leaf
  'sustainability': () =>
    doc(430, 120, 300, 380, TEAL) +
    [0, 1, 2, 3].map(i => rect(470 + i * 58, 440 - (50 + i * 28), 38, 50 + i * 28, i === 3 ? AMBER : 'rgba(45,212,191,0.75)', 6)).join('') +
    fillPath('M960 150C790 160 760 300 790 420C900 410 990 330 960 150Z', TEAL) +
    line('M795 415C840 340 880 270 940 190', NAVY, 6) + line('M850 330l-34 -14M880 280l-30 -18M830 370l-26 -4', NAVY, 4) +
    circ(905, 455, 30, AMBER) + spark(905, 455, 14, NAVY),

  // Working capital: the cash conversion cycle as three linked stages
  'working-capital': () =>
    ring(700, 315, 170, 'rgba(226,232,240,0.18)', 26) +
    line('M700 145A170 170 0 0 1 847 400', TEAL, 26) +
    line('M833 422A170 170 0 0 1 567 422', AMBER, 26) +
    line('M553 400A170 170 0 0 1 690 145', SKY, 26) +
    [[847, 400, TEAL], [567, 422, AMBER], [690, 145, SKY]].map(([x, y, c]) => circ(x, y, 30, NAVY, `stroke="${c}" stroke-width="6"`)).join('') +
    circ(700, 315, 86, GLASS, `stroke="${EDGE}" stroke-width="2"`) +
    circ(700, 315, 38, AMBER2) + rect(684, 290, 32, 50, NAVY, 6) + rect(690, 298, 20, 6, AMBER2, 3) + rect(690, 312, 20, 6, AMBER2, 3)
};

// Category to motif, used when a new article has no motif of its own
const CATEGORY_MOTIF = {
  'SAP FI': 'consolidation', 'SAP CO': 'variance', 'S/4HANA Finance': 'erp', 'Finance & Controlling': 'close-agents',
  'Data & Analytics': 'working-capital', 'Career & Learning': 'erp', 'ERP & SAP': 'erp', 'Egyptian Accounting Standards': 'standards-eg',
  'IFRS': 'ifrs-pl', 'Cost & Industrial Accounting': 'variance', 'Commercial Accounting': 'e-invoice', 'Digital Transformation': 'clean-core',
  'Financial Reporting': 'sustainability', 'Financial Analysis': 'working-capital'
};

// [slug, motif, alt EN, alt AR]
const TOPICS = [
  ['ai-in-sap-asset-accounting', 'asset-ai', 'An asset value line stepping down with an assistant spark beside it', 'خط قيمة أصل يتناقص مع إشارة مساعد ذكي بجانبه'],
  ['sap-accounts-receivable-assistant-dispute-resolution', 'dispute', 'An invoice beside two conversation bubbles and a resolved check mark', 'فاتورة بجانب فقاعتي محادثة وعلامة حل النزاع'],
  ['sap-financial-closing-assistant-agents', 'close-agents', 'A closing checklist circled by four assistant nodes', 'قائمة إقفال تحيط بها أربع نقاط لوكلاء مساعدين'],
  ['sap-financial-consolidation-assistant-group-reporting', 'consolidation', 'Three entity reports flowing into one group report', 'ثلاثة تقارير لشركات تابعة تتجمع في تقرير مجموعة واحد'],
  ['sap-cash-and-treasury-assistant', 'cash', 'A cash position curve with coins and a liquidity gauge', 'منحنى المركز النقدي مع عملات ومؤشر للسيولة'],
  ['what-is-erp-and-where-sap-s4hana-fits', 'erp', 'A central core connected to six business modules', 'نواة مركزية متصلة بست وحدات أعمال'],
  ['egyptian-accounting-standards-map', 'standards-eg', 'A row of standard volumes beside a location pin', 'صف من مجلدات المعايير بجانب علامة موقع'],
  ['ifrs-18-what-changes-in-the-income-statement', 'ifrs-pl', 'An income statement divided into categories with subtotal blocks', 'قائمة دخل مقسمة إلى فئات مع مربعات للمجاميع الفرعية'],
  ['production-order-variances-in-sap', 'variance', 'A gear beside plan and actual cost bars with the gap marked', 'ترس بجانب أعمدة التكلفة المخططة والفعلية مع إبراز الفرق'],
  ['egypt-e-invoice-and-e-receipt-for-trading-companies', 'e-invoice', 'A receipt with a code pattern sending a signal to a confirmed check', 'إيصال عليه نمط رمزي يرسل إشارة إلى علامة تأكيد'],
  ['clean-core-for-finance-teams', 'clean-core', 'A clean core cube with extensions kept outside it', 'مكعب نواة نظيفة مع إضافات خارجها'],
  ['ifrs-s1-and-s2-sustainability-reporting-for-finance', 'sustainability', 'A report with a rising chart beside a leaf', 'تقرير برسم بياني صاعد بجانب ورقة نبات'],
  ['working-capital-dso-dio-dpo-cash-conversion-cycle', 'working-capital', 'Three linked arcs forming the cash conversion cycle', 'ثلاثة أقواس مترابطة تكوّن دورة التحويل النقدي']
];

const emblem = (() => {
  const raw = readFileSync('public/images/brand/emblem-white.svg', 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/, '');
  return raw.match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1];
})();

function hashNum(s) { return parseInt(createHash('sha256').update(s).digest('hex').slice(0, 8), 16); }

function frame(slug, body) {
  const h = hashNum(slug);
  const gx = 820 + (h % 260), gy = 60 + ((h >> 8) % 120); // amber glow position varies per article
  const dots = [];
  for (let x = 40; x < 1200; x += 40) for (let y = 40; y < 630; y += 40) dots.push(`<circle cx="${x}" cy="${y}" r="1.2"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${NAVY}"/><stop offset=".55" stop-color="${INK}"/><stop offset="1" stop-color="${NAVY2}"/></linearGradient>
<radialGradient id="glowA" cx="${gx}" cy="${gy}" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${AMBER}" stop-opacity=".38"/><stop offset="1" stop-color="${AMBER}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowT" cx="160" cy="600" r="460" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${TEAL}" stop-opacity=".26"/><stop offset="1" stop-color="${TEAL}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="630" fill="url(#bg)"/>
<rect width="1200" height="630" fill="url(#glowA)"/>
<rect width="1200" height="630" fill="url(#glowT)"/>
<g fill="#93c5fd" opacity=".16">${dots.join('')}</g>
<circle cx="120" cy="120" r="210" fill="none" stroke="#ffffff" stroke-opacity=".05" stroke-width="2"/>
<circle cx="120" cy="120" r="150" fill="none" stroke="#ffffff" stroke-opacity=".05" stroke-width="2"/>
<g>${body}</g>
<g transform="translate(56 520) scale(.42)">${emblem}</g>
<rect x="56" y="58" width="74" height="8" rx="4" fill="${AMBER}"/>
<rect x="140" y="58" width="28" height="8" rx="4" fill="${TEAL}"/>
</svg>
`;
}

async function render(slug, motif) {
  const draw = MOTIFS[motif];
  if (!draw) throw new Error(`Unknown motif ${motif}`);
  const svg = frame(slug, draw());
  mkdirSync(OUT, {recursive: true}); mkdirSync(SRC, {recursive: true});
  writeFileSync(`${SRC}/${slug}.svg`, svg);
  const png = await sharp(Buffer.from(svg), {density: 144}).resize(1200, 630).png().toBuffer();
  const files = {
    jpeg: [`${OUT}/${slug}-cover.jpg`, s => s.jpeg({quality: 86, mozjpeg: true}), 1200, 145_000],
    full: [`${OUT}/${slug}-cover-1200.webp`, s => s.webp({quality: 84}), 1200, 100_000],
    small: [`${OUT}/${slug}-cover.webp`, s => s.webp({quality: 82}), 768, 65_000]
  };
  const variants = {};
  for (const [key, [file, enc, width, budget]] of Object.entries(files)) {
    const buf = await enc(sharp(png).resize(width, Math.round(width * 630 / 1200))).toBuffer();
    if (buf.length > budget) throw new Error(`${file} is over budget (${buf.length})`);
    writeFileSync(file, buf);
    variants[key] = '/' + file.slice('public/'.length);
  }
  return variants;
}

function setCover(md, coverPath, alt) {
  if (!existsSync(md)) return false;
  let text = readFileSync(md, 'utf8');
  if (/^cover:/m.test(text)) return false; // never replace a cover someone chose
  text = text.replace(/^(---\n[\s\S]*?)(\n---)/, `$1\ncover: "${coverPath}"\ncoverAlt: ${JSON.stringify(alt)}$2`);
  writeFileSync(md, text);
  return true;
}

function categoryOf(slug) {
  const md = readFileSync(`src/content/blog/${slug}.md`, 'utf8');
  return (md.match(/^category:\s*"?([^"\n]+)"?/m) || [])[1]?.trim();
}

const args = process.argv.slice(2);
const one = args.includes('--slug') ? args[args.indexOf('--slug') + 1] : null;
const pick = (flag) => args.includes(flag) ? args[args.indexOf(flag) + 1] : null;
const jobs = one
  ? [[one, pick('--motif') || CATEGORY_MOTIF[categoryOf(one)] || 'erp', pick('--alt-en') || 'Original illustration for this article', pick('--alt-ar') || 'رسم توضيحي أصلي لهذا المقال']]
  : TOPICS;

const registry = JSON.parse(readFileSync(REGISTRY, 'utf8'));
for (const [slug, motif, altEn, altAr] of jobs) {
  const v = await render(slug, motif);
  registry[v.jpeg] = v;
  const en = setCover(`src/content/blog/${slug}.md`, v.jpeg, altEn);
  const ar = setCover(`src/content/blog/ar/${slug}.md`, v.jpeg, altAr);
  console.log(`${slug}: ${motif} (front matter EN ${en ? 'set' : 'kept'}, AR ${ar ? 'set' : 'kept'})`);
}
writeFileSync(REGISTRY, JSON.stringify(registry, null, 2) + '\n');
