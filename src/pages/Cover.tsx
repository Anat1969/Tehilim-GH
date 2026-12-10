import { Skyline } from '../ui';
import { marksOf, useStore } from '../lib/store';
import { today } from '../lib/data';

export default function Cover() {
  const { state } = useStore();
  const lit = new Set(marksOf(state).map((m) => m.n));
  const t = today();
  return (
    <app-cover src="/cover.json">
      <div slot="art" style={{ display: 'grid', alignContent: 'end', padding: 'clamp(12px, 2vw, 28px)', paddingBottom: 'max(14px, 2vw)', background: '#fff' }}>
        <Skyline rise lit={lit} today={[t.from, t.to]} height="min(58vh, 520px)" />
      </div>
    </app-cover>
  );
}
