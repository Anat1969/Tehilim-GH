// Cloud-first personal layer, no login: every save goes to Supabase at once, the device copy shows immediately,
// and anything that did not reach the cloud is sent again on the next open.
import { useSyncExternalStore } from 'react';

const URL_ = 'https://ktqmwpbzcnzkhjskqisy.supabase.co';
// Publishable key: public by design. Writes pass only through the validated teh_put / teh_del functions.
const KEY: string | undefined = (import.meta.env.VITE_SUPABASE_KEY as string | undefined) ?? 'sb_publishable_IkreG7naPa1h-d4kGp1gpA_sLU4tg5q';
const LS = 'tehilim-state-v1';
const LSQ = 'tehilim-queue-v1';

export type Mark = { v: number; note?: string; at: string };
export type Profile = { name?: string; chapter?: number };
type State = Record<string, unknown>;

let state: State = read(LS, {});
let queue: Record<string, unknown | null> = read(LSQ, {});
type Status = 'נשמר' | 'שומר' | 'נשמר במכשיר, ממתין לענן';
let status = 'נשמר' as Status;
const subs = new Set<() => void>();
let snap: { state: State; status: Status } = { state, status };

function read<T>(k: string, d: T): T { try { return JSON.parse(localStorage.getItem(k) || '') as T; } catch { return d; } }
function emit() {
  localStorage.setItem(LS, JSON.stringify(state));
  localStorage.setItem(LSQ, JSON.stringify(queue));
  snap = { state, status };
  subs.forEach((f) => f());
}

async function rpc(fn: string, body: unknown) {
  if (!KEY) throw new Error('no key');
  const r = await fetch(`${URL_}/rest/v1/rpc/${fn}`, {
    method: 'POST', headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(String(r.status));
}

let flushing = false;
async function flush() {
  if (flushing) return;
  flushing = true;
  try {
    for (const k of Object.keys(queue)) {
      const v = queue[k];
      status = 'שומר'; emit();
      if (v === null) await rpc('teh_del', { p_key: k }); else await rpc('teh_put', { p_key: k, p_value: v });
      if (queue[k] === v) delete queue[k];
    }
    status = 'נשמר';
  } catch { status = 'נשמר במכשיר, ממתין לענן'; }
  flushing = false;
  emit();
  if (status === 'נשמר' && Object.keys(queue).length) flush();
}

export async function pull() {
  if (!KEY) return;
  try {
    const r = await fetch(`${URL_}/rest/v1/teh_state?select=key,value&deleted_at=is.null`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } });
    if (!r.ok) return;
    const rows = (await r.json()) as { key: string; value: unknown }[];
    const next: State = {};
    rows.forEach((x) => { next[x.key] = x.value; });
    Object.entries(queue).forEach(([k, v]) => { if (v === null) delete next[k]; else next[k] = v; });
    state = next;
    emit();
    flush();
  } catch { /* offline: the device copy stays */ }
}

export function put(key: string, value: unknown) { state = { ...state, [key]: value }; queue[key] = value; emit(); flush(); }
export function del(key: string) { const { [key]: _, ...rest } = state; state = rest; queue[key] = null; emit(); flush(); }

export function useStore() {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => snap);
}

export const markKey = (n: number) => `mark:${n}`;
export const letterKey = (l: string) => `letter:${l}`;
export const getMark = (s: State, n: number) => s[markKey(n)] as Mark | undefined;
export const getProfile = (s: State) => (s.profile as Profile | undefined) ?? {};
export const marksOf = (s: State) => Object.entries(s).filter(([k]) => k.startsWith('mark:')).map(([k, v]) => ({ n: +k.slice(5), ...(v as Mark) })).sort((a, b) => a.n - b.n);
export const cloudReady = () => !!KEY;
