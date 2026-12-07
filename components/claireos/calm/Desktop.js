import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import s from './calm.module.css';
import VaporwaveBackdrop from '../VaporwaveBackdrop';
import WormLayer from './WormLayer';
import { IdleWorm, randomWormColor } from './Worm';
import { APPS, appById, AppIcon, WindowBody, PixelFace, ON_REPEAT, RADIO, NOW_LINE } from './apps';
import { ReaderBody, ProjectsBody } from './docs';

const MOODS = [
  { name: 'happy', color: '#ff9f43', face: '♥' },
  { name: 'excited', color: '#ff6f91', face: '!!' },
  { name: 'full', color: '#5ce6b5', face: '✦' },
  { name: 'sleepy', color: '#b9a6ff', face: 'z' },
];

// Apps that have their own URL. Opening them navigates; the URL opens the window.
export const URL_APPS = { writing: '/writing', notes: '/notes', projects: '/gallery' };

const SIZES = {
  about: [640, 660], projects: [920, 640], writing: [980, 680], notes: [920, 660],
  radio: [480, 320], recs: [480, 330], terminal: [600, 420], contact: [460, 320],
};
const MIN_W = 360;
const MIN_H = 240;
const TITLE = { writing: 'cold-brew-blog', notes: 'notes/', projects: 'projects/' };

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
  const [moodIdx, setMoodIdx] = useState(0);
  const [wormColor] = useState(randomWormColor);
  const [city, setCity] = useState(null);
  const [docs, setDocs] = useState({});
  const [dragging, setDragging] = useState(false);

  const iconEls = useRef({});
  const topZ = useRef(20);
  const op = useRef(null); // current drag / resize
  const pendingAnim = useRef(null);
  const booted = useRef(false);
  const demo = useMemo(() => typeof window !== 'undefined' && /[?&]worms=demo/.test(window.location.search), []);
  const mood = MOODS[moodIdx];

  const glanceOn = vp.w >= 1180;
  const areaFor = (w, h, avoidGlance) => ({ l: avoidGlance && w >= 1180 ? 500 : 16, t: 44, r: w - 16, b: h - 118 });
  const area = areaFor(vp.w, vp.h, true);

  const iconCenter = (id) => {
    const el = iconEls.current[id];
    if (!el) return { x: vp.w / 2, y: vp.h - 40 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  // ---------- windows ----------
  const makeWin = (id, anim, count) => {
    const [dw, dh] = SIZES[id] || [560, 400];
    // measured now, not from state: the first window can open before state catches up
    const A = areaFor(window.innerWidth, window.innerHeight, count === 0);
    const w = Math.min(dw, A.r - A.l);
    const h = Math.min(dh, A.b - A.t);
    const off = (count % 5) * 28;
    const x = Math.max(A.l, Math.min(A.l + Math.max(0, (A.r - A.l - w) / 2) + off, A.r - w));
    const y = Math.max(A.t, Math.min(A.t + 16 + off, A.b - h));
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
    return { ...w, prev: { x: w.x, y: w.y, w: w.w, h: w.h }, x: area.l, y: area.t, w: area.r - area.l, h: area.b - area.t, max: true, anim: 'none' };
  }));

  useEffect(() => {
    setWins((ws) => ws.map((w) => {
      const nw = Math.min(w.w, vp.w - 32);
      const nh = Math.min(w.h, vp.h - 44 - 118);
      return { ...w, w: nw, h: nh, x: Math.max(16, Math.min(w.x, vp.w - nw - 16)), y: Math.max(44, Math.min(w.y, vp.h - 118 - nh)) };
    }));
  }, [vp.w, vp.h]);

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
      const nw = o.kind.includes('r') ? Math.max(MIN_W, o.w + dx) : w.w;
      const nh = o.kind.includes('b') ? Math.max(MIN_H, o.h + dy) : w.h;
      return { ...w, w: nw, h: nh, max: false, anim: 'none' };
    }));
  };
  const endOp = () => { op.current = null; setDragging(false); };
  const handles = (id, kind) => ({ onPointerDown: (e) => startOp(e, id, kind), onPointerMove: moveOp, onPointerUp: endOp, onPointerCancel: endOp });

  const feed = () => setMoodIdx((m) => (m + 1) % MOODS.length);
  const actions = { open: launch, party: setParty, feed };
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
    return <WindowBody id={w.id} posts={posts} notes={notes} actions={actions} />;
  };
  const title = (w) => {
    const d = docs[w.id];
    if ((w.id === 'writing' || w.id === 'notes') && d && d.view === 'doc' && d.doc) return `${TITLE[w.id]} — ${d.doc.title}`;
    return TITLE[w.id] || appById(w.id).title;
  };

  return (
    <div className={s.root}>
      <div className={`${s.desk} ${unlocked ? '' : s.deskLocked}`}>
        {party ? <VaporwaveBackdrop titleSize="60px" /> : (
          <div className={s.wall} aria-hidden="true"><div className={s.sun} /><div className={s.floor} /></div>
        )}

        {/* MENU BAR */}
        <div className={s.menubar}>
          <span className={s.mbItem} aria-hidden="true"><IdleWorm length={26} width={7} color={mood.color} speed={0.6} /></span>
          <span className={`${s.mbItem} ${s.brand}`}>claire os</span>
          {topWin ? <span className={s.mbItem} style={{ fontWeight: 600 }}>{appById(topWin.id).label}</span> : null}
          <span style={{ marginLeft: 'auto' }} />
          <span className={s.mbItem} title={demo ? 'simulated visitors (demo)' : 'other visitors show up here once multiplayer is on'}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#6fe0b0', boxShadow: '0 0 6px #6fe0b0' }} />
            {presence === 1 ? 'just you' : `${presence} worms here`}
          </span>
          <button type="button" className={`${s.mbItem} ${np ? s.mbOn : ''}`} onClick={() => setNp((v) => !v)} aria-expanded={np}>
            ♪ {ON_REPEAT[0].artist} — {ON_REPEAT[0].track}
          </button>
          <span className={s.mbItem} style={{ gap: 8 }}>
            <span style={{ fontSize: 12, opacity: 0.85 }}>{party ? 'party' : 'calm'}</span>
            <button type="button" className={`${s.switch} ${party ? s.switchOn : ''}`} onClick={() => setParty(!party)} aria-label={party ? 'switch to calm mode' : 'switch to party mode'} aria-pressed={party}><span className={s.knob} /></button>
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
          <div className={s.glance}>
            {party ? null : (<><div className={s.wordmark}>CLAIRE<br />OS</div><div className={s.kana}>クレア・オーエス</div></>)}
            <div className={s.glanceRows} style={party ? { marginTop: 160 } : null}>
              <div className={s.glanceRow}><span className={s.glanceKey}>now</span><span>{NOW_LINE}</span></div>
              {latest ? (
                <div className={s.glanceRow}><span className={s.glanceKey}>wrote</span><button type="button" className={s.glanceLink} onClick={() => { pendingAnim.current = 'writing'; router.push(`/posts/${latest.id}`, undefined, { scroll: false }); }} style={{ fontFamily: "'Newsreader', serif", fontSize: 18 }}>“{latest.title}”</button></div>
              ) : null}
              <div className={s.glanceRow}><span className={s.glanceKey}>on air</span><button type="button" className={s.glanceLink} onClick={() => launch('radio')}>{RADIO.name}</button></div>
              <div className={s.glanceRow}><span className={s.glanceKey}>worm</span><span>{mood.name} {mood.face}</span></div>
            </div>
          </div>
        ) : null}

        <div className={s.sticker} aria-hidden="true" style={{ top: party ? 72 : 60 }}>
          <div style={{ color: '#ffd84d', fontWeight: 700, fontSize: 19, letterSpacing: '.04em' }}>BLEACHERS</div>
          <div style={{ color: '#ff6ec7', fontSize: 10, letterSpacing: '.5em', marginTop: 3 }}>FOREVER</div>
        </div>

        {/* WINDOWS */}
        {wins.map((w) => {
          const cls = [s.win, party ? s.winParty : '', w.anim === 'none' ? s.winStill : '', w.leaving === 'close' ? s.winClose : '', w.leaving === 'min' ? s.winMin : '', w.id === topWin?.id ? '' : s.winBack, w.id === 'terminal' ? s.winDark : ''].join(' ');
          const docApp = ['writing', 'notes', 'projects'].includes(w.id);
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
              <div className={s.winBody} style={{ flex: 1, minHeight: 0, overflowY: docApp || w.id === 'terminal' ? 'hidden' : 'auto' }}>
                {body(w)}
              </div>
              <span className={s.edgeR} aria-hidden="true" {...handles(w.id, 'r')} />
              <span className={s.edgeB} aria-hidden="true" {...handles(w.id, 'b')} />
              <span className={s.grip} aria-hidden="true" {...handles(w.id, 'rb')} />
            </div>
          );
        })}

        {/* DOCK */}
        <div className={s.dockWrap}>
          <nav className={`${s.dock} ${s.glass}`} aria-label="apps">
            {APPS.map((a, i) => (
              <div key={a.id} style={{ display: 'contents' }}>
                {i === APPS.length - 1 ? <span className={s.dockSep} aria-hidden="true" /> : null}
                <button type="button" className={s.dockBtn} onClick={() => launch(a.id)} aria-label={`open ${a.label}`}>
                  <span ref={(el) => { iconEls.current[a.id] = el; }} className={`${s.dockIcon} ${bounce === a.id ? s.bounce : ''}`}>
                    <AppIcon app={a} size={52} />
                  </span>
                  <span className={s.dockLabel}>{a.label}</span>
                  <span className={s.dot} style={{ opacity: live.some((w) => w.id === a.id) ? 1 : 0 }} />
                </button>
              </div>
            ))}
          </nav>
        </div>

        {/* the worm, no commentary */}
        {unlocked ? (
          <div className={s.guide}>
            <button type="button" onClick={feed} aria-label={`feed the worm (it is ${mood.name})`} className={s.press} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }}>
              <IdleWorm length={78} width={16} color={mood.color} />
            </button>
          </div>
        ) : null}
      </div>

      {/* LOCK SCREEN */}
      {lockGone ? null : (
        <div className={`${s.lock} ${unlocked ? s.lockGone : ''}`} onClick={() => unlock('about')}>
          <div className={s.lockDate}>{date}</div>
          <div className={s.lockClock} suppressHydrationWarning>{time}</div>
          <div className={s.notes}>
            {[
              { app: latest ? `/posts/${latest.id}` : 'writing', icon: 'writing', meta: 'cold-brew-blog', text: latest ? `new post: “${latest.title}”` : 'new post' },
              { app: 'about', icon: 'radio', meta: 'now playing', text: `${ON_REPEAT[0].artist} — ${ON_REPEAT[0].track}` },
              { app: 'about', icon: 'about', meta: 'right now', text: NOW_LINE },
              { app: 'radio', icon: 'radio', meta: 'on air weekly', text: `${RADIO.name} · ${RADIO.when}` },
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
            <div className={s.avatar} style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><PixelFace size={72} radius={36} /></div>
            <div style={{ fontFamily: "'Pixelify Sans', sans-serif", fontSize: 20, fontWeight: 600 }}>claire wang</div>
            <button type="button" className={`${s.glass} ${s.press}`} onClick={(e) => { e.stopPropagation(); unlock('about'); }} style={{ borderRadius: 999, padding: '10px 20px', color: '#fff', font: 'inherit', fontSize: 14.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 14, height: 14, borderRadius: '50%', background: wormColor, boxShadow: `0 0 8px ${wormColor}` }} />
              click anywhere to log in
            </button>
            <div style={{ fontSize: 12.5, opacity: 0.8 }}>you&apos;ll get a worm for a cursor</div>
          </div>
        </div>
      )}

      <WormLayer active={unlocked} color={wormColor} label={city || (demo ? 'you' : '')} demo={demo} getSpots={getSpots} />
    </div>
  );
}
