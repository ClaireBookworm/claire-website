import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import s from './calm.module.css';
import VaporwaveBackdrop from '../VaporwaveBackdrop';
import WormLayer from './WormLayer';
import { IdleWorm, randomWormColor } from './Worm';
import { APPS, DOCK_APPS, appById, AppIcon, WindowBody, ON_REPEAT, RADIO, NOW_LINE, READING } from './apps';
import LockPlayer from './LockPlayer';
import { Launchpad, LaunchpadIcon, moreById, MorePreview, MoreIcon, DeskIcon } from './more';
import { ReaderBody, ProjectsBody, PhotosBody } from './docs';
import { PixelIcon } from './pixelIcons';
import Spotlight from './Spotlight';
import { AboutOS, TrashWindow, DownloadsWindow, SafariWindow } from './macapps';
import { useListening, listenLabel, fromLine, ago } from './useListening';


// Apps that have their own URL. Opening them navigates; the URL opens the window.
export const URL_APPS = { writing: '/writing', notes: '/notes', projects: '/gallery' };

const SIZES = {
  // about: x0.92 tall = 644, enough for the about text without scrolling down to 1280-wide screens
  about: [640, 700], projects: [920, 640], writing: [980, 680], notes: [920, 660],
  radio: [480, 320], recs: [480, 330], terminal: [600, 420], contact: [460, 320], photos: [860, 640],
  // more apps open as windows too, phone-shaped except claude (desktop layout)
  aboutos: [470, 560], trash: [760, 480], downloads: [760, 480], safari: [820, 600],
  claudeapp: [920, 660], spotify: [460, 680], messages: [820, 560], films: [460, 680], beli: [440, 660], flights: [460, 660], polytopia: [460, 620], rides: [420, 660], vault: [400, 460], calendar: [460, 640],
};
const MIN_W = 360;
const MIN_H = 240;
const TITLE = { writing: 'cold-brew-blog', notes: 'notes/', projects: 'projects/', aboutos: 'About Claire OS', trash: 'Trash', downloads: 'Downloads', safari: 'Safari' };
// mac-only system apps (not in APPS / MORE_APPS)
const SYS = { safari: { id: 'safari', label: 'safari' }, downloads: { id: 'downloads', label: 'downloads' }, trash: { id: 'trash', label: 'trash' }, aboutos: { id: 'aboutos', label: 'claire os' } };

function useNow(ms) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}

