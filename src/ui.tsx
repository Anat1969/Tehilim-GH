import { ReactNode, useEffect, useState } from 'react';
import { BOOKS, LENGTHS, heb, loadPsalms } from './lib/data';

export const go = (path: string) => { location.hash = '#/' + path; };

export function useHash() {
  const [h, setH] = useState(() => location.hash.replace(/^#\/?/, ''));
  useEffect(() => {
    const f = () => { setH(location.hash.replace(/^#\/?/, '')); };
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  return h;
}

export function usePsalms() {
  const [p, setP] = useState<string[][] | null>(null);
  useEffect(() => { loadPsalms().then(setP); }, []);
  return p;
}

const LV = { 'עובדה': 'fact', 'פרשנות': 'read', 'השערה': 'guess', 'דמיון': 'dream', 'מחושב': 'read', 'מנהג': 'read' } as const;
export type Level = keyof typeof LV;
export const Lvl = ({ k }: { k: Level }) => <span className={`lvl ${LV[k]}`}>{k}</span>;

/** Every sentence on its own line. */
export const Lines = ({ t, className }: { t: string; className?: string }) => (
  <p className={`lines ${className ?? ''}`}>{t.split('\n').map((s, i) => <span key={i}>{mk(s)}</span>)}</p>
);
/** **word** becomes a marker highlight. */
export function mk(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*)/).map((x, i) => (x.startsWith('**') ? <mark key={i}>{x.slice(2, -2)}</mark> : x));
}

export function Head({ crumbs, title, lead, children }: { crumbs?: [string, string][]; title: ReactNode; lead?: string; children?: ReactNode }) {
  return (
    <header className="head">
      {crumbs && <nav className="crumbs">{crumbs.map(([t, h], i) => <span key={i}>{i > 0 && ' / '}<a href={'#/' + h}>{t}</a></span>)}</nav>}
      <h1>{title}</h1>
      {lead && <Lines t={lead} className="lead" />}
      {children}
    </header>
  );
}

type SkyProps = {
  lit?: Set<number>; hl?: Set<number> | null; today?: [number, number]; sel?: number | null;
  onPick?: (n: number) => void; rise?: boolean; height?: string;
};
const CAP = 80;
/** The skyline: one house per chapter, height = number of verses, five districts = five books. */
export function Skyline({ lit, hl, today, sel, onPick, rise, height }: SkyProps) {
  return (
    <div>
      <div className={`sky ${rise ? 'rise' : ''}`} style={height ? ({ ['--sky-h' as string]: height }) : undefined} role="group" aria-label="150 פרקי תהילים, גובה כל בית לפי מספר הפסוקים"
        onPointerMove={onPick ? (e) => { if (e.pointerType === 'mouse') return; const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null; const n = Number(el?.dataset?.n); if (n && n !== sel) onPick(n); } : undefined}>
        {BOOKS.map((bk) => (
          <div className="book" key={bk.id} data-name={`${bk.name} · ${heb(bk.from)} עד ${heb(bk.to)}`} style={{ flex: bk.to - bk.from + 1 }}>
            {Array.from({ length: bk.to - bk.from + 1 }, (_, i) => {
              const n = bk.from + i, len = LENGTHS[n - 1];
              const cls = ['b', lit?.has(n) && 'lit', hl?.has(n) && 'hl', hl && !hl.has(n) && 'dim', today && n >= today[0] && n <= today[1] && 'today', sel === n && 'sel', len > CAP && 'tall'].filter(Boolean).join(' ');
              return (
                <button key={n} data-n={n} className={cls} title={`פרק ${heb(n)} · ${len} פסוקים`} aria-label={`פרק ${n}, ${len} פסוקים`}
                  style={{ height: `${Math.max(4, (Math.min(len, CAP) / CAP) * 100)}%`, animationDelay: rise ? `${n * 6}ms` : undefined }}
                  onClick={() => (onPick ? onPick(n) : go('p/' + n))} />
              );
            })}
          </div>
        ))}
      </div>
      <div className="skybase">{BOOKS.map((bk) => <div key={bk.id} style={{ flex: bk.to - bk.from + 1 }}>{bk.name} · {heb(bk.from)} עד {heb(bk.to)}</div>)}</div>
    </div>
  );
}

export const Sha = () => <div className="foot"><span>גרסה {__SHA__}</span><span>נוסח: מקרא על פי המסורה, דרך ספריא</span></div>;
