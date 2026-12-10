import { useEffect, useRef, useState } from 'react';
import { Ico } from './glyphs';
import { useRouter } from 'next/router';
import p from './phone.module.css';
import { randomWormColor } from './Worm';
import { APPS, appById, AppIcon, PhoneBody, Avatar, NOW_LINE, READING, ABOUT_INTRO, TILE_SHADOW } from './apps';
import { PixelIcon, NIGHT } from './pixelIcons';
import LockPlayer from './LockPlayer';
import { MORE_APPS, moreById, MorePreview, MoreIcon, themeOf } from './more';
import { resolveApp, APP_NAMES, DESKTOP_ONLY } from './appNames';
import { PhoneReader, ProjectsBody, PhotosBody } from './docs';
import { URL_APPS } from './Desktop';
import { useListening, listenLabel, fromLine } from './useListening';

const DOCK = ['about', 'writing', 'projects', 'spotify']; // spotify lives in the dock, far right
const HIDDEN = ['contact']; // its info lives on the about page now
const PAGE1_MORE = ['messages', 'claudeapp']; // more-apps promoted to the first page
const PAGE2_APPS = ['terminal']; // os apps demoted to the second page
const tile = () => undefined; // tiles are uniform navy now (AppIcon)

export default function PhoneOS({ os, route, path, light, setLight }) {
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
  const [page, setPage] = useState(0);
  const pagerRef = useRef(null);
  const [appDrag, setAppDrag] = useState(0);
  const barStart = useRef(null);
  const barMoved = useRef(false);
  const barMode = useRef(null); // 'x' (switch apps) or 'y' (go home), decided by the first few px
  const [appDragX, setAppDragX] = useState(0);
  // recently used apps, newest first, for swiping along the home bar like ios
  const hist = useRef([]);
  const histPos = useRef(0);
  const switching = useRef(false);
  const [slide, setSlide] = useState(null);
  // the about sheet: dragged down from its grabber to dismiss
  const [sheetDrag, setSheetDrag] = useState(0);
  const sheetStart = useRef(null);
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

  // the on-screen keyboard (terminal) shouldn't scroll the whole phone: keep the
  // page pinned and size the phone to what's visible above the keyboard
  useEffect(() => {
    const vv = typeof window !== 'undefined' && window.visualViewport;
    if (!vv) return undefined;
    const fit = () => {
      document.documentElement.style.setProperty('--vvh', `${Math.round(vv.height)}px`);
      if (window.scrollY || vv.offsetTop) window.scrollTo(0, 0);
    };
    fit();
    vv.addEventListener('resize', fit);
    vv.addEventListener('scroll', fit);
    return () => { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); document.documentElement.style.removeProperty('--vvh'); };
  }, []);

  const openAppAt = (id, el) => {
    setOriginFrom(el);
    if (URL_APPS[id]) { router.push(URL_APPS[id], undefined, { scroll: false }); return; }
    setAnimate(true);
    setClosing(false);
    setApp(id);
  };
  // every app you open goes to the front of the list; switching along the bar
  // walks the list without reordering it until you settle somewhere
  useEffect(() => {
    if (!app) return;
    if (switching.current) { switching.current = false; return; }
    hist.current = [app, ...hist.current.filter((x) => x !== app)];
    histPos.current = 0;
  }, [app]);
  const switchApp = (dir) => {
    const pos = histPos.current + dir;
    if (pos < 0 || pos >= hist.current.length) return;
    histPos.current = pos;
    switching.current = true;
    const id = hist.current[pos];
    setSlide(dir > 0 ? 'fromLeft' : 'fromRight');
    setTimeout(() => setSlide(null), 400);
    setClosing(false);
    if (URL_APPS[id]) { router.push(URL_APPS[id], undefined, { scroll: false }); return; }
    if (URL_APPS[app]) router.push('/', undefined, { scroll: false });
    setApp(id);
  };
  const closeApp = () => {
    if (app) { hist.current = [app, ...hist.current.filter((x) => x !== app)]; histPos.current = 0; }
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
    // no explicit pointer capture: touch already sticks to where it started,
    // and capturing here would swallow the tap on "tap to open"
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

  // swipe up on an app's home bar to close it (the content above still scrolls)
  // ...or slide along it to switch to the previous app (right) / back again (left)
  const barDown = (e) => {
    barStart.current = { x: e.clientX, y: e.clientY }; barMoved.current = false; barMode.current = null;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  };
  const barMove = (e) => {
    if (barStart.current == null) return;
    const dx = e.clientX - barStart.current.x;
    const dy = e.clientY - barStart.current.y;
    if (!barMode.current && Math.hypot(dx, dy) > 8) barMode.current = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    if (!barMode.current) return;
    barMoved.current = true;
    if (barMode.current === 'y') setAppDrag(Math.min(0, dy));
    else setAppDragX(dx);
  };
  const barUp = () => {
    if (barStart.current == null) return;
    barStart.current = null;
    const dy = appDrag; const dx = appDragX;
    setAppDrag(0); setAppDragX(0);
    if (barMode.current === 'y' && dy < -60) closeApp();
    if (barMode.current === 'x' && Math.abs(dx) > 60) switchApp(dx > 0 ? 1 : -1);
  };

  const grabDown = (e) => { sheetStart.current = e.clientY; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } };
  const grabMove = (e) => { if (sheetStart.current != null) setSheetDrag(Math.max(0, e.clientY - sheetStart.current)); };
  const grabUp = () => {
    if (sheetStart.current == null) return;
    sheetStart.current = null;
    if (sheetDrag > 110) { closeApp(); setTimeout(() => setSheetDrag(0), 360); } else setSheetDrag(0);
  };
  const barClick = () => { if (!barMoved.current) closeApp(); barMoved.current = false; };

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
    { app: 'about', icon: 'about', meta: 'recently!', text: NOW_LINE },
    { app: 'writing', icon: 'writing', meta: 'cold-brew-blog', text: latest ? `most recent post: “${latest.title}”` : 'most recent post' },
    { app: 'recs', icon: 'recs', meta: 'keep reading', text: `${READING.title} by ${READING.author}` },
  ];
  const more = app ? moreById(app) : null;
  const cur = app ? (appById(app) || more) : null;
  const single = route && route.single && route.app === app;
  const actions = { open: (id) => openAppAt(id, null), resolve: resolveApp, names: APP_NAMES.filter((n) => !['safari', 'downloads', 'trash'].includes(n)), canOpen: (id) => !DESKTOP_ONLY.includes(id), feed: () => {} };

  const appBody = () => {
    if (app === 'writing') return <PhoneReader kind="writing" list={posts} doc={docs.writing} single={single} />;
    if (app === 'notes') return <PhoneReader kind="notes" list={notes} doc={docs.notes} single={single} />;
    if (app === 'projects') return <ProjectsBody compact />;
    if (app === 'photos') return <PhotosBody compact />;
    if (more) return <MorePreview app={more} />;
    return <PhoneBody id={app} posts={posts} notes={notes} actions={actions} />;
  };
  const back = single
    ? { label: app === 'writing' ? 'writing' : 'notes', go: () => router.push(URL_APPS[app], undefined, { scroll: false }) }
    : { label: 'home', go: closeApp };

  return (
    <div ref={rootRef} className={`${p.phone} ${light ? p.dayMode : ''}`} onPointerDown={onTap}>
      <div className={p.wall} aria-hidden="true" />

      {/* HOME */}
      <div className={`${p.home} ${!unlocked ? p.homeLocked : ''} ${app && !closing ? p.homeBehind : ''}`} aria-hidden={!unlocked || !!app}>
        <div className={p.status}>
          <span className={p.statusTime} suppressHydrationWarning>{time}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <button type="button" className={p.press} onClick={() => setLight(!light)} style={{ border: 0, background: 'none', color: 'inherit', font: 'inherit', fontSize: 15, padding: '6px 1px', cursor: 'pointer', opacity: 0.9 }} aria-label={light ? 'dark mode' : 'light mode'} aria-pressed={light}><Ico name={light ? 'moon' : 'sun'} size={12} /></button>
            <button type="button" className={p.press} onClick={logout} style={{ border: 0, background: 'none', color: 'inherit', font: 'inherit', fontSize: 13.5, padding: '6px 2px', cursor: 'pointer', opacity: 0.9 }} aria-label="log out (back to the lock screen)"><span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Ico name="power" size={13} weight={2.4} />log out</span></button>
          </span>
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
              {listen.live && listen.lastAlbum && !(listen.from && listen.from.url === listen.lastAlbum.url) ? <a href={listen.lastAlbum.url} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className={p.islandRow}>last album: {listen.lastAlbum.name} · {listen.lastAlbum.artist} ↗</a> : null}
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

        <div className={p.pager} ref={pagerRef} onScroll={(e) => setPage(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
          <div className={p.page}>
          <button type="button" className={`${p.widget} ${p.glass} ${p.flat} ${p.press}`} style={{ marginTop: 14, gap: 12, flexDirection: 'column', alignItems: 'stretch', padding: 16 }} onClick={(e) => openAppAt('about', e.currentTarget)}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar size={48} radius={13} />
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 22, lineHeight: 1.1 }}>claire wang</span>
                <span style={{ display: 'block', fontSize: 12.5, opacity: 0.8, marginTop: 2 }}>neuro + cs @ MIT (on leave) · thiel fellow · sf</span>
              </span>
              {/* only on short screens, where the bio is cut or hidden: says there's more inside */}
              <span className={p.moreHint} aria-hidden="true">more ›</span>
            </span>
            <span className={p.intro} style={{ display: 'block', fontSize: 14.5, lineHeight: 1.45 }}>{ABOUT_INTRO}</span>
          </button>

          <button type="button" className={`${p.widget} ${p.press} ${p.postPill}`} onClick={(e) => { setOriginFrom(e.currentTarget); if (latest) router.push(`/posts/${latest.id}`, undefined, { scroll: false }); }} style={{ marginTop: 14, padding: '10px 14px', gap: 10, alignItems: 'baseline', background: 'rgba(253,251,255,.92)', color: '#1d1430', border: 0 }}>
            <span style={{ fontSize: 10.5, color: '#c2187a', letterSpacing: '.06em', flex: 'none' }}>MOST RECENT POST</span>
            <span style={{ fontFamily: "'Newsreader', serif", fontSize: 17, lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{latest ? latest.title : 'cold-brew-blog'}</span>
          </button>

          <div className={p.grid}>
            {APPS.filter((a) => !DOCK.includes(a.id) && !HIDDEN.includes(a.id) && !PAGE2_APPS.includes(a.id)).map((a) => (
              <button key={a.id} type="button" className={`${p.appBtn} ${p.press}`} onClick={(e) => openAppAt(a.id, e.currentTarget.firstChild)} aria-label={`open ${a.label}`}>
                <AppIcon app={a} size={60} style={tile(a.id)} />
                <span className={p.appLabel}>{a.label}</span>
              </button>
            ))}
            {PAGE1_MORE.map(moreById).filter(Boolean).map((a) => (
              <button key={a.id} type="button" className={`${p.appBtn} ${p.press}`} onClick={(e) => openAppAt(a.id, e.currentTarget.firstChild)} aria-label={`open ${a.label}`}>
                <MoreIcon app={a} size={60} />
                <span className={p.appLabel}>{a.label}</span>
              </button>
            ))}
            <a className={`${p.appBtn} ${p.press}`} href="https://htmaa.clairebookworm.com/" target="_blank" rel="noreferrer" aria-label="how to make (almost) anything, opens in a new tab" style={{ textDecoration: 'none', color: '#fff' }}>
              <span style={{ width: 60, height: 60, borderRadius: 14, background: NIGHT.tile, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: TILE_SHADOW }}><PixelIcon id="htmaa" size={43} /></span>
              <span className={p.appLabel}>htmaa ↗</span>
            </a>
          </div>
          </div>
          <div className={p.page} aria-label="more apps">
            <div className={p.grid} style={{ marginTop: 18 }}>
              {[...MORE_APPS.filter((a) => !DOCK.includes(a.id) && !PAGE1_MORE.includes(a.id) && !a.link), ...PAGE2_APPS.map(appById), ...MORE_APPS.filter((a) => a.link)].map((a) => (a.link ? (
                <a key={a.id} className={`${p.appBtn} ${p.press}`} href={a.href} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#fff' }} aria-label={`${a.label}, opens in a new tab`}>
                  <MoreIcon app={a} size={60} />
                  <span className={p.appLabel}>{a.label} ↗</span>
                </a>
              ) : (
                <button key={a.id} type="button" className={`${p.appBtn} ${p.press}`} onClick={(e) => openAppAt(a.id, e.currentTarget.firstChild)} aria-label={`open ${a.label}`}>
                  {moreById(a.id) ? <MoreIcon app={a} size={60} /> : <AppIcon app={a} size={60} />}
                  <span className={p.appLabel}>{a.label}</span>
                </button>
              )))}
            </div>
          </div>
        </div>
        <div className={p.pageDots} aria-hidden="true"><i className={page === 0 ? p.dotOn : ''} /><i className={page === 1 ? p.dotOn : ''} /></div>

        <div className={`${p.dock} ${p.glass}`}>
          {DOCK.map((id) => {
            const a = appById(id) || moreById(id);
            return (
              <button key={id} type="button" className={`${p.appBtn} ${p.press}`} onClick={(e) => openAppAt(id, e.currentTarget.firstChild)} aria-label={`open ${a.label} from the dock`}>
                {appById(id) ? <AppIcon app={a} size={56} style={tile(id)} /> : <MoreIcon app={a} size={56} />}
                <span className={p.appLabel}>{a.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ABOUT — a sheet over the home screen; drag the grabber down (or tap above it) to close */}
      {cur && app === 'about' ? (
        <>
          <div className={`${p.sheetDim} ${closing ? p.sheetDimOut : ''}`} onClick={closeApp} aria-hidden="true" />
          <div className={`${p.sheet} ${closing ? p.sheetOut : ''}`} style={!animate && !closing ? { animation: 'none' } : undefined} role="dialog" aria-label="about claire">
            <div className={p.sheetCard} style={sheetDrag ? { transform: `translateY(${sheetDrag}px)`, transition: 'none' } : undefined}>
              <div className={p.grab} onPointerDown={grabDown} onPointerMove={grabMove} onPointerUp={grabUp} onPointerCancel={grabUp} onClick={() => { if (!sheetDrag) closeApp(); }} role="button" aria-label="close (drag down)"><span /></div>
              <div className={p.appScroll}>{appBody()}</div>
            </div>
          </div>
        </>
      ) : null}

      {/* APP — zooms out of its icon */}
      {cur && app !== 'about' ? (
        <div key={app} className={`${p.app} ${closing ? p.appOut : ''}`} style={{ ...(more ? { background: themeOf(more).bg, color: themeOf(more).fg } : app === 'radio' ? { background: '#11151f', color: '#e6ecff' } : {}), '--ox': origin.x, '--oy': origin.y, animation: slide && !closing ? `${slide === 'fromLeft' ? 'appFromLeft' : 'appFromRight'} .34s cubic-bezier(.2,1,.3,1) both` : !animate && !closing ? 'none' : undefined, ...(appDragX ? { translate: `${appDragX}px 0`, scale: `${Math.max(0.9, 1 - Math.abs(appDragX) / 2400)}`, borderRadius: 28, transition: 'none' } : {}), ...(appDrag ? { translate: `0 ${appDrag * 0.6}px`, scale: `${Math.max(0.82, 1 + appDrag / 1400)}`, borderRadius: 28, transition: 'none' } : {}) }} role="dialog" aria-label={cur.title || cur.label} data-more={more ? 'yes' : undefined}>
          <div className={p.nav}>
            <button type="button" className={p.back} onClick={back.go} style={more ? { color: themeOf(more).fg } : app === 'radio' ? { color: '#8fc8ff' } : undefined}><Ico name="left" size={22} weight={2.6} style={{ marginRight: 2 }} />{back.label}</button>
            {single || more ? null : <div className={p.largeTitle}>{cur.label}</div>}
          </div>
          <div className={p.appScroll} key={single && docs[app] ? docs[app].id : app}>
            {appBody()}
          </div>
          <button type="button" className={p.homeBar} onClick={barClick} onPointerDown={barDown} onPointerMove={barMove} onPointerUp={barUp} onPointerCancel={barUp} aria-label="back to home (tap or swipe up; slide sideways to switch apps)"><span className={p.bar} style={{ display: 'block', background: more ? themeOf(more).fg : '#1d1430' }} /></button>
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
          <div className={p.date}>{date}</div>
          <div className={p.clock} suppressHydrationWarning>{time}</div>

          <div className={p.stack}>
            <div style={{ marginBottom: 10 }}><LockPlayer listen={listen} className={p.glass} compact onOpen={() => unlock('spotify')} /></div>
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
