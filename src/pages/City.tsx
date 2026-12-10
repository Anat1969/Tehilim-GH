import { useMemo, useState } from 'react';
import { Head, Sha, Skyline, usePsalms } from '../ui';
import { BOOKS, CATEGORIES, LENGTHS, PATHS, SEGULOT, bookOf, heb, pathsOf, segulaOf, today } from '../lib/data';
import { getMark, marksOf, useStore } from '../lib/store';

type Filter = { kind: 'path' | 'cat' | 'today' | 'mine'; id: string } | null;

export default function City() {
  const { state } = useStore();
  const psalms = usePsalms();
  const t = today();
  const [f, setF] = useState<Filter>(null);
  const [sel, setSel] = useState<number>(t.from);
  const marks = marksOf(state);
  const lit = useMemo(() => new Set(marks.map((m) => m.n)), [marks.length]);

  const hl = useMemo(() => {
    if (!f) return null;
    if (f.kind === 'path') return new Set(PATHS.find((p) => p.id === f.id)!.chapters);
    if (f.kind === 'cat') return new Set(SEGULOT.filter((s) => s.category === f.id).map((s) => s.n));
    if (f.kind === 'mine') return lit;
    const s = new Set<number>(); for (let n = t.from; n <= t.to; n++) s.add(n); return s;
  }, [f, lit]);
  const tog = (kind: NonNullable<Filter>['kind'], id: string) => setF(f && f.kind === kind && f.id === id ? null : { kind, id });
  const on = (kind: string, id: string) => !!f && f.kind === kind && f.id === id;

  const s = segulaOf(sel), mark = getMark(state, sel), bk = bookOf(sel), paths = pathsOf(sel);
  const cats = CATEGORIES.filter((c) => SEGULOT.some((x) => x.category === c));
  const todayTxt = t.from === t.to ? `פרק ${heb(t.from)}, אותיות ${t.half}` : `פרקים ${heb(t.from)} עד ${heb(t.to)}`;

  return (
    <>
      <Head title={<>היום בעיר: <mark>{todayTxt}</mark></>}
        lead={`כל בית הוא פרק, וגובהו כמספר הפסוקים.\nחמישה רובעים הם חמשת הספרים.\nבית שחור הוא פרק שיש בו פסוק שלך: ${lit.size} מתוך 150.`} />
      <div className="cols">
        <section>
          <div className="chips" style={{ marginBottom: 16 }}>
            <button className="press chip" aria-pressed={!f} onClick={() => setF(null)}>הכול</button>
            <span className="sep" />
            <button className="press chip" aria-pressed={on('today', 'd')} onClick={() => tog('today', 'd')}>היום</button>
            <button className="press chip" aria-pressed={on('mine', 'm')} onClick={() => tog('mine', 'm')}>שלי <span className="num">{lit.size}</span></button>
            <span className="sep" />
            {PATHS.map((p) => <button key={p.id} className="press chip" aria-pressed={on('path', p.id)} onClick={() => tog('path', p.id)} title={p.by}>{p.name} <span className="num">{p.chapters.length}</span></button>)}
          </div>
          <Skyline lit={lit} hl={hl} today={[t.from, t.to]} sel={sel} onPick={setSel} />
          <a className="press pick only-m" href={'#/p/' + sel}>
            <span className="n">{heb(sel)}</span>
            <span className="s">{s?.segula || 'בלי סגולה במקור שנבדק'}</span>
            <span className="go">כניסה לפרק</span>
          </a>
          <p className="src only-m">גוררים אצבע לאורך הבתים כדי לעבור בין הפרקים.</p>
          <div className="legend">
            <span><i style={{ background: '#D9D7CE' }} />פרק שעוד לא נכנסת אליו</span>
            <span><i style={{ background: 'var(--ink)' }} />יש בו פסוק שלך</span>
            <span><i style={{ background: 'var(--accent)' }} />שייך לבחירה למעלה</span>
            <span><i style={{ background: 'var(--marker)', height: 4, verticalAlign: 2 }} />הפרקים של היום, {t.day} בחודש העברי</span>
            <span>הבית השבור: פרק קי״ט, 176 פסוקים, גבוה מהסולם</span>
          </div>
          {cats.length > 0 && (
            <div className="chips" style={{ marginTop: 20 }}>
              <span className="lbl">לפי צורך</span>
              {cats.map((c) => <button key={c} className="press chip" aria-pressed={on('cat', c)} onClick={() => tog('cat', c)}>{c} <span className="num">{SEGULOT.filter((x) => x.category === c).length}</span></button>)}
            </div>
          )}
        </section>
        <aside className="side">
          <div className="card">
            <span className="lbl">{bk.name} · פרק {sel} · {LENGTHS[sel - 1]} פסוקים</span>
            <div className="big">{heb(sel)}</div>
            {s?.segula ? <div className="segula">{s.segula}</div> : <div className="src">לא נמצאה סגולה במקור שנבדק.</div>}
            {psalms && <p className="psalm" style={{ fontSize: 20 }}>{psalms[sel - 1][0]}</p>}
            {mark && psalms && <p><span className="lbl">הפסוק שלך</span><br /><mark>{psalms[sel - 1][mark.v]}</mark></p>}
            {paths.length > 0 && <p className="src">מסלולים: {paths.map((p) => p.name).join(', ')}</p>}
            <div className="chips">
              <a className="press btn main" href={'#/p/' + sel}>כניסה לפרק</a>
              <button className="press btn" disabled={sel <= 1} onClick={() => setSel(sel - 1)} aria-label="הפרק הקודם">הקודם</button>
              <button className="press btn" disabled={sel >= 150} onClick={() => setSel(sel + 1)} aria-label="הפרק הבא">הבא</button>
            </div>
          </div>
          <div className="card">
            <span className="lbl">חמשת הרובעים</span>
            {BOOKS.map((b) => {
              const mine = marks.filter((m) => m.n >= b.from && m.n <= b.to).length, all = b.to - b.from + 1;
              return <div key={b.id} style={{ display: 'grid', gridTemplateColumns: '6.5em 1fr 3.5em', gap: 8, alignItems: 'center' }}>
                <span>{b.name}</span>
                <span className="meter"><span style={{ width: `${(mine / all) * 100}%` }} /></span>
                <span className="num" style={{ fontSize: 13 }}>{mine}/{all}</span>
              </div>;
            })}
          </div>
        </aside>
      </div>
      <Sha />
    </>
  );
}
