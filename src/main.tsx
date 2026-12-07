import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import { pull } from './lib/store';

pull();
if ('serviceWorker' in navigator && location.hostname !== 'localhost') navigator.serviceWorker.register('/sw.js').catch(() => {});
createRoot(document.getElementById('root')!).render(<App />);
