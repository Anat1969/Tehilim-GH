import { useState } from 'react';
import { Head, Sha, go, usePsalms } from '../ui';
import { CATEGORIES, SEGULOT, heb } from '../lib/data';

export default function Need({ arg }: { arg: string }) {
  const psalms = usePsalms();
  const [q, setQ] = useState('');
  const cats = CATEGORIES.filter((c) => SEGULOT.some((x) => x.category === c));
  const cat = cats.includes(arg) ? arg : '';
  const known = SEGULOT.filter((s) => s.segula);
  const list = known.filter((s) => (!cat || s.category === cat) && (!q || (s.segula + ' ' + (s.quote ?? '')).includes(q.trim())));
  const top = [...cats].sort((a, b) => known.filter((s) => s.category === b).length - known.filter((s) => s.category === a).length)[0];

  return (
    <>
      <Head title={<>מה את צריכה <mark>עכשיו</mark>?</>}
        lead={`בוחרים צורך, ומקבלים את הפרקים שהמסורת קשרה אליו.\n${top ? `הצורך שהכי הרבה פרקים עונים לו: ${top}, ${known.filter((s) => s.category === top).length} פרקים.` : ''}`} />
      <div className="chips" style={{ marginBottom: 12 }}>
        <button className="press chip" aria-pressed={!cat} onClick={() => go('need')}>הכול <span className="num">{known.length}</span></button>
        <span className="sep" />
        {cats.map((c) => <button key={c} className="press chip" aria-pressed={cat === c} onClick={() => go(cat === c ? 'need' : 'need/' + encodeURIComponent(c))}>{c} <span className="num">{known.filter((s) => s.category === c).length}</span></button>)}
      </div>
      <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="חיפוש במילים של הסגולה, למשל: שינה, דרך, פרנסה" aria-label="חיפוש בסגולות" style={{ maxWidth: 520, marginBottom: 12 }} />
      {!cat && !q.trim() ? (
        <div className="grid4">
          {cats.map((c) => {
            const xs = known.filter((s) => s.category === c);
            return (
              <a key={c} className="card press" href={'#/need/' + encodeURIComponent(c)} style={{ textDecoration: 'none', alignContent: 'start' }}>
                <span className="lbl">{xs.length} פרקים</span>
                <h2>{c}</h2>
                {xs.slice(0, 3).map((x) => <span key={x.n} style={{ fontSize: 15, color: 'var(--ink-2)' }}>{heb(x.n)} · {x.segula}</span>)}
              </a>
            );
          })}
        </div>
      ) : (
        <>
          <p className="src" style={{ marginBottom: 4 }}>{list.length} פרקים. החלוקה לצרכים היא מיון של האפליקציה, לא של המקור.</p>
          <div className="rows two">
            {list.map((s) => (
              <a className="row" key={s.n} href={'#/p/' + s.n}>
                <span className="n">{heb(s.n)}</span>
                <span className="s">{s.segula}</span>
                <span className="t">{psalms ? psalms[s.n - 1][0] : ''}</span>
              </a>
            ))}
          </div>
        </>
      )}
      <Sha />
    </>
  );
}