function useViewport() {
  const [vp, setVp] = useState({ w: 1440, h: 900 });
  useEffect(() => {
    const on = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return vp;
}

export default function Desktop({ os, route, path, party, setParty }) {
  const router = useRouter();
  const now = useNow(10000);
  const vp = useViewport();
  const posts = os.posts || [];
  const notes = os.notes || [];
  const firstPath = useRef(path);

  // straight in (no lock screen) when deep-linking or coming back this session
  const [startIn] = useState(() => {
    let back = false;
    try { back = window.sessionStorage.getItem('claireos-in') === '1'; } catch (e) { /* ignore */ }
    return back || (path && path.split('?')[0] !== '/');
  });
  const [unlocked, setUnlocked] = useState(startIn);
  const [lockGone, setLockGone] = useState(startIn);
  const [wins, setWins] = useState([]);
  const [bounce, setBounce] = useState(null);
  const [np, setNp] = useState(false);
  const [wormColor] = useState(randomWormColor);
  const [city, setCity] = useState(null);
  const [pad, setPad] = useState(false); // the launchpad
  const [spot, setSpot] = useState(false); // ⌘K search
  const [menu, setMenu] = useState(null); // open menu-bar menu
  const [docs, setDocs] = useState({});
  const [dragging, setDragging] = useState(false);
  // worm cursor on/off (remembered). Party mode still lives in the terminal.
  const [wormOn, setWormOn] = useState(() => {
    try { return window.localStorage.getItem('claireos-worm') !== '0'; } catch (e) { return true; }
  });
  const toggleWorm = () => setWormOn((on) => {
    try { window.localStorage.setItem('claireos-worm', on ? '0' : '1'); } catch (e) { /* ignore */ }
    return !on;
  });

  const iconEls = useRef({});
  const glanceEl = useRef(null);
  // on short screens the bottom-left icons would sit on the glance text; then they join the right column
  const [leftUp, setLeftUp] = useState(false);
  const topZ = useRef(20);
  const op = useRef(null); // current drag / resize
  const pendingAnim = useRef(null);
  const booted = useRef(false);
  const demo = useMemo(() => typeof window !== 'undefined' && /[?&]worms=demo/.test(window.location.search), []);
  const listen = useListening();

  const glanceOn = vp.w >= 1180;
  const DOCK_H = 94;
  const areaFor = (w, h, avoidGlance) => ({ l: avoidGlance && w >= 1180 ? 500 : 16, t: 40, r: w - 16, b: h - DOCK_H });

  const iconCenter = (id) => {
    const el = iconEls.current[id];
    if (!el) return { x: vp.w / 2, y: vp.h - 40 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  // ---------- windows ----------
  // the first window (usually about) sits between the glance column and the desktop
  // icons. it may cover at most half of an icon: the right column, and the last icon
  // of the bottom-left row if the window reaches down that far.
  const RIGHT_ICONS = ['downloads', 'films', 'beli', 'flights', 'polytopia', 'rides', 'vault'];
  const LEFT_ICONS = ['photos', 'safari', 'claudeapp', 'messages', 'terminal'];
  const firstPlacement = (dw, dh, A) => {
    const rect = (id) => { const el = iconEls.current[id]; return el ? el.getBoundingClientRect() : null; };
    const right = [...RIGHT_ICONS, ...LEFT_ICONS].map(rect).filter((r) => r && r.width && r.left > window.innerWidth / 2);
    const rMax = right.length ? Math.min(A.r, ...right.map((r) => r.left + r.width / 2)) : A.r;
    const h = Math.min(dh, A.b - A.t);
    const y = A.t + Math.max(0, Math.min(12, A.b - A.t - h));
    const left = LEFT_ICONS.map(rect).filter((r) => r && r.width && r.left < window.innerWidth / 2 && y + h > r.top + r.height / 2);
    const lMin = left.length ? Math.max(16, ...left.map((r) => r.left + r.width / 2)) : 16;
    // stay clear of the glance text if a reasonably wide window still fits beside it;
    // otherwise use the full width and slide left over the text
    const besideGlance = rMax - Math.max(A.l, lMin);
    if (A.l > 16 && besideGlance >= 520) {
      const w = Math.min(dw, besideGlance);
      return { x: Math.max(A.l, lMin) + (besideGlance - w) / 2, y, w, h };
    }
    const w = Math.min(dw, rMax - lMin);
    const x = Math.max(lMin, Math.min(A.l + Math.max(0, (rMax - A.l - w) / 2), rMax - w));
    return { x, y, w, h };
  };
  const makeWin = (id, anim, count) => {
    const [bw, bh] = SIZES[id] || [560, 400];
    // every window opens a little wider and a little shorter than its base size
    const dw = Math.round(bw * 1.08);
    const dh = Math.round(bh * 0.92);
    // measured now, not from state: the first window can open before state catches up
    const A = areaFor(window.innerWidth, window.innerHeight, count === 0);
    let w = Math.min(dw, A.r - A.l);
    let h = Math.min(dh, A.b - A.t);
    const off = (count % 5) * 28;
    let x = Math.max(A.l, Math.min(A.l + Math.max(0, (A.r - A.l - w) / 2) + off, A.r - w));
    let y = Math.max(A.t, Math.min(A.t + 12 + off, A.b - h));
    if (count === 0) ({ x, y, w, h } = firstPlacement(dw, dh, A));
    const c = iconCenter(id);
    topZ.current += 1;
    return { id, x, y, w, h, z: topZ.current, anim, fx: `${Math.round(c.x - (x + w / 2))}px`, fy: `${Math.round(c.y - (y + h / 2))}px`, leaving: null, max: false, prev: null, key: `${id}-${Date.now()}` };
  };

  const focus = (id) => setWins((ws) => {
    const top = ws.reduce((m, w) => Math.max(m, w.z), 0);
    const me = ws.find((w) => w.id === id);
    if (!me || me.z === top) return ws;
    topZ.current = top + 1;
    return ws.map((w) => (w.id === id ? { ...w, z: topZ.current } : w));
  });

  const openLocal = (id, anim) => setWins((ws) => {
    if (ws.find((w) => w.id === id && !w.leaving)) {
      topZ.current += 1;
      return ws.map((w) => (w.id === id ? { ...w, z: topZ.current } : w));
    }
    return [...ws.filter((w) => w.id !== id), makeWin(id, anim, ws.length)];
  });

  const launch = useCallback((id) => {
    setNp(false);
    const open = wins.find((w) => w.id === id && !w.leaving);
    if (open) { focus(id); return; }
    setBounce(id);
    setTimeout(() => setBounce(null), 720);
    if (URL_APPS[id]) {
      pendingAnim.current = id;
      router.push(URL_APPS[id], undefined, { scroll: false });
    } else {
      setTimeout(() => openLocal(id, 'dock'), 220);
    }
  }, [wins, router]); // eslint-disable-line react-hooks/exhaustive-deps

  const remove = (id, how) => {
    const c = iconCenter(id);
    setWins((ws) => ws.map((x) => (x.id === id ? { ...x, leaving: how, fx: `${Math.round(c.x - (x.x + x.w / 2))}px`, fy: `${Math.round(c.y - (x.y + x.h / 2))}px` } : x)));
    setTimeout(() => setWins((ws) => ws.filter((x) => !(x.id === id && x.leaving))), how === 'min' ? 380 : 180);
    if (URL_APPS[id] && route && route.app === id) router.push('/', undefined, { scroll: false });
  };

  const toggleMax = (id) => setWins((ws) => ws.map((w) => {
    if (w.id !== id) return w;
    if (w.max && w.prev) return { ...w, ...w.prev, max: false, prev: null, anim: 'none' };
    const F = areaFor(vp.w, vp.h, false); // full screen = nearly the whole screen
    return { ...w, prev: { x: w.x, y: w.y, w: w.w, h: w.h }, x: F.l, y: F.t, w: F.r - F.l, h: F.b - F.t, max: true, anim: 'none' };
  }));

  useEffect(() => {
    setWins((ws) => ws.map((w) => {
      const nw = Math.min(w.w, vp.w - 32);
      const nh = Math.min(w.h, vp.h - 40 - DOCK_H);
      return { ...w, w: nw, h: nh, x: Math.max(16, Math.min(w.x, vp.w - nw - 16)), y: Math.max(40, Math.min(w.y, vp.h - DOCK_H - nh)) };
    }));
  }, [vp.w, vp.h]);

  useEffect(() => {
    const g = glanceEl.current;
    if (!g) { setLeftUp(false); return; }
    const LEFT_ROW_H = 88 + 104; // icon row height + its distance from the bottom
    setLeftUp(g.getBoundingClientRect().bottom + 16 > vp.h - LEFT_ROW_H);
  }, [vp.w, vp.h, glanceOn]);

  // ---------- the URL decides which document window is open ----------
  useEffect(() => {
    if (!route || !route.app) return;
    const id = route.app;
    setDocs((d) => ({ ...d, [id]: { doc: route.doc || (d[id] && d[id].doc), view: route.single ? 'doc' : 'list' } }));
    const anim = pendingAnim.current === id || booted.current ? 'dock' : 'none';
    pendingAnim.current = null;
    openLocal(id, anim);
  }, [path]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- lock screen ----------
  const unlock = useCallback((app) => {
    if (unlocked) return;
    setUnlocked(true);
    setTimeout(() => setLockGone(true), 700);
    try { window.sessionStorage.setItem('claireos-in', '1'); } catch (e) { /* ignore */ }
    fetch('/api/whereami').then((r) => r.json()).then((d) => { if (d && d.city) setCity(d.city); }).catch(() => {});
    booted.current = true;
    setTimeout(() => {
      if (app && app.startsWith('/')) router.push(app, undefined, { scroll: false });
      else launch(app || 'about');
    }, 480);
  }, [unlocked, launch, router]);

  // log out: close everything and go back to the lock screen
  const logout = () => {
    setNp(false);
    setWins([]);
    setDocs({});
    setLockGone(false);
    setUnlocked(false);
    booted.current = false;
    try { window.sessionStorage.removeItem('claireos-in'); } catch (e) { /* ignore */ }
    if (path && path.split('?')[0] !== '/') router.push('/', undefined, { scroll: false });
  };

  useEffect(() => {
    if (!startIn) return;
    const deepLink = firstPath.current && firstPath.current.split('?')[0] !== '/';
    try { window.sessionStorage.setItem('claireos-in', '1'); } catch (e) { /* ignore */ }
    fetch('/api/whereami').then((r) => r.json()).then((d) => { if (d && d.city) setCity(d.city); }).catch(() => {});
    if (!deepLink) openLocal('about', 'none');
    setTimeout(() => { booted.current = true; }, 50);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (unlocked) return undefined;
    const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); unlock('about'); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [unlocked, unlock]);

  // ---------- drag + resize ----------
  const startOp = (e, id, kind) => {
    if (kind === 'move' && e.target.closest('button')) return;
    const w = wins.find((x) => x.id === id);
    if (!w) return;
    e.preventDefault();
    e.stopPropagation();
    focus(id);
    op.current = { id, kind, sx: e.clientX, sy: e.clientY, x: w.x, y: w.y, w: w.w, h: w.h };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const moveOp = (e) => {
    const o = op.current;
    if (!o) return;
    const dx = e.clientX - o.sx;
    const dy = e.clientY - o.sy;
    setWins((ws) => ws.map((w) => {
      if (w.id !== o.id) return w;
      if (o.kind === 'move') return { ...w, x: o.x + dx, y: Math.max(36, o.y + dy), max: false, anim: 'none' };
      let { x, y } = o;
      let nw = o.w;
      let nh = o.h;
      if (o.kind.includes('r')) nw = Math.max(MIN_W, o.w + dx);
      if (o.kind.includes('l')) { nw = Math.max(MIN_W, o.w - dx); x = o.x + (o.w - nw); }
      if (o.kind.includes('b')) nh = Math.max(MIN_H, o.h + dy);
      if (o.kind.includes('t')) { nh = Math.max(MIN_H, o.h - dy); y = Math.max(36, o.y + (o.h - nh)); }
      return { ...w, x, y, w: nw, h: nh, max: false, anim: 'none' };
    }));
  };
  const endOp = () => { op.current = null; setDragging(false); };
  const handles = (id, kind) => ({ onPointerDown: (e) => startOp(e, id, kind), onPointerMove: moveOp, onPointerUp: endOp, onPointerCancel: endOp });

  const actions = { open: launch, party: setParty, feed: () => {} };
  const getSpots = () => APPS.map((a) => iconCenter(a.id)).concat(wins.map((w) => ({ x: w.x + w.w / 2, y: w.y + 80 })));

  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M$/i, '');
  const timeFull = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();
  const date = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  const latest = posts[0];
  const live = wins.filter((w) => !w.leaving);
  const topWin = live.reduce((m, w) => (!m || w.z > m.z ? w : m), null);
  const presence = demo ? 4 : 1;

  const body = (w) => {
    if (w.id === 'writing' || w.id === 'notes') {
      const d = docs[w.id] || {};
      return <ReaderBody kind={w.id} list={w.id === 'writing' ? posts : notes} doc={d.doc} view={d.view || 'list'} />;
    }
    if (w.id === 'projects') return <ProjectsBody />;
    if (w.id === 'photos') return <PhotosBody />;
    if (w.id === 'aboutos') return <AboutOS />;
    if (w.id === 'trash') return <TrashWindow />;
    if (w.id === 'downloads') return <DownloadsWindow />;
    if (w.id === 'safari') return <SafariWindow posts={posts} onOpenPost={(id) => router.push(`/posts/${id}`, undefined, { scroll: false })} />;
    const more = moreById(w.id);
    if (more) return <MorePreview app={more} bare wide={w.id === 'claudeapp' || w.id === 'messages'} />;
    return <WindowBody id={w.id} posts={posts} notes={notes} actions={actions} />;
  };
  // ---------- menu bar menus + keyboard ----------
  const sleep = () => { setNp(false); setLockGone(false); setUnlocked(false); };
  const appLabel = topWin ? (appById(topWin.id) || moreById(topWin.id) || SYS[topWin.id] || { label: topWin.id }).label : 'finder';
  const docPath = topWin && (topWin.id === 'writing' || topWin.id === 'notes') && docs[topWin.id] && docs[topWin.id].view === 'doc' && docs[topWin.id].doc
    ? `/${topWin.id === 'writing' ? 'posts' : 'notes'}/${docs[topWin.id].doc.id}` : topWin && URL_APPS[topWin.id];
  const minimizeAll = () => live.forEach((w) => remove(w.id, 'min'));
  const MENUS = [
    { key: 'os', label: 'claire os', items: [
      { label: 'About Claire OS', do: () => launch('aboutos') },
      '-',
      { label: 'Search…', key: '⌘K', do: () => setSpot(true) },
      { label: 'Launchpad', do: () => setPad(true) },
      '-',
      { label: 'Sleep', do: sleep },
      { label: 'Log Out claire…', do: logout },
    ] },
    { key: 'app', label: appLabel, bold: true, items: topWin ? [
      { label: `Quit ${appLabel}`, key: 'esc', do: () => remove(topWin.id, 'close') },
      { label: `Hide ${appLabel}`, do: () => remove(topWin.id, 'min') },
    ] : [
      { label: 'Open Downloads', do: () => launch('downloads') },
      { label: 'Open Trash', do: () => launch('trash') },
    ] },
    { key: 'file', label: 'File', items: [
      { label: 'Open in New Tab', off: !docPath, do: () => window.open(docPath, '_blank', 'noopener') },
      { label: 'Copy Link', off: !docPath, do: () => { try { navigator.clipboard.writeText(window.location.origin + docPath); } catch (e) { /* ignore */ } } },
      '-',
      { label: 'Close Window', key: 'esc', off: !topWin, do: () => remove(topWin.id, 'close') },
      { label: 'Close All', off: !topWin, do: () => live.forEach((w) => remove(w.id, 'close')) },
    ] },
    { key: 'view', label: 'View', items: [
      { label: topWin && topWin.max ? 'Exit Full Screen' : 'Enter Full Screen', off: !topWin, do: () => toggleMax(topWin.id) },
      { label: 'Show Desktop', off: !topWin, do: minimizeAll },
      '-',
      { label: 'Worm Cursor', check: wormOn, do: toggleWorm },
      { label: 'Party Mode', check: party, do: () => setParty(!party) },
    ] },
    { key: 'go', label: 'Go', items: [
      { label: 'Writing', do: () => launch('writing') },
      { label: 'Projects', do: () => launch('projects') },
      { label: 'Photos', do: () => launch('photos') },
      '-',
      { label: 'Downloads', do: () => launch('downloads') },
      { label: 'Safari', do: () => launch('safari') },
      { label: 'Trash', do: () => launch('trash') },
    ] },
  ];

  useEffect(() => {
    if (!unlocked) return undefined;
    const typing = (t) => t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setMenu(null); setSpot((v) => !v); return; }
      if (spot || pad) return;
      if (e.key === '/' && !typing(e.target)) { e.preventDefault(); setSpot(true); return; }
      if (e.key === 'Escape') {
        if (menu) { setMenu(null); return; }
        if (np) { setNp(false); return; }
        if (topWin && !typing(e.target)) remove(topWin.id, 'close');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  const title = (w) => {
    const d = docs[w.id];
    if ((w.id === 'writing' || w.id === 'notes') && d && d.view === 'doc' && d.doc) return `${TITLE[w.id]} — ${d.doc.title}`;
    return TITLE[w.id] || (appById(w.id) || moreById(w.id)).title || moreById(w.id).label;
  };

  return (
    <div className={s.root}>
      <div className={`${s.desk} ${unlocked ? '' : s.deskLocked}`}>
        {party ? <VaporwaveBackdrop titleSize="60px" /> : (
          <div className={s.wall} aria-hidden="true" />
        )}

        {/* MENU BAR */}
        <div className={s.menubar}>
          {menu ? <div style={{ position: 'fixed', inset: 0, zIndex: -1 }} onClick={() => setMenu(null)} aria-hidden="true" /> : null}
          {MENUS.map((m) => (
            <span key={m.key} style={{ position: 'relative', display: 'flex' }}>
              <button type="button" className={`${s.mbItem} ${m.key === 'os' ? s.brand : ''} ${menu === m.key ? s.mbOn : ''}`} style={m.bold ? { fontWeight: 600 } : undefined}
                onClick={() => setMenu((v) => (v === m.key ? null : m.key))} onMouseEnter={() => { if (menu && menu !== m.key) setMenu(m.key); }} aria-haspopup="menu" aria-expanded={menu === m.key}>
                {m.key === 'os' ? <span aria-hidden="true" style={{ display: 'flex', marginRight: 4 }}><IdleWorm length={26} width={7} color="#ff9f43" speed={0.6} /></span> : null}
                {m.label}
              </button>
              {menu === m.key ? (
                <div className={`${s.pop} ${s.popSolid}`} role="menu" style={{ left: 0, right: 'auto', top: 30, minWidth: 220, padding: 5 }}>
                  {m.items.map((it, i) => (it === '-' ? <div key={i} style={{ height: 1, background: 'rgba(29,20,48,.1)', margin: '4px 8px' }} /> : (
                    <button key={it.label} type="button" role="menuitem" disabled={it.off} className={s.popRow} onClick={() => { setMenu(null); it.do(); }}
                      style={{ width: '100%', border: 0, background: 'none', font: 'inherit', fontSize: 13.5, cursor: it.off ? 'default' : 'pointer', opacity: it.off ? 0.4 : 1, display: 'flex', justifyContent: 'space-between', gap: 18, padding: '5px 10px', textAlign: 'left' }}>
                      <span>{it.check ? '✓ ' : ''}{it.label}</span><span style={{ color: '#7a6f92', fontSize: 12 }}>{it.key || ''}</span>
                    </button>
                  )))}
                </div>
              ) : null}
            </span>
          ))}
          
          <span style={{ marginLeft: 'auto' }} />
          <button type="button" className={s.mbItem} onClick={() => setSpot(true)} aria-label="search (⌘K)" title="search everything (⌘K)">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></svg>
            <span style={{ fontSize: 11, opacity: 0.6, marginLeft: 2 }}>⌘K</span>
          </button>
          <span className={s.mbItem} title={demo ? 'simulated visitors (demo)' : 'other visitors show up here once multiplayer is on'}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#6fe0b0', boxShadow: '0 0 6px #6fe0b0' }} />
            {presence === 1 ? 'just you' : `${presence} worms here`}
          </span>
          <button type="button" className={`${s.mbItem} ${np ? s.mbOn : ''}`} onClick={() => setNp((v) => !v)} aria-expanded={np}>
            {listen.isPlaying ? <span className={s.eq} aria-hidden="true"><i /><i /><i /></span> : '♪'} {listen.artist} — {listen.track}
          </button>
          <span className={s.mbItem} style={{ gap: 8 }}>
            <span style={{ fontSize: 12, opacity: 0.85 }}>{wormOn ? 'worm cursor' : 'normal cursor'}</span>
            <button type="button" className={`${s.switch} ${wormOn ? s.switchOn : ''}`} onClick={toggleWorm} aria-label={wormOn ? 'use a normal cursor' : 'use the worm cursor'} aria-pressed={wormOn}><span className={s.knob} /></button>
          </span>
          <span className={s.mbItem}>{timeFull}</span>
          {unlocked ? (
            <button type="button" className={s.mbItem} onClick={logout} title="log out (back to the lock screen)">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M12 3v8" /><path d="M6.3 6.8a8 8 0 1 0 11.4 0" /></svg>
              log out
            </button>
          ) : null}
          {np ? (
            <div className={`${s.pop} ${s.popSolid}`} style={{ right: 170 }}>
              {listen.live ? (
                <>
                  <div style={{ padding: '6px 10px 4px', fontSize: 11.5, color: '#7a6f92', letterSpacing: '.06em', textTransform: 'uppercase' }}>{listenLabel(listen)}</div>
                  <a className={s.popRow} href={listen.url} target="_blank" rel="noreferrer">
                    {listen.art ? <img src={listen.art} alt="" width={40} height={40} style={{ borderRadius: 8, flex: 'none' }} /> : null}
                    <span><b style={{ fontWeight: 600 }}>{listen.track}</b><br /><span style={{ color: '#7a6f92', fontSize: 12.5 }}>{listen.artist}</span></span>
                  </a>
                  {listen.from ? (
                    <a className={s.popRow} href={listen.from.url} target="_blank" rel="noreferrer" style={{ color: '#2f5bff' }}>{fromLine(listen.from)} →</a>
                  ) : null}
                  {listen.lastAlbum ? (
                    <a className={s.popRow} href={listen.lastAlbum.url} target="_blank" rel="noreferrer">
                      {listen.lastAlbum.art ? <img src={listen.lastAlbum.art} alt="" width={40} height={40} style={{ borderRadius: 8, flex: 'none' }} /> : null}
                      <span><span style={{ color: '#7a6f92', fontSize: 11.5, letterSpacing: '.06em', textTransform: 'uppercase' }}>last album</span><br /><b style={{ fontWeight: 600 }}>{listen.lastAlbum.name}</b> <span style={{ color: '#7a6f92', fontSize: 12.5 }}>· {listen.lastAlbum.artist}</span></span>
                    </a>
                  ) : null}
                  <div style={{ height: 1, background: 'rgba(29,20,48,.08)', margin: '4px 8px' }} />
                </>
              ) : null}
              <div style={{ padding: '6px 10px 4px', fontSize: 11.5, color: '#7a6f92', letterSpacing: '.06em' }}>ON REPEAT</div>
              {ON_REPEAT.map((t, i) => (
                <div key={t.track} className={s.popRow}>
                  <span style={{ width: 30, height: 30, borderRadius: 7, flex: 'none', background: ['#ff6ec7', '#2f5bff', '#ffb36b', '#6fe0b0'][i % 4] }} />
                  <span><b style={{ fontWeight: 600 }}>{t.track}</b><br /><span style={{ color: '#7a6f92', fontSize: 12.5 }}>{t.artist}</span></span>
                </div>
              ))}
              <a className={s.popRow} href="https://open.spotify.com/user/rsjahryaqu08yocko5k5cfd9s" target="_blank" rel="noreferrer" style={{ color: '#2f5bff' }}>all my playlists on spotify →</a>
            </div>
          ) : null}
        </div>

        {party ? (
          <div className={s.marquee} aria-hidden="true">
            <div className={s.marqueeTrack}>
              {[0, 1].map((k) => <span key={k} style={{ paddingRight: 60 }}>{ON_REPEAT.map((t) => `♪ ${t.artist} — ${t.track}`).join('   ✦   ')}   ✦   </span>)}
            </div>
          </div>
        ) : null}

        {/* GLANCE */}
        {glanceOn ? (
          <div className={s.glance} ref={glanceEl}>
            {party ? null : (<><div className={s.wordmark}>CLAIRE<br />OS</div><div className={s.kana}>クレア・オーエス</div></>)}
            <div className={s.glanceRows} style={party ? { marginTop: 160 } : null}>
              <div className={s.glanceRow}><span className={s.glanceKey}>now</span><span>{NOW_LINE}</span></div>
              {latest ? (
                <div className={s.glanceRow}><span className={s.glanceKey}>wrote</span><button type="button" className={s.glanceLink} onClick={() => { pendingAnim.current = 'writing'; router.push(`/posts/${latest.id}`, undefined, { scroll: false }); }} style={{ fontFamily: "'Newsreader', serif", fontSize: 18 }}>“{latest.title}”</button></div>
              ) : null}
              <div className={s.glanceRow}><span className={s.glanceKey}>on air</span><button type="button" className={s.glanceLink} onClick={() => launch('radio')}>{RADIO.name}</button></div>
              <div className={s.glanceRow}>
                <span className={s.glanceKey}>{listen.live ? 'listening to' : 'on repeat'}</span>
                <span>
                  <a className={s.glanceLink} href={listen.url} target="_blank" rel="noreferrer">{listen.track}</a> · {listen.artist}
                  {listen.live && (listen.from || listen.playedAt) ? (
                    <><br /><span style={{ opacity: 0.75, fontSize: 14 }}>
                      {listen.from ? <a className={s.glanceLink} href={listen.from.url} target="_blank" rel="noreferrer">{fromLine(listen.from)}</a> : null}
                      {listen.from && !listen.isPlaying && listen.playedAt ? ' · ' : ''}
                      {!listen.isPlaying && listen.playedAt ? ago(listen.playedAt) : ''}
                    </span></>
                  ) : null}
                  {listen.live && listen.lastAlbum ? (
                    <><br /><span style={{ opacity: 0.75, fontSize: 14 }}>last album: <a className={s.glanceLink} href={listen.lastAlbum.url} target="_blank" rel="noreferrer">{listen.lastAlbum.name}</a> · {listen.lastAlbum.artist}</span></>
                  ) : null}
                </span>
              </div>
            </div>
          </div>
        ) : null}

        <div className={s.sticker} aria-hidden="true" style={{ top: party ? 72 : 60 }}>
          <div style={{ color: '#ffd27a', fontWeight: 700, fontSize: 19, letterSpacing: '.04em' }}>BLEACHERS</div>
          <div style={{ color: '#ff8fb8', fontSize: 10, letterSpacing: '.5em', marginTop: 3 }}>FOREVER</div>
        </div>

        {/* DESKTOP ICONS: the marks themselves, no app tiles.
            the ones i use most sit bottom-left under the glance column; the rest on the right */}
        {(leftUp ? [['right', ['photos', 'htmaa', 'safari', 'claudeapp', 'messages', 'terminal', 'downloads', 'films', 'beli', 'flights', 'polytopia', 'rides', 'vault']]] : [['left', ['photos', 'htmaa', 'safari', 'claudeapp', 'messages', 'terminal']], ['right', ['downloads', 'films', 'beli', 'flights', 'polytopia', 'rides', 'vault']]]).map(([side, ids]) => (
          <div key={side} className={side === 'left' ? s.foldersLeft : s.folders}>
            {ids.map((id) => {
              if (id === 'photos') {
                return (
                  <button key={id} type="button" className={s.folder} onClick={() => launch('photos')} aria-label="open the photos folder">
                    <span ref={(el) => { iconEls.current.photos = el; }} className={s.folderIcon}><PixelIcon id="photos" size={56} /></span>
                    <span className={s.folderLabel}>photos</span>
                  </button>
                );
              }
              if (id === 'htmaa') {
                return (
                  <a key={id} className={s.folder} href="https://htmaa.clairebookworm.com/" target="_blank" rel="noreferrer" aria-label="how to make (almost) anything — my fab class site, opens in a new tab" title="how to make (almost) anything" style={{ textDecoration: 'none' }}>
                    <span className={s.folderIcon}><PixelIcon id="htmaa" size={56} /></span>
                    <span className={s.folderLabel}>htmaa ↗</span>
                  </a>
                );
              }
              const a = moreById(id) || appById(id) || SYS[id];
              if (!a) return null;
              return (
                <button key={id} type="button" className={s.folder} onClick={() => launch(id)} aria-label={`open ${a.label}`}>
                  <span ref={(el) => { iconEls.current[id] = el; }} className={s.folderIcon}>{moreById(id) ? <DeskIcon app={a} /> : <PixelIcon id={id} size={56} />}</span>
                  <span className={s.folderLabel}>{a.label}</span>
                </button>
              );
            })}
          </div>
        ))}

        {/* WINDOWS */}
        {wins.map((w) => {
          const cls = [s.win, party ? s.winParty : '', w.anim === 'none' ? s.winStill : '', w.leaving === 'close' ? s.winClose : '', w.leaving === 'min' ? s.winMin : '', w.id === topWin?.id ? '' : s.winBack, w.id === 'terminal' ? s.winDark : ''].join(' ');
          const docApp = ['writing', 'notes', 'projects', 'photos'].includes(w.id);
          return (
            <div
              key={w.key}
              role="dialog"
              aria-label={title(w)}
              className={cls}
              onPointerDownCapture={() => focus(w.id)}
              style={{ left: w.x, top: w.y, width: w.w, height: w.h, zIndex: w.z, '--fx': w.fx, '--fy': w.fy, transition: dragging ? 'none' : undefined }}
            >
              <div className={s.titlebar} {...handles(w.id, 'move')} onDoubleClick={() => toggleMax(w.id)}>
                <div className={s.lights}>
                  <button type="button" className={s.light} style={{ background: '#ff6f91' }} onClick={() => remove(w.id, 'close')} aria-label="close">×</button>
                  <button type="button" className={s.light} style={{ background: '#ffd84d' }} onClick={() => remove(w.id, 'min')} aria-label="minimize">–</button>
                  <button type="button" className={s.light} style={{ background: '#6fe0b0' }} onClick={() => toggleMax(w.id)} aria-label={w.max ? 'restore size' : 'fill the screen'}>+</button>
                </div>
                <span className={s.winTitle}>{title(w)}</span>
              </div>
              <div className={s.winBody} style={{ flex: 1, minHeight: 0, overflowY: docApp || ['terminal', 'claudeapp', 'messages', 'trash', 'downloads', 'safari'].includes(w.id) ? 'hidden' : 'auto' }}>
                {body(w)}
              </div>
              {['t', 'r', 'b', 'l', 'tl', 'tr', 'bl', 'br'].map((k) => (
                <span key={k} className={`${s.rz} ${s[`rz_${k}`]}`} aria-hidden="true" {...handles(w.id, k)} />
              ))}
            </div>
          );
        })}

        {/* DOCK */}
        <div className={s.dockWrap}>
          <nav className={`${s.dock} ${s.glass}`} aria-label="apps">
            {DOCK_APPS.map((a) => (
              <button key={a.id} type="button" className={s.dockBtn} onClick={() => launch(a.id)} aria-label={`open ${a.label}`}>
                <span ref={(el) => { iconEls.current[a.id] = el; }} className={`${s.dockIcon} ${bounce === a.id ? s.bounce : ''}`}>
                  <AppIcon app={a} size={52} />
                </span>
                <span className={s.dockLabel}>{a.label}</span>
                <span className={s.dot} style={{ opacity: live.some((w) => w.id === a.id) ? 1 : 0 }} />
              </button>
            ))}
            {moreById('spotify') ? (
              <button type="button" className={s.dockBtn} onClick={() => launch('spotify')} aria-label="open spotify">
                <span ref={(el) => { iconEls.current.spotify = el; }} className={`${s.dockIcon} ${bounce === 'spotify' ? s.bounce : ''}`}>
                  <MoreIcon app={moreById('spotify')} size={52} />
                </span>
                <span className={s.dockLabel}>spotify</span>
                <span className={s.dot} style={{ opacity: live.some((w) => w.id === 'spotify') ? 1 : 0 }} />
              </button>
            ) : null}
            <span className={s.dockSep} aria-hidden="true" />
            <button type="button" className={s.dockBtn} onClick={() => setPad(true)} aria-label="more apps (launchpad)">
              <span className={s.dockIcon}><LaunchpadIcon size={52} /></span>
              <span className={s.dockLabel}>more</span>
              <span className={s.dot} style={{ opacity: 0 }} />
            </button>
            <button type="button" className={s.dockBtn} onClick={() => launch('trash')} aria-label="open the trash">
              <span ref={(el) => { iconEls.current.trash = el; }} className={`${s.dockIcon} ${bounce === 'trash' ? s.bounce : ''}`}><AppIcon app={SYS.trash} size={52} /></span>
              <span className={s.dockLabel}>trash</span>
              <span className={s.dot} style={{ opacity: live.some((w) => w.id === 'trash') ? 1 : 0 }} />
            </button>
          </nav>
        </div>
        <Launchpad open={pad} onClose={() => setPad(false)} onOpen={(id) => { setPad(false); launch(id); }} />
        <Spotlight open={spot} onClose={() => setSpot(false)} posts={posts} notes={notes} onApp={(id) => launch(id)} onRoute={(u) => router.push(u, undefined, { scroll: false })} />

      </div>

      {/* LOCK SCREEN */}
      {lockGone ? null : (
        <div className={`${s.lock} ${unlocked ? s.lockGone : ''}`} onClick={() => unlock('about')}>
          <div className={s.lockDate}>{date}</div>
          <div className={s.lockClock} suppressHydrationWarning>{time}</div>
          <div className={s.notes}>
            <LockPlayer listen={listen} className={s.glass} compact={vp.h < 820} />
            {[
              { app: 'about', icon: 'about', meta: 'right now', text: NOW_LINE },
              { app: latest ? `/posts/${latest.id}` : 'writing', icon: 'writing', meta: 'cold-brew-blog', text: latest ? `most recent post: “${latest.title}”` : 'most recent post' },
              { app: 'recs', icon: 'recs', meta: 'keep reading', text: `${READING.title} by ${READING.author}` },
            ].map((n) => (
              <button key={n.meta} type="button" className={`${s.note} ${s.glass} ${s.press}`} onClick={(e) => { e.stopPropagation(); unlock(n.app); }}>
                <AppIcon app={appById(n.icon)} size={36} radius={10} style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6)' }} />
                <span style={{ flex: 1 }}>
                  <span className={s.noteMeta}><span>{n.meta}</span><span>now</span></span>
                  <span className={s.noteText} style={{ display: 'block' }}>{n.text}</span>
                </span>
              </button>
            ))}
          </div>
          <div className={s.login}>
            <img className={s.avatar} src="/clairebookworm.jpg" alt="" width={76} height={76} />
            <div style={{ fontFamily: "'Pixelify Sans', sans-serif", fontSize: 20, fontWeight: 600 }}>clairebookworm</div>
            <button type="button" className={`${s.field} ${s.glass} ${s.press}`} onClick={(e) => { e.stopPropagation(); unlock('about'); }} aria-label="log in">
              <span className={s.fieldText}>click anywhere</span>
              <span className={s.go} aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></svg>
              </span>
            </button>
          </div>
        </div>
      )}

      <WormLayer active={unlocked} color={wormColor} label={city || (demo ? 'you' : '')} demo={demo} getSpots={getSpots} showWorm={wormOn} />
    </div>
  );
}
