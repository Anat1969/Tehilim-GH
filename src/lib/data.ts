import segulotRaw from '../data/segulot.json';

export type Segula = {
  n: number;
  segula: string | null;
  quote?: string;
  source?: string;
  url?: string;
  category?: string;
  alt?: { segula: string; source: string; url?: string }[];
  note?: string;
  letters?: { letter: string; quote: string }[];
};

export const SEGULOT = segulotRaw as Segula[];
export const segulaOf = (n: number) => SEGULOT.find((s) => s.n === n);

/** Verse count of each chapter (index 0 = chapter 1), from the Masoretic text as served by Sefaria. */
export const LENGTHS = [6,12,9,9,13,11,18,10,21,18,7,9,6,7,5,11,15,51,15,10,14,32,6,10,22,12,14,9,11,13,25,11,22,23,28,13,40,23,14,18,14,12,5,27,18,12,10,15,21,23,21,11,7,9,24,14,12,12,18,14,9,13,12,11,14,20,8,36,37,6,24,20,28,23,11,13,21,72,13,20,17,8,19,13,14,17,7,19,53,17,16,16,5,23,11,13,12,9,9,5,8,29,22,35,45,48,43,14,31,7,10,10,9,8,18,19,2,29,176,7,8,9,4,8,5,6,5,6,8,8,3,18,3,3,21,26,9,8,24,14,10,8,12,15,21,10,20,14,9,6];

export const BOOKS = [
  { id: 1, name: 'ספר ראשון', from: 1, to: 41 },
  { id: 2, name: 'ספר שני', from: 42, to: 72 },
  { id: 3, name: 'ספר שלישי', from: 73, to: 89 },
  { id: 4, name: 'ספר רביעי', from: 90, to: 106 },
  { id: 5, name: 'ספר חמישי', from: 107, to: 150 },
];
export const bookOf = (n: number) => BOOKS.find((b) => n >= b.from && n <= b.to)!;

export const WEEK = [
  { day: 'ראשון', from: 1, to: 29, song: 24 },
  { day: 'שני', from: 30, to: 50, song: 48 },
  { day: 'שלישי', from: 51, to: 72, song: 82 },
  { day: 'רביעי', from: 73, to: 89, song: 94 },
  { day: 'חמישי', from: 90, to: 106, song: 81 },
  { day: 'שישי', from: 107, to: 119, song: 93 },
  { day: 'שבת', from: 120, to: 150, song: 92 },
];

/** Monthly division: [from, to] chapters for each day of the Hebrew month. Days 25 and 26 split chapter 119. */
export const MONTH: [number, number][] = [
  [1, 9], [10, 17], [18, 22], [23, 28], [29, 34], [35, 38], [39, 43], [44, 48], [49, 54], [55, 59],
  [60, 65], [66, 68], [69, 71], [72, 76], [77, 78], [79, 82], [83, 87], [88, 89], [90, 96], [97, 103],
  [104, 105], [106, 107], [108, 112], [113, 118], [119, 119], [119, 119], [120, 134], [135, 139], [140, 144], [145, 150],
];

/** Paths through the city: traditional sequences that cross the five books. */
export const PATHS = [
  { id: 'tikkun', name: 'התיקון הכללי', by: 'עשרה פרקים, רבי נחמן מברסלב', chapters: [16, 32, 41, 42, 59, 77, 90, 105, 137, 150] },
  { id: 'maalot', name: 'שירי המעלות', by: 'חמישה עשר פרקים רצופים', chapters: range(120, 134) },
  { id: 'hallel', name: 'הלל', by: 'נאמר בחגים ובראשי חודשים', chapters: range(113, 118) },
  { id: 'yom', name: 'שיר של יום', by: 'פרק לכל יום בשבוע, משנה תמיד', chapters: WEEK.map((w) => w.song) },
  { id: 'halleluya', name: 'חתימת הספר', by: 'חמשת פרקי הללויה', chapters: range(146, 150) },
];
export const pathsOf = (n: number) => PATHS.filter((p) => p.chapters.includes(n));

