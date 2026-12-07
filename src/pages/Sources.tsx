import { Head, Lvl, Sha } from '../ui';
import { SEGULOT } from '../lib/data';

const SRC: [string, string, string][] = [
  ['נוסח הפרקים', 'מקרא על פי המסורה, דרך ספריא. הטעמים הוסרו, הניקוד נשמר, ונבחר הקרי.', 'https://www.sefaria.org/Psalms'],
  ['סגולות, מקור ראשי', 'שימוש תהלים, מהדורת בודפשט תרצ״ח, כפי שהועתקה לוויקיטקסט. המהדורה חסרה במכוון.', 'https://he.wikisource.org/wiki/שמוש_תהלים/הכל'],
  ['סגולות, מקור משני', 'רשימת "כל הסגולות הטמונות בפרקי תהילים", מוקד תהילים ארצי. הרשימה אינה מציינת מקורות, ולכן היא חלשה יותר.', 'https://www.tehillim-center.co.il/sgula/488'],
  ['שיר של פגעים, להגן שאני', 'תלמוד בבלי, שבועות טו ע״ב.', 'https://www.sefaria.org/Shevuot.15b'],
  ['רפואת נפשות', 'רמב״ם, משנה תורה, הלכות עבודה זרה יא, יב.', 'https://www.sefaria.org/Mishneh_Torah,_Foreign_Worship_and_Customs_of_the_Nations.11.12'],
  ['הבריא מותר לקרות פסוקים להגן', 'שולחן ערוך, יורה דעה קעט, ח עד י.', "https://www.sefaria.org/Shulchan_Arukh,_Yoreh_De'ah.179.8-10"],
  ['שיר של יום', 'משנה, תמיד ז, ד.', 'https://www.sefaria.org/Mishnah_Tamid.7.4'],
  ['התיקון הכללי', 'ליקוטי מוהר״ן תנינא, צב.', 'https://www.sefaria.org/Likutei_Moharan,_Part_II.92'],
  ['חמשת הספרים, החלוקה השבועית והחודשית', 'ויקיפדיה העברית, "תהילים". החלוקה לימים מיוחסת שם לרב מנחם בן זרח.', 'https://he.wikipedia.org/wiki/תהילים'],
  ['פרק קי״ט לפי אותיות השם', 'ויקיפדיה העברית, "תהילים קי״ט". המקור עוסק באזכרה לנפטר בלבד.', 'https://he.wikipedia.org/wiki/תהילים_קי"ט'],
  ['הפרק של שנת החיים', 'אתר חב״ד. הדף נקרא דרך כלי מסכם, ולכן הניסוח כאן אינו ציטוט.', 'https://he.chabad.org/library/article_cdo/aid/5486098'],
];

export default function Sources() {
  const known = SEGULOT.filter((s) => s.segula);
  const main = known.filter((s) => (s.source ?? '').includes('שימוש')).length;
  return (
    <>
      <Head title={<><mark>{known.length} מתוך 150</mark> סגולות, וכל אחת עם ציטוט</>}
        lead={`שום סגולה לא נכתבה מהזיכרון.\n${main} פרקים מ"שימוש תהילים", ${known.length - main} מרשימה משנית, ופרק אחד נשאר ריק כי לא נמצא לו מקור.`} />
      <div className="cols">
        <section style={{ display: 'grid', gap: 20 }}>
          <div className="rows">
            {SRC.map(([a, b, u]) => (
              <a className="row" key={a} href={u} target="_blank" rel="noreferrer" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,2fr)' }}>
                <span className="s">{a}</span><span>{b}</span>
              </a>
            ))}
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            <h2>מה לא נבדק</h2>
            <p>ארבעת המחקרים בדף "המנגנון" (Lieberman 2007, Bernardi 2001, Slamecka ו-Graf 1978, Rogers 1977) וספרו של Lynch נכתבו <b>מהזיכרון של הבינה</b>, ולא נשלפו ממקור בזמן הבנייה.</p>
            <p>ניסוח הסגולה הקצר והמיון לצרכים הם של האפליקציה. רק הציטוט הוא לשון המקור.</p>
            <p>בפרקים מ״א עד מ״ג המקור נותן סגולה אחת משותפת, וכך גם בפרקים צ וצ״א.</p>
          </div>
        </section>
        <aside className="side">
          <div className="card">
            <span className="lbl">מקרא: ארבע רמות ידע</span>
            <p><Lvl k="עובדה" />כתוב במקור שנקרא ונבדק.</p>
            <p><Lvl k="פרשנות" />קריאה אפשרית של המקור. גם "מנהג" ו"מחושב" מסומנים כך.</p>
            <p><Lvl k="השערה" />הסבר שעוד לא נבדק.</p>
            <p><Lvl k="דמיון" />בדוי, ומסומן ככזה.</p>
          </div>
          <div className="card">
            <span className="lbl">איך זה נבדק</span>
            <p>סקריפט משווה כל ציטוט, מילה במילה, לדף המקור.</p>
            <p><b>170 ציטוטים נבדקו, 170 נמצאו.</b></p>
            <p className="src">scripts/verify-quotes.mjs בריפו. הבדיקה מתעלמת מניקוד, מפיסוק ומסימוני הערות שוליים.</p>
          </div>
          <div className="card">
            <span className="lbl">הסתייגות אחת</span>
            <p>האפליקציה מציגה מסורת. היא אינה עצה רפואית, ואינה פסיקת הלכה.</p>
          </div>
        </aside>
      </div>
      <Sha />
    </>
  );
}
