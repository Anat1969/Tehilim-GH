import { useEffect, useRef } from 'react';
import { useHash } from './ui';
import { useStore } from './lib/store';
import Cover from './pages/Cover';
import Open from './pages/Open';
import City from './pages/City';
import Need from './pages/Need';
import Mine from './pages/Mine';
import How from './pages/How';
import Works from './pages/Works';
import Sources from './pages/Sources';
import Psalm from './pages/Psalm';

const NAV: [string, string][] = [['open', 'פתיחה'], ['city', 'העיר'], ['need', 'הצורך'], ['mine', 'שלי'], ['how', 'המנגנון'], ['works', 'יצירות'], ['sources', 'מקורות']];
const CHAT = 'https://claude.ai/code/session_018qeN19FYb9hEordKDUpoHd';

export default function App() {
  const h = useHash();
  const { status } = useStore();
  const menu = useRef<HTMLElement>(null);
  const [route, arg] = h.split('/');
  useEffect(() => { window.scrollTo(0, 0); }, [h]);
  useEffect(() => { if (menu.current) (menu.current as unknown as { status: string }).status = status; }, [status]);

  let page;
  if (route === 'open') page = <Open />;
  else if (route === 'city') page = <City />;
  else if (route === 'need') page = <Need arg={arg ? decodeURIComponent(arg) : ''} />;
  else if (route === 'mine') page = <Mine />;
  else if (route === 'how') page = <How />;
  else if (route === 'works') page = <Works id={arg} />;
  else if (route === 'sources') page = <Sources />;
  else if (route === 'p' && +arg >= 1 && +arg <= 150) page = <Psalm n={+arg} />;
  else page = <Cover />;

  return (
    <>
      <header className="bar">
        <a className="brand" href="#/" aria-label="תהילים, אל הכריכה"><img src="/icon.svg" alt="" /><span>תהילים</span></a>
        <nav className="nav" aria-label="ניווט">
          {NAV.map(([k, t]) => <a key={k} href={'#/' + k} aria-current={route === k || (k === 'city' && route === 'p') ? 'page' : undefined}>{t}</a>)}
        </nav>
        <ai-menu ref={menu} chat={CHAT}></ai-menu>
      </header>
      <main className="page" key={h}>{page}</main>
    </>
  );
}
