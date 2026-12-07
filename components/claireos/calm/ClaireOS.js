import { useEffect, useState } from 'react';
import Desktop from './Desktop';
import PhoneOS from './PhoneOS';

// The persistent OS shell. Mounted once in _app for every ClaireOS route, so
// moving between /, /writing, /posts/…, /notes, /gallery keeps your windows,
// worm and lock state — the route only decides which window is in front.

const PARTY_KEY = 'claireos-party';
const WALL = 'linear-gradient(180deg,#160829 0%,#2b1150 46%,#6e2a7c 66%,#e8678f 84%,#ffb36b 100%)';

export default function ClaireOS({ os, route, path }) {
  const [mode, setMode] = useState(null); // decided on the client
  const [party, setPartyState] = useState(false);
  const [data, setData] = useState(os);

  useEffect(() => { if (os) setData(os); }, [os]);

  useEffect(() => {
    const pick = () => setMode(window.innerWidth < 760 ? 'phone' : 'desktop');
    pick();
    try { setPartyState(window.localStorage.getItem(PARTY_KEY) === '1'); } catch (e) { /* ignore */ }
    window.addEventListener('resize', pick);
    return () => window.removeEventListener('resize', pick);
  }, []);

  const setParty = (on) => {
    setPartyState(on);
    try { window.localStorage.setItem(PARTY_KEY, on ? '1' : '0'); } catch (e) { /* ignore */ }
  };

  const props = { os: data || { posts: [], notes: [] }, route: route || {}, path, party, setParty };
  if (mode === 'phone') return <PhoneOS {...props} />;
  if (mode === 'desktop') return <Desktop {...props} />;
  return <div style={{ position: 'fixed', inset: 0, background: WALL }} />;
}
