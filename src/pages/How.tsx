import { Head, Lines, Lvl, Sha, Level } from '../ui';
import { SEGULOT } from '../lib/data';

const ROWS: { k: Level; title: string; text: string; src?: [string, string] }[] = [
  { k: 'עובדה', title: 'יש ספר, והוא מוסר שימוש לכל פרק', text: '"שימוש תהילים" מפרט איך להשתמש בכל פרק, לרפואה, להגנה ולהצלחה.\nהוא מיוחס לרב האי גאון, אבל הייחוס **כנראה אינו נכון**.\nהדפוס הראשון: סביונטה, 1551.', src: ['ויקיטקסט, שמוש תהלים', 'https://he.wikisource.org/wiki/שמוש_תהלים'] },
  { k: 'עובדה', title: 'התלמוד מבחין: להגן מותר, להתרפא אסור', text: 'מזמור צ״א נקרא בתלמוד "שיר של פגעים".\nרבי יהושע בן לוי אמר פסוקים לפני השינה, אף שאמר "אסור להתרפאות בדברי תורה".\nהתשובה של התלמוד: **"להגן שאני"**.', src: ['בבלי, שבועות טו ע״ב', 'https://www.sefaria.org/Shevuot.15b'] },
  { k: 'עובדה', title: 'הרמב״ם מתנגד בחריפות', text: 'מי שלוחש פסוק על מכה עושה, בלשונו, "דברי תורה רפואת גוף, ואינן אלא **רפואת נפשות**".\nכך נפסק גם בשולחן ערוך, יורה דעה קעט.', src: ['משנה תורה, עבודה זרה יא, יב', 'https://www.sefaria.org/Mishneh_Torah,_Foreign_Worship_and_Customs_of_the_Nations.11.12'] },
  { k: 'פרשנות', title: 'הסגולה צומחת מתוך מילות הפרק', text: 'ברוב הפרקים אפשר למצוא פסוק שאומר את הצורך במפורש.\nפרק קכ״א נקשר ליוצא יחידי בלילה, ובו כתוב **"יִשְׁמׇר צֵאתְךָ וּבוֹאֶךָ"**.\nלכן הצעד המרכזי כאן הוא למצוא את הפסוק הזה בעצמך.' },
  { k: 'פרשנות', title: 'שתי מסורות, ושתיהן על השולחן', text: 'מסורת אחת רואה באמירה כוח שפועל מעצמו.\nמסורת שנייה, של הרמב״ם, רואה בפרק **רפואת נפש**: הוא משנה את האומר, לא את העולם.\nהאפליקציה מציגה את הראשונה כמסורת, ובנויה לפי השנייה.' },
  { k: 'השערה', title: 'למה אמירה חוזרת משנה משהו באדם', text: 'מחקר בפסיכולוגיה מצא שמתן שם לרגש מחליש את עוצמתו (Lieberman ואחרים, 2007).\nמחקר אחר מצא שדקלום קצוב מאט את הנשימה (Bernardi ואחרים, 2001).\nשני המחקרים לא נעשו על תהילים. **ההחלה על תהילים היא השערה.**' },
  { k: 'השערה', title: 'למה פסוק שבחרת נשאר, ופסוק שקראת נשכח', text: 'מה שאדם מייצר בעצמו נזכר טוב ממה שקרא (Slamecka ו-Graf, 1978).\nמה שנקשר ל"אני" נזכר טוב יותר (Rogers ואחרים, 1977).\nמכאן השיטה: **בוחרים פסוק, וכותבים למה**.' },
  { k: 'דמיון', title: 'הספר כעיר שגרים בה', text: 'מאה וחמישים בתים, חמישה רובעים.\nתייר מכיר את הכתובות. תושב מכיר את האור בחלון.\nכל פסוק שבחרת הוא **חלון שנדלק**.' },
];

export default function How() {
  const cats = new Map<string, number>();
  SEGULOT.forEach((s) => { if (s.category) cats.set(s.category, (cats.get(s.category) ?? 0) + 1); });
  const sorted = [...cats.entries()].sort((a, b) => b[1] - a[1]);
  const max = sorted[0]?.[1] ?? 1;
  const top3 = sorted.slice(0, 3).reduce((a, [, n]) => a + n, 0);
  return (
    <>
      <Head title={<>הרמב״ם קרא לזה <mark>רפואת נפשות</mark></>}
        lead={`איך סגולה פועלת? התשובה תלויה במי ששואלים.\nכאן היא מפורקת לארבע רמות ידע, וכל שורה מסומנת: מה ידוע, מה פרשנות, מה השערה ומה דמיון.`} />
      <div className="cols">
        <section className="rows">
          {ROWS.map((r, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '64px minmax(0,1fr)', gap: 12, padding: '14px 0', boxShadow: 'inset 0 -1px 0 var(--rule)' }}>
              <div><Lvl k={r.k} /></div>
              <div style={{ display: 'grid', gap: 4 }}>
                <h3>{r.title}</h3>
                <Lines t={r.text} />
                {r.src && <p className="src">מקור: <a href={r.src[1]} target="_blank" rel="noreferrer">{r.src[0]}</a></p>}
              </div>
            </div>
          ))}
        </section>
        <aside className="side">
          <div className="card">
            <span className="lbl">מה ביקשו מהתהילים</span>
            <h3>{top3} מתוך {SEGULOT.filter((s) => s.segula).length} הסגולות: {sorted.slice(0, 3).map(([c]) => c).join(', ')}</h3>
            {sorted.map(([c, n]) => (
              <a key={c} href={'#/need/' + encodeURIComponent(c)} style={{ display: 'grid', gridTemplateColumns: '7.5em 1fr 2em', gap: 8, alignItems: 'center', textDecoration: 'none', fontSize: 15 }}>
                <span>{c}</span>
                <span className="meter"><span style={{ width: `${(n / max) * 100}%` }} /></span>
                <span className="num" style={{ fontSize: 13 }}>{n}</span>
              </a>
            ))}
            <p className="src"><Lvl k="מחושב" />המיון לצרכים נעשה באפליקציה, לא במקור. הוא מראה ממה פחדו ומה ביקשו, לא מה נכון.</p>
          </div>
          <div className="card">
            <span className="lbl">המילה עצמה</span>
            <p className="quote">וִהְיִיתֶם לִי סְגֻלָּה מִכׇּל הָעַמִּים</p>
            <Lines className="src" t={`שמות יט, ה. במקרא "סגולה" היא אוצר יקר ששמור לבעליו.\nהמשמעות של תרופה או כוח מיוחד מאוחרת יותר.`} />
          </div>
        </aside>
      </div>
      <Sha />
    </>
  );
}
