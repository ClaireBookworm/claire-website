import { useCallback, useEffect, useRef, useState } from 'react';
import { Ico } from './glyphs';
import { useRouter } from 'next/router';
import s from './calm.module.css';
import WormLayer from './WormLayer';
import { IdleWorm, randomWormColor } from './Worm';
import { APPS, appById, AppIcon, WindowBody, ON_REPEAT, RADIO, NOW_LINE, READING } from './apps';
import LockPlayer from './LockPlayer';
import { Launchpad, LaunchpadIcon, moreById, MorePreview, MoreIcon, DeskIcon, themeOf } from './more';
import { ReaderBody, ProjectsBody, PhotosBody } from './docs';
import { PixelIcon } from './pixelIcons';
import dynamic from 'next/dynamic';
import { resolveApp, APP_NAMES } from './appNames';
// loaded on first use, not with the page
const Spotlight = dynamic(() => import('./Spotlight'), { ssr: false });
const mac = (name) => dynamic(() => import('./macapps').then((m) => m[name]), { ssr: false });
const AboutOS = mac('AboutOS');
const TrashWindow = mac('TrashWindow');
const DownloadsWindow = mac('DownloadsWindow');
const SafariWindow = mac('SafariWindow');
import { useListening, listenLabel, fromLine, ago, repeatList } from './useListening';


// Apps that have their own URL. Opening them navigates; the URL opens the window.
export const URL_APPS = { writing: '/writing', notes: '/notes', projects: '/gallery' };

const SIZES = {
  // about: x0.92 tall = 644, enough for the about text without scrolling down to 1280-wide screens
  about: [640, 700], projects: [920, 640], writing: [980, 680], notes: [920, 660],
  radio: [800, 600], recs: [480, 330], terminal: [600, 420], contact: [460, 320], photos: [860, 640],
  // more apps open as windows too, phone-shaped except claude (desktop layout)
  aboutos: [300, 540], trash: [760, 480], downloads: [760, 480], safari: [820, 600],
  claudeapp: [920, 660], spotify: [460, 680], messages: [820, 560], films: [460, 680], beli: [440, 660], flights: [460, 660], polytopia: [460, 620], rides: [420, 660], vault: [400, 460], calendar: [460, 640],
};
const MIN_W = 360;
const MIN_H = 240;
// the desktop dock, left to right (trash and the launchpad sit after a divider)
const DESK_DOCK = ['about', 'projects', 'writing', 'notes', 'recs', 'claudeapp', 'messages', 'safari', 'spotify'];
// desktop icons, all on the right edge
const DESK_ICONS = ['downloads', 'radio', 'terminal', 'photos', 'htmaa', 'films', 'beli', 'flights', 'polytopia', 'rides', 'vault'];
const TITLE = { writing: 'cold-brew-blog', notes: 'notes/', projects: 'projects/', aboutos: '\u00a0', trash: 'Trash', downloads: 'Downloads', safari: 'Safari' };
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

