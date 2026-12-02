import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import App from './App.tsx';
import './index.css';

const root = createRoot(document.getElementById('root')!);
flushSync(() => root.render(<App />));

const sectionId = window.location.hash.slice(1);
if (sectionId) document.getElementById(sectionId)?.scrollIntoView();
