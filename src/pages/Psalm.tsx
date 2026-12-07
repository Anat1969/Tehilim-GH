import { useEffect, useState } from 'react';
import { Head, Lines, Lvl, Sha, usePsalms } from '../ui';
import { LENGTHS, MONTH, WEEK, bookOf, heb, hintVerses, pathsOf, segulaOf } from '../lib/data';
import { del, getMark, markKey, put, useStore } from '../lib/store';

export default function Psalm({ n }: { n: number }) {
  const psalms = usePsalms();
  const { state } = useStore();
  const s = segulaOf(n), mark = getMark(state, n), bk = bookOf(n), paths = pathsOf(n);
  const [note, setNote] = useState(mark?.note ?? '');
  useEffect(() => { setNote(mark?.note ?? ''); }, [n, mark?.note]);
  const verses = psalms?.[n - 1] ?? [];
  const hints = hintVerses(verses, s?.category);
  const week = WEEK.find((w) => n >= w.from && n <= w.to)!;
  const mday = MONTH.findIndex(([a, b]) => n >= a && n <= b) + 1;
  const song = WEEK.find((w) => w.song === n);

  type Ai = { thread: string; verse: number; verse_why: string; practice: string; question: string };
  const aiKey = 'tehilim-ai-' + n;
  const [ai, setAi] = useState<Ai | null>(null);
  const [aiState, setAiState] = useState<'' | 'wait' | 'err'>('');
  useEffect(() => { try { setAi(JSON.parse(localStorage.getItem(aiKey) || 'null')); } catch { setAi(null); } setAiState(''); }, [n]);
  const ask = async () => {
    setAiState('wait');
    try {
      const r = await fetch('https://ktqmwpbzcnzkhjskqisy.supabase.co/functions/v1/tehilim-ai', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ n, verses, segula: s?.segula, mine: mark ? mark.v + 1 : undefined }),
      });
      const j = await r.json();
      if (!r.ok || !j.thread) throw new Error(j.error);
      localStorage.setItem(aiKey, JSON.stringify(j)); setAi(j); setAiState('');
    } catch { setAiState('err'); }
  };

  const pick = (v: number) => (mark?.v === v ? del(markKey(n)) : put(markKey(n), { v, note: mark?.note ?? '', at: new Date().toISOString() }));
  const saveNote = () => { if (mark && note !== (mark.note ?? '')) put(markKey(n), { ...mark, note: note.slice(0, 600) }); };

  return (
    <>
      <Head crumbs={[['העיר', 'city'], [bk.name, 'city'], [`פרק ${heb(n)}`, 'p/' + n]]}
        title={<>פרק {heb(n)}{s?.segula ? <>: <mark>{s.segula}</mark></> : null}</>} />
      <div className="cols">
        <section>
          <div className="psalm">
            {verses.map((v, i) => (
              <button key={i} className={`v ${mark?.v === i ? 'mine' : ''} ${hints.includes(i) ? 'hint' : ''}`} aria-pressed={mark?.v === i} onClick={() => pick(i)}
                title={mark?.v === i ? 'הפסוק שלך. לחיצה מבטלת' : 'לחיצה בוחרת בפסוק הזה כפסוק שלך'}>
                <span className="vn">{heb(i + 1)}</span>{v}
              </button>
            ))}
          </div>
          <div className="pn noprint">
            {n > 1 ? <a className="press btn" href={'#/p/' + (n - 1)}>פרק {heb(n - 1)}</a> : <span />}
            {n < 150 ? <a className="press btn" href={'#/p/' + (n + 1)}>פרק {heb(n + 1)}</a> : <span />}
          </div>
        </section>
        <aside className="side">
          <div className="card">
            <span className="lbl">הסגולה, כפי שהיא במקור</span>
            {s?.segula ? (
              <>
                {s.quote && <p className="quote">{s.quote}</p>}
                <p className="src"><Lvl k="עובדה" />כך כתוב במקור: {s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.source}</a> : s.source}. שהסגולה פועלת, זו אמונה ומסורת, לא עובדה.</p>
                {s.alt?.map((a, i) => <p className="src" key={i}>מקור נוסף, {a.source}: {a.segula}</p>)}
              </>
            ) : <p className="src">במקור שנבדק לא נמצאה סגולה לפרק הזה, ולכן לא נכתבה כאן אחת.</p>}
          </div>
          <div className="card">
            <span className="lbl">איך הופכים את הפרק לשלך</span>
            <div className="steps">
              <div className="done"><span>קוראים את הצורך שהמסורת קשרה לפרק.</span></div>
              <div><span>קוראים את הפרק בקול, לאט.</span></div>
              <div className={mark ? 'done' : ''}><span>לוחצים על <b>פסוק אחד</b> שנושא בעינייך את הסגולה.</span></div>
              <div className={mark?.note ? 'done' : ''}><span>כותבים שורה: למה דווקא הוא.</span></div>
            </div>
            {hints.length > 0 && !mark && <p className="src"><Lvl k="מחושב" />רמז: בפסוקים {hints.slice(0, 6).map((i) => heb(i + 1)).join(', ')} יש מילה קרובה לצורך "{s?.category}". מספר הפסוק שלהם צבוע בכחול. הבחירה שלך.</p>}
            {mark && psalms && (
              <>
                <p><mark>{verses[mark.v]}</mark></p>
                <textarea value={note} onChange={(e) => setNote(e.target.value)} onBlur={saveNote} placeholder="למה הפסוק הזה. שורה אחת מספיקה." aria-label="הערה על הפסוק שלי" maxLength={600} />
                <p className="src">נשמר לבד בענן כשיוצאים מהשדה.</p>
              </>
            )}
          </div>
          {s?.segula && verses.length > 1 && (
            <div className="card">
              <span className="lbl">חברותא: החוט בין הסגולה לפרק</span>
              {!ai && <>
                <p style={{ fontSize: 16 }}>שותף לימוד קורא את הפרק מול הסגולה, ומציע איפה הן נפגשות.</p>
                <button className="press btn" onClick={ask} disabled={aiState === 'wait'}>{aiState === 'wait' ? 'קורא את הפרק' : 'מה הקשר בין הסגולה לפרק'}</button>
                {aiState === 'err' && <p className="src">לא הצליח הפעם. אפשר לנסות שוב בעוד דקה.</p>}
              </>}
              {ai && <>
                <Lines t={ai.thread} />
                <p><button className="press chip" onClick={() => document.querySelectorAll('.psalm .v')[ai.verse - 1]?.scrollIntoView({ block: 'center', behavior: 'smooth' })}>פסוק {heb(ai.verse)}</button></p>
                <Lines t={ai.verse_why} />
                <span className="lbl">תרגיל</span><Lines t={ai.practice} />
                <span className="lbl">שאלה אלייך</span><Lines t={ai.question} />
                <p className="src"><Lvl k="פרשנות" />נכתב בידי בינה מלאכותית מתוך נוסח הפרק בלבד. זו הצעה לקריאה, לא מקור. <button className="press chip" onClick={ask} disabled={aiState === 'wait'}>{aiState === 'wait' ? 'קורא שוב' : 'קריאה אחרת'}</button></p>
              </>}
            </div>
          )}
          <div className="card">
            <span className="lbl">איפה הפרק בעיר</span>
            <p>{bk.name}, {LENGTHS[n - 1]} פסוקים.</p>
            <p>בחלוקה השבועית: <b>יום {week.day}</b>. בחלוקה החודשית: <b>{mday} בחודש</b>.</p>
            {song && <p>שיר של יום: <b>יום {song.day}</b>.</p>}
            {paths.length > 0 && <p>מסלולים: {paths.map((p) => p.name).join(', ')}.</p>}
          </div>
        </aside>
      </div>
      <Sha />
    </>
  );
}
