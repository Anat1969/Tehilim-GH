import { useEffect, useState } from 'react';
import { Head, Lvl, Sha, usePsalms } from '../ui';
import { heb, nameLetters, segulaOf, versesOfLetter } from '../lib/data';
import { del, getProfile, letterKey, marksOf, put, useStore } from '../lib/store';

export default function Mine() {
  const psalms = usePsalms();
  const { state } = useStore();
  const prof = getProfile(state);
  const marks = marksOf(state);
  const [name, setName] = useState(prof.name ?? '');
  const [age, setAge] = useState(prof.chapter ? String(prof.chapter - 1) : '');
  const [open, setOpen] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => { setName(prof.name ?? ''); setAge(prof.chapter ? String(prof.chapter - 1) : ''); }, [prof.name, prof.chapter]);

  const letters = nameLetters(name);
  const p119 = psalms?.[118];
  const saveProfile = () => {
    const a = parseInt(age, 10);
    const chapter = a >= 0 && a < 150 ? a + 1 : undefined;
    if ((prof.name ?? '') !== name.trim() || prof.chapter !== chapter) put('profile', { name: name.trim().slice(0, 40), ...(chapter ? { chapter } : {}) });
  };
  const chosen = (l: string) => (state[letterKey(l)] as { v: number } | undefined)?.v;
  const myText = () => [
    ...(letters.length && p119 ? [`השם ${name} בפרק קי״ט:`, ...letters.map((l) => { const v = chosen(l) ?? versesOfLetter(l)[0]; return `${l}: ${p119[v]}`; }), ''] : []),
    ...marks.map((m) => `פרק ${heb(m.n)}, פסוק ${heb(m.v + 1)}: ${psalms?.[m.n - 1][m.v] ?? ''}${m.note ? `\n${m.note}` : ''}`),
  ].join('\n');
  const copy = async () => { try { await navigator.clipboard.writeText(myText()); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ } };

  return (
    <>
      <Head title={marks.length ? <><mark>{marks.length} פסוקים</mark> כבר שלך</> : <>הספר שלך עוד <mark>ריק</mark>. מתחילים מהשם.</>}
        lead={`מה שבוחרים בעצמנו נשאר בזיכרון יותר ממה שקוראים.\nכאן נאסף כל מה שבחרת: האותיות של השם, הפרק של השנה, והפסוק שלך מכל פרק.`} />
      <div className="cols">
        <section style={{ display: 'grid', gap: 24 }}>
          <div style={{ display: 'grid', gap: 10 }}>
            <h2>השם שלך בפרק קי״ט</h2>
            <p className="src"><Lvl k="מנהג" />בפרק קי״ט שמונה פסוקים לכל אות. באזכרות נוהגים לקרוא את האותיות של שם הנפטר. כאן המנהג פונה אל החיים: האותיות של השם שלך, ופסוק אחד שבוחרים לכל אות.</p>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} onBlur={saveProfile} placeholder="השם שלך, בעברית" aria-label="השם שלך" style={{ maxWidth: 320 }} maxLength={40} />
            {p119 && letters.map((l, i) => {
              const vs = versesOfLetter(l), c = chosen(l);
              const lq = segulaOf(119)?.letters?.find((x) => x.letter === l)?.quote;
              return (
                <div key={i} className="card" style={{ gridTemplateColumns: '48px minmax(0,1fr)', alignItems: 'start' }}>
                  <div className="big" style={{ fontSize: 44 }}>{l}</div>
                  <div className="psalm" style={{ fontSize: 20 }}>
                    {(open === i ? vs : [c ?? vs[0]]).map((v) => (
                      <button key={v} className={`v ${c === v ? 'mine' : ''}`} aria-pressed={c === v}
                        onClick={() => { if (open !== i) { setOpen(i); return; } if (c === v) del(letterKey(l)); else put(letterKey(l), { v }); setOpen(null); }}>
                        <span className="vn">{heb(v + 1)}</span>{p119[v]}
                      </button>
                    ))}
                    {lq && <p className="src" style={{ fontFamily: 'var(--body)' }}>הסגולה של האות בשימוש תהילים: {lq}</p>}
                    {open !== i && <button className="press chip" style={{ marginTop: 6, fontFamily: 'var(--body)' }} onClick={() => setOpen(i)}>{c === undefined ? 'שמונת הפסוקים של האות, לבחירה' : 'החלפה'}</button>}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            <h2>הפסוקים שבחרת</h2>
            {marks.length === 0 && <p className="src">עוד לא בחרת פסוק. נכנסים לפרק, ולוחצים על הפסוק שנושא בעינייך את הסגולה.</p>}
            <div className="rows">
              {marks.map((m) => (
                <a className="row" key={m.n} href={'#/p/' + m.n} style={{ gridTemplateColumns: '56px minmax(0,1fr)' }}>
                  <span className="n">{heb(m.n)}</span>
                  <span>
                    <span className="psalm" style={{ fontSize: 20, display: 'block' }}>{psalms?.[m.n - 1][m.v]}</span>
                    <span className="src">{segulaOf(m.n)?.segula}{m.note ? ` · ${m.note}` : ''}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <aside className="side">
          <div className="card">
            <span className="lbl">הפרק של השנה שלך</span>
            <p className="src"><Lvl k="מנהג" />מסורת חב״ד, שמיוחסת לבעל שם טוב: לומר בכל יום את הפרק של שנת החיים הנוכחית. מי שמלאו לה 40 נמצאת בשנתה ה-41, ואומרת את פרק מ״א.</p>
            <input type="number" min={0} max={149} value={age} onChange={(e) => setAge(e.target.value)} onBlur={saveProfile} placeholder="כמה שנים מלאו לך" aria-label="הגיל שלך" />
            {prof.chapter && <>
              <div className="big">{heb(prof.chapter)}</div>
              {segulaOf(prof.chapter)?.segula && <div className="segula" style={{ fontSize: 20 }}>{segulaOf(prof.chapter)!.segula}</div>}
              {psalms && <p className="psalm" style={{ fontSize: 19 }}>{psalms[prof.chapter - 1][0]}</p>}
              <a className="press btn main" href={'#/p/' + prof.chapter}>כניסה לפרק שלך</a>
              <p className="src">נשמר רק מספר הפרק, לא הגיל ולא שנת הלידה.</p>
            </>}
          </div>
          <div className="card">
            <span className="lbl">המדד</span>
            <div className="stat"><span className="num">{marks.length}<span style={{ fontSize: 18, color: 'var(--mute)' }}> / 150</span></span><span>פרקים שיש בהם פסוק שלך</span></div>
            <p className="src">המספר סופר בחירות, לא הבנה. הוא סימן לדרך, לא ציון.</p>
            <button className="press btn" onClick={copy} disabled={!marks.length && !letters.length}>{copied ? 'הועתק' : 'העתקת הספר שלי'}</button>
          </div>
        </aside>
      </div>
      <Sha />
    </>
  );
}
