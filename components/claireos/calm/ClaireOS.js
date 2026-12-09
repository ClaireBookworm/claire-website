import { useEffect, useState } from 'react';
import Desktop from './Desktop';
import PhoneOS from './PhoneOS';

// The persistent OS shell. Mounted once in _app for every ClaireOS route, so
// moving between /, /writing, /posts/…, /notes, /gallery keeps your windows,
// worm and lock state — the route only decides which window is in front.

const LIGHT_KEY = 'claireos-light';
const WALL = '#0b1530'; // shown for a frame before we know phone vs desktop

export default function ClaireOS({ os, route, path }) {
  const [mode, setMode] = useState(null); // decided on the client
  const [light, setLightState] = useState(false); // light mode (View menu); dark is the default
  const [data, setData] = useState(os);

  useEffect(() => { if (os) setData(os); }, [os]);

  // the page behind the OS is navy too: iOS Safari tints its top and bottom bars
  // from what it sees at the edges, and the site css paints body blue/black
  useEffect(() => {
    // and no pull-to-refresh / rubber-banding: it's an OS, not a page
    const el = [document.documentElement, document.body];
    const prev = el.map((e) => [e.style.backgroundColor, e.style.overscrollBehavior]);
    el.forEach((e) => { e.style.backgroundColor = WALL; e.style.overscrollBehavior = 'none'; });
    return () => el.forEach((e, i) => { [e.style.backgroundColor, e.style.overscrollBehavior] = prev[i]; });
  }, []);

  useEffect(() => {
    // phones in landscape are wide but short: they get the phone ui too
    const touch = () => { try { return window.matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } };
    const pick = () => setMode(window.innerWidth < 760 || (window.innerHeight < 500 && touch()) ? 'phone' : 'desktop');
    pick();
    try { setLightState(window.localStorage.getItem(LIGHT_KEY) === '1'); } catch (e) { /* ignore */ }
    window.addEventListener('resize', pick);
    return () => window.removeEventListener('resize', pick);
  }, []);

  const setLight = (on) => {
    setLightState(on);
    try { window.localStorage.setItem(LIGHT_KEY, on ? '1' : '0'); } catch (e) { /* ignore */ }
  };
  // the page behind the os and safari's bars follow the theme
  useEffect(() => {
    const c = light ? '#f4f0e6' : WALL;
    document.documentElement.style.backgroundColor = c;
    document.body.style.backgroundColor = c;
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', c);
  }, [light]);

  const props = { os: data || { posts: [], notes: [] }, route: route || {}, path, light, setLight };
  if (mode === 'phone') return <PhoneOS {...props} />;
  if (mode === 'desktop') return <Desktop {...props} />;
  return <div style={{ position: 'fixed', inset: 0, background: WALL }} />;
}