export default function Desktop({ os, route, path, light, setLight }) {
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
  const [pad, setPad] = useState(false); // the launchpad
  const [spot, setSpot] = useState(false); // ⌘K search
  const [menu, setMenu] = useState(null); // open menu-bar menu
  const [docs, setDocs] = useState({});
  const [dragging, setDragging] = useState(false);
  // worm cursor: off unless the visitor turns it on (View menu); remembered
  const [wormOn, setWormOn] = useState(() => {
    try { return window.localStorage.getItem('claireos-worm') === '1'; } catch (e) { return false; }
  });
  const toggleWorm = () => setWormOn((on) => {
    try { window.localStorage.setItem('claireos-worm', on ? '0' : '1'); } catch (e) { /* ignore */ }
    return !on;
  });

  const iconEls = useRef({});
  const topZ = useRef(20);
  const op = useRef(null); // current drag / resize
  const pendingAnim = useRef(null);
  const booted = useRef(false);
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
  const RIGHT_ICONS = DESK_ICONS;
  const LEFT_ICONS = []; // nothing on the left any more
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
  // window sizes: about opens at its own size beside the glance column; the
  // phone-shaped mini apps open tall and medium; most apps take most of the screen
  const MEDIUM = ['films', 'beli', 'flights', 'polytopia', 'rides', 'calendar'];
  const SMALL = ['vault', 'aboutos'];
  const makeWin = (id, anim, count) => {
    const [bw, bh] = SIZES[id] || [560, 400];
    const dw = Math.round(bw * 1.08);
    const dh = Math.round(bh * 0.92);
    // measured now, not from state: the first window can open before state catches up
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const off = (count % 5) * 24;
    let x; let y; let w; let h;
    if (id === 'about') {
      const A = areaFor(vw, vh, count === 0);
      w = Math.min(dw, A.r - A.l);
      h = Math.min(dh, A.b - A.t);
      x = Math.max(A.l, Math.min(A.l + Math.max(0, (A.r - A.l - w) / 2) + off, A.r - w));
      y = Math.max(A.t, Math.min(A.t + 12 + off, A.b - h));
      if (count === 0) ({ x, y, w, h } = firstPlacement(dw, dh, A));
    } else {
      const A = areaFor(vw, vh, false);
      const big = !MEDIUM.includes(id) && !SMALL.includes(id);
      w = Math.min(SMALL.includes(id) ? dw : big ? Math.max(dw, Math.min(1400, (A.r - A.l) * 0.8)) : 660, A.r - A.l);
      h = Math.min(SMALL.includes(id) ? dh : A.b - A.t - 16 - off, A.b - A.t);
      x = Math.max(A.l, Math.min(A.l + (A.r - A.l - w) / 2 + off, A.r - w));
      y = Math.max(A.t, Math.min(A.t + 8 + off, A.b - h));
    }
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

  const maxed = (w) => {
    const F = areaFor(vp.w, vp.h, false); // full screen = nearly the whole screen
    return { ...w, prev: { x: w.x, y: w.y, w: w.w, h: w.h }, x: F.l, y: F.t, w: F.r - F.l, h: F.b - F.t, max: true, anim: 'none' };
  };
  const toggleMax = (id) => setWins((ws) => ws.map((w) => {
    if (w.id !== id) return w;
    if (w.max && w.prev) return { ...w, ...w.prev, max: false, prev: null, anim: 'none' };
    return maxed(w);
  }));

  useEffect(() => {
    setWins((ws) => ws.map((w) => {
      // a full-screen window keeps filling the screen when it resizes (browser zoom too),
      // and when the real size replaces the 1440×900 guess on the first render
      if (w.max) { const F = areaFor(vp.w, vp.h, false); return { ...w, x: F.l, y: F.t, w: F.r - F.l, h: F.b - F.t }; }
      const nw = Math.min(w.w, vp.w - 32);
      const nh = Math.min(w.h, vp.h - 40 - DOCK_H);
      return { ...w, w: nw, h: nh, x: Math.max(16, Math.min(w.x, vp.w - nw - 16)), y: Math.max(40, Math.min(w.y, vp.h - DOCK_H - nh)) };
    }));
  }, [vp.w, vp.h]);


  // ---------- the URL decides which document window is open ----------
  useEffect(() => {
    if (!route || !route.app) return;
    const id = route.app;
    setDocs((d) => ({ ...d, [id]: { doc: route.doc || (d[id] && d[id].doc), view: route.single ? 'doc' : 'list' } }));
    const anim = pendingAnim.current === id || booted.current ? 'dock' : 'none';
    const direct = !booted.current && route.single; // someone arrived on a post/note link
    pendingAnim.current = null;
    openLocal(id, anim);
    // a shared link to one post or note opens it full screen
    if (direct) setWins((ws) => ws.map((w) => (w.id === id && !w.max ? maxed(w) : w)));
  }, [path]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- lock screen ----------
  const unlock = useCallback((app) => {
    if (unlocked) return;
    setUnlocked(true);
    setTimeout(() => setLockGone(true), 700);
    try { window.sessionStorage.setItem('claireos-in', '1'); } catch (e) { /* ignore */ }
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

  const actions = { open: launch, resolve: resolveApp, names: APP_NAMES, feed: () => {} };

  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M$/i, '');
  const timeFull = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();
  const date = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  const latest = posts[0];
  const live = wins.filter((w) => !w.leaving);
  const topWin = live.reduce((m, w) => (!m || w.z > m.z ? w : m), null);

  const body = (w) => {
    if (w.id === 'writing' || w.id === 'notes') {
      const d = docs[w.id] || {};
      return <ReaderBody kind={w.id} list={w.id === 'writing' ? posts : notes} doc={d.doc} view={d.view || 'list'} />;
    }
    if (w.id === 'projects') return <ProjectsBody />;
    if (w.id === 'photos') return <PhotosBody />;
    if (w.id === 'aboutos') return <AboutOS dark={!light} onMore={() => launch('about')} />;
    if (w.id === 'trash') return <TrashWindow onApp={launch} />;
    if (w.id === 'downloads') return <DownloadsWindow onApp={launch} />;
    if (w.id === 'safari') return <SafariWindow posts={posts} onOpenPost={(id) => router.push(`/posts/${id}`, undefined, { scroll: false })} />;
    const more = moreById(w.id);
    if (more) return <MorePreview app={more} bare wide={['claudeapp', 'messages', 'spotify'].includes(w.id)} />;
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
      { label: 'Light Mode', check: light, do: () => setLight(!light) },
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
    <div className={`${s.root} ${light ? s.dayMode : ''}`}>
      <div className={`${s.desk} ${unlocked ? '' : s.deskLocked}`}>
        <div className={s.wall} aria-hidden="true" />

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
          <button type="button" className={`${s.mbItem} ${np ? s.mbOn : ''}`} onClick={() => setNp((v) => !v)} aria-expanded={np}>
            {listen.isPlaying ? <span className={s.eq} aria-hidden="true"><i /><i /><i /></span> : '♪'} {listen.artist} — {listen.track}
          </button>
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
              {repeatList(listen).map((t, i) => (
                <div key={t.track} className={s.popRow}>
                  {t.art ? <img src={t.art} alt="" width={30} height={30} style={{ borderRadius: 7, flex: 'none', objectFit: 'cover' }} /> : <span style={{ width: 30, height: 30, borderRadius: 7, flex: 'none', background: ['#ff6ec7', '#2f5bff', '#ffb36b', '#6fe0b0'][i % 4] }} />}
                  <span><b style={{ fontWeight: 600 }}>{t.track}</b><br /><span style={{ color: '#7a6f92', fontSize: 12.5 }}>{t.artist}</span></span>
                </div>
              ))}
              <a className={s.popRow} href="https://open.spotify.com/user/rsjahryaqu08yocko5k5cfd9s" target="_blank" rel="noreferrer" style={{ color: '#2f5bff' }}>all my playlists on spotify →</a>
            </div>
          ) : null}
        </div>


        {/* GLANCE */}
        {glanceOn ? (
          <div className={s.glance}>
            <div className={s.wordmark}>CLAIRE<br />OS</div><div className={s.kana}>クレア・オーエス</div>
            <div className={s.glanceRows}>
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
                  {/* skip it when the song is already playing from that same album (the line above says so) */}
                  {listen.live && listen.lastAlbum && !(listen.from && listen.from.url === listen.lastAlbum.url) ? (
                    <><br /><span style={{ opacity: 0.75, fontSize: 14 }}>last album: <a className={s.glanceLink} href={listen.lastAlbum.url} target="_blank" rel="noreferrer">{listen.lastAlbum.name}</a> · {listen.lastAlbum.artist}</span></>
                  ) : null}
                </span>
              </div>
              <div className={s.glanceRow} style={{ alignItems: 'flex-start' }}>
                <span className={s.glanceKey}>webring</span>
                {/* overengineeRING's own embed (prev/next are computed on their server), recolored to the column */}
                <iframe
                  className={s.ringFrame}
                  src={`https://overengineering.kognise.dev/embed/claire?${light
                    ? 'text_color=%236b6385&link_color=%23d0703e&on_link_color=%23f4f0e6'
                    : 'text_color=%23a9b2cf&link_color=%23ffb38a&on_link_color=%230b1530'}&border_color=transparent&font_size=13px`}
                  title="overengineeRING webring"
                  width="330"
                  height="80"
                  frameBorder="0"
                />
              </div>
            </div>
          </div>
        ) : null}

        <div className={s.sticker} aria-hidden="true" style={{ top: 60 }}>
          <div style={{ color: '#ffd27a', fontWeight: 700, fontSize: 19, letterSpacing: '.04em' }}>BLEACHERS</div>
          <div style={{ color: '#ff8fb8', fontSize: 10, letterSpacing: '.5em', marginTop: 3 }}>FOREVER</div>
        </div>

        {/* DESKTOP ICONS: the marks themselves, no app tiles.
            the ones i use most sit bottom-left under the glance column; the rest on the right */}
        {[['right', DESK_ICONS]].map(([side, ids]) => (
          <div key={side} className={side === 'left' ? s.foldersLeft : s.folders}>
            {ids.map((id) => {
              if (id === 'photos') {
                return (
                  <button key={id} type="button" className={s.folder} onClick={() => launch('photos')} aria-label="open the photos folder">
                    <span ref={(el) => { iconEls.current.photos = el; }} className={s.folderIcon}><PixelIcon id="photos" size={44} /></span>
                    <span className={s.folderLabel}>photos</span>
                  </button>
                );
              }
              if (id === 'htmaa') {
                return (
                  <a key={id} className={s.folder} href="https://htmaa.clairebookworm.com/" target="_blank" rel="noreferrer" aria-label="how to make (almost) anything — my fab class site, opens in a new tab" title="how to make (almost) anything" style={{ textDecoration: 'none' }}>
                    <span className={s.folderIcon}><PixelIcon id="htmaa" size={44} /></span>
                    <span className={s.folderLabel}>htmaa ↗</span>
                  </a>
                );
              }
              const a = moreById(id) || appById(id) || SYS[id];
              if (!a) return null;
              return (
                <button key={id} type="button" className={s.folder} onClick={() => launch(id)} aria-label={`open ${a.label}`}>
                  <span ref={(el) => { iconEls.current[id] = el; }} className={s.folderIcon}>{moreById(id) ? <DeskIcon app={a} size={44} /> : <PixelIcon id={id} size={44} />}</span>
                  <span className={s.folderLabel}>{a.label}</span>
                </button>
              );
            })}
          </div>
        ))}

        {/* WINDOWS */}
        {wins.map((w) => {
          // the window takes the app's own background, so no light edge shows around dark apps
          const wm = moreById(w.id);
          const winBg = w.id === 'radio' ? '#11151f' : w.id === 'aboutos' ? (light ? '#ececec' : '#2b2b2e') : wm && wm.theme ? themeOf(wm).bg : undefined;
          const darkApp = w.id === 'terminal' || (winBg && parseInt(winBg.slice(1, 3), 16) + parseInt(winBg.slice(3, 5), 16) + parseInt(winBg.slice(5, 7), 16) < 300);
          const cls = [s.win, w.anim === 'none' ? s.winStill : '', w.leaving === 'close' ? s.winClose : '', w.leaving === 'min' ? s.winMin : '', w.id === topWin?.id ? '' : s.winBack, darkApp ? s.winDark : '', w.id === 'aboutos' ? s.winFlat : ''].join(' ');
          const docApp = ['writing', 'notes', 'projects', 'photos'].includes(w.id);
          return (
            <div
              key={w.key}
              role="dialog"
              aria-label={title(w)}
              className={cls}
              onPointerDownCapture={() => focus(w.id)}
              style={{ left: w.x, top: w.y, width: w.w, height: w.h, zIndex: w.z, '--fx': w.fx, '--fy': w.fy, transition: dragging ? 'none' : undefined, ...(winBg ? { background: winBg } : {}) }}
            >
              <div className={s.titlebar} {...handles(w.id, 'move')} onDoubleClick={() => toggleMax(w.id)}>
                <div className={s.lights}>
                  <button type="button" className={s.light} style={{ background: '#ff6f91' }} onClick={() => remove(w.id, 'close')} aria-label="close"><Ico name="close" size={9} weight={3.2} /></button>
                  <button type="button" className={s.light} style={{ background: '#ffd84d' }} onClick={() => remove(w.id, 'min')} aria-label="minimize"><Ico name="minus" size={9} weight={3.2} /></button>
                  <button type="button" className={s.light} style={{ background: '#6fe0b0' }} onClick={() => toggleMax(w.id)} aria-label={w.max ? 'restore size' : 'fill the screen'}><Ico name="expand" size={8} /></button>
                </div>
                <span className={s.winTitle}>{title(w)}</span>
              </div>
              <div className={s.winBody} style={{ flex: 1, minHeight: 0, overflowY: docApp || ['terminal', 'claudeapp', 'messages', 'trash', 'downloads', 'safari', 'radio', 'spotify'].includes(w.id) ? 'hidden' : 'auto' }}>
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
            {DESK_DOCK.map((id) => {
              const a = appById(id) || moreById(id) || SYS[id];
              if (!a) return null;
              return (
                <button key={id} type="button" className={s.dockBtn} onClick={() => launch(id)} aria-label={`open ${a.label}`}>
                  <span ref={(el) => { iconEls.current[id] = el; }} className={`${s.dockIcon} ${bounce === id ? s.bounce : ''}`}>
                    {moreById(id) ? <MoreIcon app={a} size={52} /> : <AppIcon app={a} size={52} />}
                  </span>
                  <span className={s.dockLabel}>{a.label}</span>
                  <span className={s.dot} style={{ opacity: live.some((w) => w.id === id) ? 1 : 0 }} />
                </button>
              );
            })}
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
        {spot ? <Spotlight open={spot} onClose={() => setSpot(false)} posts={posts} notes={notes} onApp={(id) => launch(id)} onRoute={(u) => router.push(u, undefined, { scroll: false })} /> : null}

      </div>

      {/* LOCK SCREEN */}
      {lockGone ? null : (
        <div className={`${s.lock} ${unlocked ? s.lockGone : ''}`} onClick={() => unlock('about')}>
          <div className={s.lockDate}>{date}</div>
          <div className={s.lockClock} suppressHydrationWarning>{time}</div>
          <div className={s.notes}>
            <LockPlayer listen={listen} className={s.glass} compact={vp.h < 820} onOpen={() => unlock('spotify')} />
            {[
              { app: 'about', icon: 'about', meta: 'recently!', text: NOW_LINE },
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

      <WormLayer active={unlocked} color={wormColor} showWorm={wormOn} />
    </div>
  );
}
