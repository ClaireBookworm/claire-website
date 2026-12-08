import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import p from './phone.module.css';
import VaporwaveBackdrop from '../VaporwaveBackdrop';
import { randomWormColor } from './Worm';
import { APPS, appById, AppIcon, PhoneBody, Avatar, NOW_LINE, READING } from './apps';
import { PIXEL_ICONS, PixelIcon } from './pixelIcons';
import LockPlayer from './LockPlayer';
import { PhoneReader, ProjectsBody, PhotosBody } from './docs';
import { URL_APPS } from './Desktop';
import { useListening, listenLabel, fromLine } from './useListening';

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
  const [docs, setDocs] = useState({});
  const [island, setIsland] = useState(false);
  const listen = useListening();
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
  const onDown = (e) => {
    if (unlocked) return;
    start.current = e.clientY;
    setSettling(false);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  };
  const onMove = (e) => { if (start.current != null) setDragY(Math.min(0, e.clientY - start.current)); };
  const onUp = () => {
    if (start.current == null) return;
    const dy = dragY;
    start.current = null;
    setSettling(true);
    if (dy < -90) unlock();
    else setDragY(0);
  };

  // back to the lock screen
  const logout = () => {
    try { window.sessionStorage.removeItem('claireos-in'); } catch (e) { /* ignore */ }
    setApp(null); setIsland(false); setExpanded(false);
    setSettling(false); setDragY(0); setLockGone(false); setUnlocked(false);
    if (path && path.split('?')[0] !== '/') router.push('/', undefined, { scroll: false });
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
    { app: 'about', icon: 'about', meta: 'right now', text: NOW_LINE },
    { app: 'writing', icon: 'writing', meta: 'cold-brew-blog', text: latest ? `new post: “${latest.title}”` : 'new post' },
    { app: 'recs', icon: 'recs', meta: 'keep reading', text: `${READING.title} by ${READING.author}` },
  ];
  const cur = app ? appById(app) : null;
  const single = route && route.single && route.app === app;
  const actions = { open: (id) => openAppAt(id, null), party: setParty, feed: () => {} };

  const appBody = () => {
    if (app === 'writing') return <PhoneReader kind="writing" list={posts} doc={docs.writing} single={single} />;
    if (app === 'notes') return <PhoneReader kind="notes" list={notes} doc={docs.notes} single={single} />;
    if (app === 'projects') return <ProjectsBody compact />;
    if (app === 'photos') return <PhotosBody compact />;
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
        <div className={p.status}>
          <span className={p.statusTime} suppressHydrationWarning>{time}</span>
          <button type="button" className={p.press} onClick={logout} style={{ border: 0, background: 'none', color: '#fff', font: 'inherit', fontSize: 13.5, padding: '6px 2px', cursor: 'pointer', opacity: 0.9 }} aria-label="log out (back to the lock screen)">⏻ log out</button>
        </div>

        {/* the listening "island" — tap to expand */}
        <button type="button" className={`${p.island} ${island ? p.islandOpen : ''}`} onClick={() => setIsland(!island)} aria-expanded={island} aria-label={`${listenLabel(listen)}: ${listen.track} by ${listen.artist}`}>
          {island ? (
            <span style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {listen.artBig || listen.art ? <img src={listen.artBig || listen.art} alt="" width={52} height={52} style={{ borderRadius: 12, flex: 'none' }} /> : <span aria-hidden="true" style={{ width: 52, height: 52, borderRadius: 12, flex: 'none', background: 'linear-gradient(135deg,#ff6ec7,#2f5bff)' }} />}
                <span style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                  <span style={{ display: 'block', fontSize: 11.5, opacity: 0.6 }}>{listenLabel(listen)}</span>
                  <span style={{ display: 'block', fontWeight: 600, fontSize: 16, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{listen.track}</span>
                  <span style={{ display: 'block', fontSize: 13.5, opacity: 0.7, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{listen.album ? `${listen.artist} — ${listen.album}` : listen.artist}</span>
                </span>
              </span>
              {listen.live && listen.from ? <a href={listen.from.url} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className={p.islandRow}>{fromLine(listen.from)} ↗</a> : null}
              {listen.live && listen.lastAlbum ? <a href={listen.lastAlbum.url} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className={p.islandRow}>last album: {listen.lastAlbum.name} · {listen.lastAlbum.artist} ↗</a> : null}
              <a href={listen.url} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className={p.islandRow} style={{ color: '#1ed760' }}>open in spotify ↗</a>
            </span>
          ) : (
            <>
              {listen.art ? <img src={listen.art} alt="" width={20} height={20} style={{ borderRadius: 6, flex: 'none' }} /> : <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: 6, flex: 'none', background: 'linear-gradient(135deg,#ff6ec7,#2f5bff)' }} />}
              <span style={{ flex: 1, minWidth: 0, fontSize: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'left' }}>{listen.track}</span>
              {listen.isPlaying ? <span className={p.eq} aria-hidden="true"><i /><i /><i /></span> : <span aria-hidden="true" style={{ fontSize: 12, opacity: 0.7 }}>♪</span>}
            </>
          )}
        </button>

        <span className={p.wordmark}>CLAIRE OS</span>

        <button type="button" className={`${p.widget} ${p.glass} ${p.press}`} style={{ marginTop: 10, gap: 14, alignItems: 'center' }} onClick={(e) => openAppAt('about', e.currentTarget)}>
          <Avatar size={54} radius={14} />
          <span>
            <span style={{ display: 'block', fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 21 }}>claire wang</span>
            <span style={{ display: 'block', fontSize: 13.5, lineHeight: 1.35, opacity: 0.9 }}>{NOW_LINE}</span>
          </span>
        </button>

        <button type="button" className={`${p.widget} ${p.press}`} onClick={(e) => { setOriginFrom(e.currentTarget); if (latest) router.push(`/posts/${latest.id}`, undefined, { scroll: false }); }} style={{ marginTop: 10, padding: '10px 14px', gap: 10, alignItems: 'baseline', background: 'rgba(253,251,255,.92)', color: '#1d1430', border: 0 }}>
          <span style={{ fontSize: 10.5, color: '#c2187a', letterSpacing: '.06em', flex: 'none' }}>NEW POST</span>
          <span style={{ fontFamily: "'Newsreader', serif", fontSize: 17, lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{latest ? latest.title : 'cold-brew-blog'}</span>
        </button>

        <div className={p.grid}>
          {APPS.filter((a) => !DOCK.includes(a.id)).map((a) => (
            <button key={a.id} type="button" className={`${p.appBtn} ${p.press}`} onClick={(e) => openAppAt(a.id, e.currentTarget.firstChild)} aria-label={`open ${a.label}`}>
              <AppIcon app={a} size={60} />
              <span className={p.appLabel}>{a.label}</span>
            </button>
          ))}
          <a className={`${p.appBtn} ${p.press}`} href="https://htmaa.clairebookworm.com/" target="_blank" rel="noreferrer" aria-label="how to make (almost) anything, opens in a new tab" style={{ textDecoration: 'none', color: '#fff' }}>
            <span style={{ width: 60, height: 60, borderRadius: 14, background: PIXEL_ICONS.htmaa.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.7), inset 0 -2px 6px rgba(0,0,0,.08), 0 6px 14px rgba(10,0,30,.28)' }}><PixelIcon id="htmaa" size={43} /></span>
            <span className={p.appLabel}>htmaa ↗</span>
          </a>
        </div>

        <div className={`${p.dock} ${p.glass}`}>
          {DOCK.map((id) => {
            const a = appById(id);
            return (
              <button key={id} type="button" className={`${p.appBtn} ${p.press}`} onClick={(e) => openAppAt(id, e.currentTarget.firstChild)} aria-label={`open ${a.label} from the dock`}>
                <AppIcon app={a} size={56} />
                <span className={p.appLabel}>{a.label}</span>
              </button>
            );
          })}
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
            <div style={{ marginBottom: 10 }}><LockPlayer listen={listen} className={p.glass} compact /></div>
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
            <button type="button" className={`${p.swipe} ${p.hint}`} onClick={() => unlock()}>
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
