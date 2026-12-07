import { Head, Lines, Sha } from '../ui';
import { SEGULOT, today, heb } from '../lib/data';
import { marksOf, useStore } from '../lib/store';

const PAGES: [string, string, string, string][] = [
  ['', 'כריכה', 'רגש', 'קו הרקיע של הספר: 150 בתים, והאור בבתים שכבר שלך.'],
  ['city', 'העיר', 'שכל', 'מפת 150 הפרקים: רובעים, מסלולים, והפרקים של היום.'],
  ['need', 'הצורך', 'שכל', 'מהצורך אל הפרק: מה המסורת קשרה לכל דבר.'],
  ['mine', 'שלי', 'שכל', 'השם שלך בפרק קי״ט, הפרק של השנה, והפסוקים שבחרת.'],
  ['how', 'המנגנון', 'רוח', 'איך סגולה פועלת, בארבע רמות: עובדה, פרשנות, השערה ודמיון.'],
  ['works', 'יצירות', 'יצר', 'כתבה, מאמר, מסה ויצירה שנולדו מהחומר.'],
  ['sources', 'מקורות', 'אמון', 'מאיפה כל דבר, מה נבדק ומה לא.'],
];

export default function Open() {
  const { state } = useStore();
  const n = marksOf(state).length;
  const known = SEGULOT.filter((s) => s.segula).length;
  const t = today();
  return (
    <>
      <Head title={<>סגולה היא לא קסם. היא <mark>כתובת</mark>.</>}
        lead={`לכל צורך המסורת נתנה פרק, כמו כתובת בעיר.\nאבל כתובת שלא גרים בה נשארת שם של רחוב.\nהאפליקציה הזו בנויה כדי שתגורי בספר: פרק אחרי פרק, פסוק אחד שהוא שלך.`} />
      <div className="cols">
        <section style={{ display: 'grid', gap: 24 }}>
          <div className="grid4">
            <div className="stat"><span className="num">150</span><span>פרקים, חמישה ספרים</span></div>
            <div className="stat"><span className="num">2,527</span><span>פסוקים בנוסח המסורה</span></div>
            <div className="stat"><span className="num">{known}</span><span>פרקים עם סגולה ממקור שנבדק</span></div>
            <div className="stat"><span className="num">{n}</span><span>פרקים שיש בהם פסוק שלך</span></div>
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            <h2>השיטה: מהצורך אל הפה, בארבעה צעדים</h2>
            <div className="grid4">
              {[['צורך', 'מה חסר לי עכשיו. המסורת מיינה את הצרכים: שמירה, רפואה, פרנסה, דרך.'],
                ['פרק', 'הכתובת. לכל צורך פרק, ולפעמים כמה. זה מה שספרי הסגולות מוסרים.'],
                ['פסוק', 'המפתח. בתוך הפרק יש פסוק אחד שאומר את הצורך במילים שלך. אותו בוחרים.'],
                ['פה', 'האמירה. בקול, לאט, שוב. כך הפסוק עובר מהדף אל הזיכרון.']].map(([a, b], i) => (
                <div className="card" key={a}><span className="lbl">{i + 1}</span><h3>{a}</h3><p style={{ fontSize: 16 }}>{b}</p></div>
              ))}
            </div>
            <Lines className="src" t={`שלושת הצעדים הראשונים הם ידע: אפשר ללמוד אותם.\nהצעד הרביעי הוא תרגול: רק הוא הופך את הספר לחלק ממך.`} />
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <h2>כל דף והתפקיד שלו</h2>
            <div className="rows">
              {PAGES.map(([h, name, to, what]) => (
                <a className="row" key={name} href={'#/' + h} style={{ gridTemplateColumns: '90px 56px minmax(0,1fr)' }}>
                  <span className="s">{name}</span><span className="lbl">{to}</span><span>{what}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <aside className="side">
          <div className="card">
            <span className="lbl">מתחילים מכאן, היום</span>
            <div className="segula">{t.from === t.to ? `פרק ${heb(t.from)}` : `פרקים ${heb(t.from)} עד ${heb(t.to)}`}</div>
            <p>אלה הפרקים של <b>{t.day} בחודש</b> העברי, לפי החלוקה החודשית.</p>
            <p>שיר של יום {t.weekday}: <a href={'#/p/' + t.song}><b>פרק {heb(t.song)}</b></a>.</p>
            <a className="press btn main" href={'#/p/' + t.from}>כניסה לפרק {heb(t.from)}</a>
          </div>
          <div className="card">
            <span className="lbl">השראה: עיר</span>
            <p className="quote">עיר מכירים בהליכה, לא במפה.</p>
            <Lines className="src" t={`קווין לינץ' (Kevin Lynch, The Image of the City, 1960) הראה שאנשים זוכרים עיר דרך חמישה דברים: מסלולים, גבולות, רובעים, צמתים וציוני דרך.\nכך בנויה כאן מפת הספר: חמישה רובעים, מסלולים שחוצים אותם, וציוני דרך שכולם מכירים.`} />
          </div>
        </aside>
      </div>
      <Sha />
    </>
  );
}
