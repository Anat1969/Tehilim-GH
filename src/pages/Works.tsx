import { Head, Lines, Sha } from '../ui';
import { WORKS } from '../data/works';

export default function Works({ id }: { id?: string }) {
  const w = WORKS.find((x) => x.id === id);
  if (!w) {
    return (
      <>
        <Head title={<>ארבע דרכים לחשוב על <mark>אותו חומר</mark></>}
          lead={`כתבה חוקרת, מאמר מכריע, מסה מערערת, יצירה מדמיינת.\nכל אחת נולדה מהקודמת, וכל אחת מסמנת מה בה עובדה ומה לא.`} />
        <div className="grid4">
          {WORKS.map((x) => (
            <a key={x.id} href={'#/works/' + x.id} className="card press" style={{ alignContent: 'start', textDecoration: 'none', minHeight: 260 }}>
              <span className="lbl">{x.kind} · {x.how}</span>
              <h2>{x.title}</h2>
              <p style={{ fontSize: 16, color: 'var(--ink-2)' }}>{x.sub}</p>
            </a>
          ))}
        </div>
        <p className="src" style={{ marginTop: 16 }}>כרגע יצירה אחת מכל סוג. היעד הוא שלוש מכל סוג.</p>
        <Sha />
      </>
    );
  }
  const from = WORKS.find((x) => x.id === w.derivedFrom), next = WORKS.find((x) => x.derivedFrom === w.id);
  return (
    <>
      <Head crumbs={[['יצירות', 'works'], [w.kind, 'works/' + w.id]]} title={w.title} lead={w.sub} />
      <div className="cols">
        <article className="sheet">
          <span className="lbl">{w.kind} · {w.how}</span>
          {w.blocks.map(([t, x], i) =>
            t === 'h' ? <h3 key={i} style={{ marginTop: 8 }}>{x}</h3>
            : t === 'q' ? <blockquote key={i}>{x}</blockquote>
            : t === 'haiku' ? <Lines key={i} t={x} className="haiku" />
            : t === 'src' ? <p key={i} className="src" style={{ borderTop: '1px solid var(--rule)', paddingTop: 12 }}>{x}</p>
            : <Lines key={i} t={x} />)}
        </article>
        <aside className="side noprint">
          <div className="card">
            <span className="lbl">השרשרת</span>
            {from && <p>נולדה מתוך: <a href={'#/works/' + from.id}><b>{from.kind}</b>, {from.title}</a></p>}
            {next && <p>ממנה נולדה: <a href={'#/works/' + next.id}><b>{next.kind}</b>, {next.title}</a></p>}
            <button className="press btn" onClick={() => print()}>הדפסה או שמירה כקובץ</button>
          </div>
        </aside>
      </div>
      <Sha />
    </>
  );
}
