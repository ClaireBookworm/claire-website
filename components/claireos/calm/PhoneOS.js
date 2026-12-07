import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import p from './phone.module.css';
import VaporwaveBackdrop from '../VaporwaveBackdrop';
import { IdleWorm, randomWormColor } from './Worm';
import { APPS, appById, AppIcon, PhoneBody, PixelFace, ON_REPEAT, RADIO, NOW_LINE } from './apps';
import { PhoneReader, ProjectsBody } from './docs';
import { URL_APPS } from './Desktop';

const DOCK = ['about', 'writing', 'radio', 'contact'];

export default function PhoneOS({ os, route, path, party, setParty }) {
  const router = useRouter();
  const posts = os.posts || [];
  const notes = os.notes || [];
  const [startIn] = useState(() => {
    let back = false;
    try { back = window.sessionStorage.getItem('claireos-in') === '1'; } catch (e) { /* ignore */ }
    return back || (path && path.split('?')[0] !== '/');
  });
  const [now, setNow] = useState(() => new Date());
  const [unlocked, setUnlocked] = useState(startIn);
  const [lockGone, setLockGone] = useState(startIn);
  const [dragY, setDragY] = useState(0);
  const [settling, setSettling] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [app, setApp] = useState(null);
  const [animate, setAnimate] = useState(true);
  const [closing, setClosing] = useState(false);
  const [origin, setOrigin] = useState({ x: '50%', y: '50%' });
  const [ripples, setRipples] = useState([]);
  const [wormColor] = useState(randomWormColor);
  const [fed, setFed] = useState(0);
  const [docs, setDocs] = useState({});
  const start = useRef(null);
  const rootRef = useRef(null);
  const rid = useRef(1);
  const booted = useRef(false);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    if (startIn) { try { window.sessionStorage.setItem('claireos-in', '1'); } catch (e) { /* ignore */ } }
    setTimeout(() => { booted.current = true; }, 50);
    return () => clearInterval(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // the URL opens writing / notes / projects
  useEffect(() => {
    if (route && route.doc) setDocs((d) => ({ ...d, [route.app]: route.doc }));
    if (route && route.app) {
      setAnimate(booted.current && app !== route.app);
      setClosing(false);
      setApp(route.app);
    }
  }, [path]); // eslint-disable-line react-hooks/exhaustive-deps

  const setOriginFrom = (el) => {
    if (el && rootRef.current) {
      const r = el.getBoundingClientRect();
      const root = rootRef.current.getBoundingClientRect();
      setOrigin({ x: `${r.left + r.width / 2 - root.left}px`, y: `${r.top + r.height / 2 - root.top}px` });
    } else {
      setOrigin({ x: '50%', y: '60%' });
    }
  };

  const openAppAt = (id, el) => {
    setOriginFrom(el);
    if (URL_APPS[id]) { router.push(URL_APPS[id], undefined, { scroll: false }); return; }
    setAnimate(true);
    setClosing(false);
    setApp(id);
  };
  const closeApp = () => {
    setClosing(true);
    const wasUrl = URL_APPS[app];
    setTimeout(() => { setApp(null); setClosing(false); }, 330);
    if (wasUrl) router.push('/', undefined, { scroll: false });
  };

  const unlock = (then) => {
    setSettling(true);
    setDragY(-window.innerHeight);
    setUnlocked(true);
    setTimeout(() => setLockGone(true), 460);
    try { window.sessionStorage.setItem('claireos-in', '1'); } catch (e) { /* ignore */ }
    if (then) setTimeout(() => openAppAt(then, null), 380);
  };

  // swipe up on the lock screen
  const onDown = (e) => { if (!unlocked) { start.current = e.clientY; setSettling(false); } };
  const onMove = (e) => { if (start.current != null) setDragY(Math.min(0, e.clientY - start.current)); };
  const onUp = () => {
    if (start.current == null) return;
    const dy = dragY;
    start.current = null;
    setSettling(true);
    if (dy < -90) unlock();
    else setDragY(0);
  };

  const onTap = (e) => {
    if (!unlocked) return;
    const root = rootRef.current.getBoundingClientRect();
    const id = rid.current++;
    setRipples((r) => [...r.slice(-8), { id, x: e.clientX - root.left, y: e.clientY - root.top }]);
    setTimeout(() => setRipples((r) => r.filter((q) => q.id !== id)), 800);
  };

  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M$/i, '');
  const date = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  const latest = posts[0];
  const notesList = [
    { app: 'writing', icon: 'writing', meta: 'cold-brew-blog', text: latest ? `new post: “${latest.title}”` : 'new post' },
    { app: 'about', icon: 'radio', meta: 'now playing', text: `${ON_REPEAT[0].artist} — ${ON_REPEAT[0].track}` },
    { app: 'about', icon: 'about', meta: 'right now', text: NOW_LINE },
    { app: 'radio', icon: 'radio', meta: 'on air weekly', text: `${RADIO.name} · ${RADIO.when}` },
  ];
  const cur = app ? appById(app) : null;
  const single = route && route.single && route.app === app;
  const wormMood = ['#ff9f43', '#ff6f91', '#5ce6b5', '#b9a6ff'][fed % 4];
  const actions = { open: (id) => openAppAt(id, null), party: setParty, feed: () => setFed((f) => f + 1) };

  const appBody = () => {
    if (app === 'writing') return <PhoneReader kind="writing" list={posts} doc={docs.writing} single={single} />;
    if (app === 'notes') return <PhoneReader kind="notes" list={notes} doc={docs.notes} single={single} />;
    if (app === 'projects') return <ProjectsBody compact />;
    return <PhoneBody id={app} posts={posts} notes={notes} actions={actions} />;
  };
  const back = single
    ? { label: app === 'writing' ? 'writing' : 'notes', go: () => router.push(URL_APPS[app], undefined, { scroll: false }) }
    : { label: 'home', go: closeApp };

  return (
    <div ref={rootRef} className={p.phone} onPointerDown={onTap}>
      {party ? <VaporwaveBackdrop titleSize="34px" /> : <div className={p.wall} aria-hidden="true"><div className={p.sun} /></div>}

      {/* HOME */}
      <div className={`${p.home} ${!unlocked ? p.homeLocked : ''} ${app && !closing ? p.homeBehind : ''}`} aria-hidden={!unlocked || !!app}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span className={p.wordmark}>CLAIRE OS</span>
          <button type="button" onClick={() => setParty(!party)} className={p.press} style={{ border: 0, background: 'none', color: '#ffc6ea', font: 'inherit', fontSize: 13, padding: 6, cursor: 'pointer' }} aria-pressed={party}>{party ? 'party ✦' : 'calm'}</button>
        </div>

        <button type="button" className={`${p.widget} ${p.glass} ${p.press}`} style={{ marginTop: 14, gap: 14, alignItems: 'center' }} onClick={(e) => openAppAt('about', e.currentTarget)}>
          <PixelFace size={54} radius={14} />
          <span>
            <span style={{ display: 'block', fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 21 }}>claire wang</span>
            <span style={{ display: 'block', fontSize: 13.5, lineHeight: 1.35, opacity: 0.9 }}>{NOW_LINE}</span>
          </span>
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 12, marginTop: 12 }}>
          <a href="https://open.spotify.com/user/rsjahryaqu08yocko5k5cfd9s" target="_blank" rel="noreferrer" className={`${p.widget} ${p.press}`} style={{ flexDirection: 'column', gap: 8, height: 120, boxSizing: 'border-box', background: 'rgba(20,7,31,.72)', WebkitBackdropFilter: 'blur(20px)', backdropFilter: 'blur(20px)' }}>
            <span style={{ fontSize: 11, color: '#ffd84d', letterSpacing: '.06em' }}>ON REPEAT</span>
            <span aria-hidden="true" style={{ width: 38, height: 38, borderRadius: 9, background: 'linear-gradient(135deg,#ff6ec7,#2f5bff)' }} />
            <span style={{ fontSize: 13, lineHeight: 1.2 }}><b style={{ fontWeight: 600 }}>{ON_REPEAT[0].track}</b><br />{ON_REPEAT[0].artist}</span>
          </a>
          <button type="button" className={`${p.widget} ${p.press}`} onClick={(e) => { setOriginFrom(e.currentTarget); if (latest) router.push(`/posts/${latest.id}`, undefined, { scroll: false }); }} style={{ flexDirection: 'column', gap: 6, height: 120, boxSizing: 'border-box', background: 'rgba(253,251,255,.92)', color: '#1d1430', border: 0 }}>
            <span style={{ fontSize: 11, color: '#c2187a', letterSpacing: '.06em' }}>NEW POST</span>
            <span style={{ fontFamily: "'Newsreader', serif", fontSize: 18, lineHeight: 1.15 }}>{latest ? latest.title : 'cold-brew-blog'}</span>
          </button>
        </div>

        <div className={p.grid}>
          {APPS.map((a) => (
            <button key={a.id} type="button" className={`${p.appBtn} ${p.press}`} onClick={(e) => openAppAt(a.id, e.currentTarget.firstChild)} aria-label={`open ${a.label}`}>
              <AppIcon app={a} size={60} />
              <span className={p.appLabel}>{a.label}</span>
            </button>
          ))}
        </div>

        <div className={`${p.dock} ${p.glass}`}>
          {DOCK.map((id) => {
            const a = appById(id);
            return (
              <button key={id} type="button" className={`${p.appBtn} ${p.press}`} onClick={(e) => openAppAt(id, e.currentTarget.firstChild)} aria-label={`open ${a.label} from the dock`}>
                <AppIcon app={a} size={60} />
              </button>
            );
          })}
          <button type="button" onClick={() => setFed((f) => f + 1)} aria-label="feed the worm" className={p.press} style={{ position: 'absolute', right: 26, top: -24, border: 0, background: 'none', padding: 0, cursor: 'pointer' }}>
            <IdleWorm length={52} width={12} color={wormMood} />
          </button>
        </div>
      </div>

      {/* APP — zooms out of its icon */}
      {cur ? (
        <div className={`${p.app} ${closing ? p.appOut : ''}`} style={{ '--ox': origin.x, '--oy': origin.y, animation: !animate && !closing ? 'none' : undefined }} role="dialog" aria-label={cur.title}>
          <div className={p.nav}>
            <button type="button" className={p.back} onClick={back.go}><span style={{ fontSize: 26, lineHeight: 1, marginTop: -2 }}>‹</span> {back.label}</button>
            {single ? null : <div className={p.largeTitle}>{cur.label}</div>}
          </div>
          <div className={p.appScroll} key={single && docs[app] ? docs[app].id : app}>
            {appBody()}
          </div>
          <button type="button" className={p.homeBar} onClick={closeApp} aria-label="back to home"><span className={p.bar} style={{ display: 'block', background: '#1d1430' }} /></button>
        </div>
      ) : null}

      {/* LOCK — swipe up (or tap the bar) */}
      {lockGone ? null : (
        <div
          className={`${p.lock} ${settling ? p.lockSettle : ''}`}
          style={{ transform: `translateY(${dragY}px)`, opacity: unlocked ? 0.4 : 1 }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <div className={p.sun} aria-hidden="true" style={{ zIndex: -1 }} />
          <div className={p.date}>{date}</div>
          <div className={p.clock} suppressHydrationWarning>{time}</div>

          <div className={p.stack}>
            {notesList.map((n, i) => {
              const a = appById(n.icon);
              const hiddenBelow = !expanded && i > 2;
              const peek = !expanded && i > 0;
              return (
                <button
                  key={n.meta}
                  type="button"
                  className={`${p.note} ${p.glass}`}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => { if (!expanded) setExpanded(true); else unlock(n.app); }}
                  style={{
                    marginTop: i === 0 ? 0 : (expanded ? 8 : -58),
                    transform: peek ? `scale(${1 - i * 0.05})` : 'none',
                    opacity: hiddenBelow ? 0 : (peek ? 0.7 : 1),
                    position: 'relative',
                    zIndex: 10 - i,
                    pointerEvents: hiddenBelow ? 'none' : 'auto',
                  }}
                  aria-label={expanded ? `${n.meta}: ${n.text}` : 'show notifications'}
                >
                  <span style={{ visibility: peek ? 'hidden' : 'visible', display: 'flex' }}><AppIcon app={a} size={36} radius={10} style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6)' }} /></span>
                  <span style={{ flex: 1, minWidth: 0, visibility: peek ? 'hidden' : 'visible' }}>
                    <span className={p.noteMeta}><span>{n.meta}</span><span>now</span></span>
                    <span className={p.noteText}>{n.text}</span>
                  </span>
                </button>
              );
            })}
            {!expanded ? <div style={{ textAlign: 'center', fontSize: 12.5, opacity: 0.7, marginTop: 22 }}>tap to see more from claire</div> : null}
          </div>

          <div className={p.lockBottom}>
            <div className={p.lockButtons}>
              <span className={`${p.circle} ${p.glass}`} aria-hidden="true"><IdleWorm length={26} width={8} color={wormColor} /></span>
              <a href="https://open.spotify.com/user/rsjahryaqu08yocko5k5cfd9s" target="_blank" rel="noreferrer" className={`${p.circle} ${p.glass} ${p.press}`} onPointerDown={(e) => e.stopPropagation()} aria-label="claire's playlists on spotify" style={{ textDecoration: 'none', fontSize: 20 }}>♪</a>
            </div>
            <button type="button" className={`${p.swipe} ${p.hint}`} onPointerDown={(e) => e.stopPropagation()} onClick={() => unlock()}>
              swipe up or tap to open
              <span className={p.bar} />
            </button>
          </div>
        </div>
      )}

      {ripples.map((r) => <span key={r.id} className={p.ripple} style={{ left: r.x, top: r.y, '--c': wormColor }} />)}
    </div>
  );
}