function range(a: number, b: number) { return Array.from({ length: b - a + 1 }, (_, i) => a + i); }

export const CATEGORIES = ['שמירה', 'רפואה', 'פחד ונפש', 'אויבים ומשפט', 'פרנסה', 'הצלחה', 'זיווג ומשפחה', 'לידה וילדים', 'דרך', 'תשובה', 'הודיה', 'לימוד וחכמה', 'אחר'];

/** Word stems (without vowels) that hint at a verse speaking to a need. A computed hint, not a ruling. */
export const STEMS: Record<string, string[]> = {
  'שמירה': ['שמר', 'מגן', 'מחס', 'סתר', 'צל'],
  'רפואה': ['רפא', 'חלי', 'חיי', 'עצמ', 'בשר'],
  'פחד ונפש': ['ירא', 'פחד', 'בטח', 'נפש', 'לב'],
  'אויבים ומשפט': ['אויב', 'איב', 'צר', 'רשע', 'שנא', 'משפט', 'ריב'],
  'פרנסה': ['לחם', 'שבע', 'טרף', 'אכל', 'ברכ', 'חסר'],
  'הצלחה': ['צלח', 'ברכ', 'אשרי', 'חפצ', 'עזר'],
  'זיווג ומשפחה': ['בית', 'אשת', 'אהב', 'שלום', 'אח'],
  'לידה וילדים': ['בטן', 'ילד', 'רחם', 'בנים', 'בני', 'אם'],
  'דרך': ['דרך', 'צאת', 'רגל', 'הלכ', 'אלכ'],
  'תשובה': ['חטא', 'עון', 'פשע', 'סלח', 'שוב'],
  'הודיה': ['הוד', 'הלל', 'שיר', 'זמר', 'רננ'],
  'לימוד וחכמה': ['תור', 'חכמ', 'בינ', 'למד', 'שכל'],
};

export const bare = (s: string) => s.replace(/[ְ-ׇ]/g, '');

export function hintVerses(verses: string[], category?: string): number[] {
  const stems = (category && STEMS[category]) || [];
  if (!stems.length) return [];
  const out: number[] = [];
  verses.forEach((v, i) => { const b = bare(v); if (stems.some((s) => b.includes(s))) out.push(i); });
  return out;
}

const ONES = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
const TENS = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
/** Hebrew numeral with gershayim: 23 -> כ״ג, 15 -> ט״ו, 119 -> קי״ט. */
export function heb(n: number): string {
  let s = '';
  if (n >= 100) { s += 'ק'; n -= 100; }
  if (n === 15) s += 'טו'; else if (n === 16) s += 'טז'; else s += TENS[Math.floor(n / 10)] + ONES[n % 10];
  return s.length > 1 ? s.slice(0, -1) + '״' + s.slice(-1) : s + '׳';
}

export const LETTERS = 'אבגדהוזחטיכלמנסעפצקרשת'.split('');
const FINALS: Record<string, string> = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
/** Letters of a name mapped to the 22 letters of chapter 119. */
export const nameLetters = (name: string) => [...name].map((c) => FINALS[c] ?? c).filter((c) => LETTERS.includes(c));
/** The eight verses (0-based indices) of a letter in chapter 119. */
export const versesOfLetter = (l: string) => { const i = LETTERS.indexOf(l); return Array.from({ length: 8 }, (_, k) => i * 8 + k); };

/** Today's chapters by the monthly division (Hebrew day of month) and the daily song. */
export function today(d = new Date()) {
  let day = 1;
  try { day = parseInt(new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric' }).format(d), 10) || 1; } catch { /* keep 1 */ }
  const [from, to] = MONTH[Math.min(day, 30) - 1];
  const w = WEEK[d.getDay()];
  return { day, from, to, half: day === 25 ? 'א עד ל' : day === 26 ? 'מ עד ת' : '', weekday: w.day, song: w.song, weekFrom: w.from, weekTo: w.to };
}

let psalmsPromise: Promise<string[][]> | null = null;
export const loadPsalms = () => (psalmsPromise ??= import('../data/psalms.json').then((m) => m.default as string[][]));
