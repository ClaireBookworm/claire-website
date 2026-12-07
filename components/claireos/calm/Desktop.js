import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import s from './calm.module.css';
import VaporwaveBackdrop from '../VaporwaveBackdrop';
import WormLayer from './WormLayer';
import { IdleWorm, randomWormColor } from './Worm';
import { APPS, appById, AppGlyph, WindowBody, PixelFace, ON_REPEAT, RADIO } from './apps';

const MOODS = [
  { name: 'happy', color: '#ff9f43', face: '♥' },
  { name: 'excited', color: '#ff6f91', face: '!!' },
  { name: 'full', color: '#5ce6b5', face: '✦' },
  { name: 'sleepy', color: '#b9a6ff', face: 'z' },
];

const HINTS = {
  hello: 'hi! everything lives in the dock ↓',
  about: 'that’s claire. the dock has the rest ↓',
  writing: 'start with the newest one',
  projects: 'the full portfolio has pictures',
  radio: 'you found the radio ♥',
  recs: 'the shelf is a whole room. go look',
  notes: 'shorter than the blog, weirder too',
  terminal: 'tap a command. typing works too',
  contact: 'she does reply',
  closed: 'pick something from the dock ↓',
  fed: '*nom* thank you',
};

const BASE = 50; // dock icon size
const LOCK_NOTES = [
  { app: 'writing', icon: 'writing', meta: 'cold-brew-blog', text: (p) => (p ? `new post: “${p.title}”` : 'new post') },
  { app: 'about', icon: 'radio', meta: 'now playing', text: () => `${ON_REPEAT[0].artist} — ${ON_REPEAT[0].track}` },
  { app: 'about', icon: 'about', meta: 'this week', text: () => 'building brain-computer interfaces @ axo neurotech' },
  { app: 'radio', icon: 'radio', meta: 'on air weekly', text: () => `${RADIO.name} · ${RADIO.when}` },
];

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

export default function Desktop({ posts, notes, party, setParty }) {
  const now = useNow(10000);
  const vp = useViewport();
  const [unlocked, setUnlocked] = useState(false);
  const [open, setOpen] = useState(null);
  const [mountKey, setMountKey] = useState(0);
  const [leaving, setLeaving] = useState(null);
  const [from, setFrom] = useState({ fx: '0px', fy: '300px' });
  const [bounce, setBounce] = useState(null);
  const [scales, setScales] = useState({});
  const [pos, setPos] = useState(null);
  const [zoomed, setZoomed] = useState(false);
  const [np, setNp] = useState(false);
  const [hint, setHint] = useState('');
  const [moodIdx, setMoodIdx] = useState(0);
  const [wormColor] = useState(randomWormColor);
  const [city, setCity] = useState(null);
  const [lockGone, setLockGone] = useState(false);

  const iconEls = useRef({});
  const centers = useRef(null);
  const drag = useRef(null);
  const demo = useMemo(() => typeof window !== 'undefined' && /[?&]worms=demo/.test(window.location.search), []);
  const mood = MOODS[moodIdx];

  // ---------- window geometry ----------
  const W = zoomed ? Math.min(900, vp.w - 80) : 620;
  const glanceOn = vp.w >= 1180;
  const defX = glanceOn ? Math.max(520, (vp.w - W) / 2 + 130) : (vp.w - W) / 2;
  const x = Math.min(Math.max(12, pos ? pos.x : defX), vp.w - W - 12);
  const y = Math.max(44, pos ? pos.y : 64);
  const maxH = vp.h - y - 132;

  const iconCenter = (id) => {
    const el = iconEls.current[id];
    if (!el) return { x: vp.w / 2, y: vp.h - 40 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };
  const vecFromIcon = (id) => {
    const c = iconCenter(id);
    return { fx: `${Math.round(c.x - (x + W / 2))}px`, fy: `${Math.round(c.y - (y + Math.min(maxH, 520) / 2))}px` };
  };

  // ---------- open / close ----------
  const launch = useCallback((id) => {
    setNp(false);
    if (open === id && !leaving) return;
    setBounce(id);
    setTimeout(() => setBounce(null), 720);
    setTimeout(() => {
      setFrom(vecFromIcon(id));
      setLeaving(null);
      setOpen(id);
      setMountKey((k) => k + 1);
      setHint(HINTS[id] || '');
    }, 240);
  }, [open, leaving, x, y, W, maxH]); // eslint-disable-line react-hooks/exhaustive-deps

  const closeWin = () => {
    setLeaving('close');
    setTimeout(() => { setOpen(null); setLeaving(null); setHint(HINTS.closed); }, 180);
  };
  const minWin = () => {
    setFrom(vecFromIcon(open));
    setLeaving('min');
    setTimeout(() => { setOpen(null); setLeaving(null); setHint(HINTS.closed); }, 380);
  };

  const unlock = useCallback((app) => {
    if (unlocked) return;
    setUnlocked(true);
    setTimeout(() => setLockGone(true), 700);
    try { window.sessionStorage.setItem('claireos-in', '1'); } catch (e) { /* ignore */ }
    setHint(HINTS.hello);
    fetch('/api/whereami').then((r) => r.json()).then((d) => { if (d && d.city) setCity(d.city); }).catch(() => {});
    setTimeout(() => launch(app || 'about'), 520);
  }, [unlocked, launch]);

  // returning in the same session skips the lock screen
  useEffect(() => {
    let back = false;
    try { back = window.sessionStorage.getItem('claireos-in') === '1'; } catch (e) { /* ignore */ }
    if (back) unlock('about');
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // any key on the lock screen logs you in
  useEffect(() => {
    if (unlocked) return undefined;
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); unlock('about'); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [unlocked, unlock]);

  // ---------- dock magnification ----------
  const onDockEnter = () => {
    const c = {};
    APPS.forEach((a) => { const el = iconEls.current[a.id]; if (el) { const r = el.getBoundingClientRect(); c[a.id] = r.left + r.width / 2; } });
    centers.current = c;
  };
  const onDockMove = (e) => {
    if (!centers.current) onDockEnter();
    const next = {};
    APPS.forEach((a) => {
      const dx = Math.abs(e.clientX - (centers.current[a.id] || 0));
      next[a.id] = dx < 140 ? 1 + 0.42 * ((Math.cos((dx / 140) * Math.PI) + 1) / 2) : 1;
    });
    setScales(next);
  };
  const onDockLeave = () => { setScales({}); centers.current = null; };

  // ---------- window drag ----------
  const onTitleDown = (e) => {
    if (e.target.closest('button')) return;
    drag.current = { dx: e.clientX - x, dy: e.clientY - y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onTitleMove = (e) => {
    if (!drag.current) return;
    setPos({ x: e.clientX - drag.current.dx, y: e.clientY - drag.current.dy });
  };
  const onTitleUp = () => { drag.current = null; };

  const feed = () => {
    setMoodIdx((m) => (m + 1) % MOODS.length);
    setHint(HINTS.fed);
  };
  const actions = { open: launch, party: setParty, feed };
  const getSpots = () => APPS.map((a) => iconCenter(a.id)).concat([{ x: x + W / 2, y: y + 120 }, { x: x + 80, y: y + 220 }]);

  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M$/i, '');
  const timeFull = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();
  const date = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  const app = open ? appById(open) : null;
  const latest = posts[0];
  const presence = demo ? 4 : 1;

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
          {app ? <span className={s.mbItem} style={{ fontWeight: 600 }}>{app.label}</span> : null}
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
          {np ? (
            <div className={`${s.pop} ${s.glassLight}`} style={{ right: 170 }}>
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

        {/* GLANCE: who claire is, no clicks needed */}
        {glanceOn ? (
          <div className={s.glance}>
            {party ? null : (<><div className={s.wordmark}>CLAIRE<br />OS</div><div className={s.kana}>クレア・オーエス</div></>)}
            <div className={s.glanceRows} style={party ? { marginTop: 160 } : null}>
              <div className={s.glanceRow}><span className={s.glanceKey}>now</span><span>building brain-computer interfaces @ axo neurotech</span></div>
              {latest ? (
                <div className={s.glanceRow}><span className={s.glanceKey}>wrote</span><button type="button" className={s.glanceLink} onClick={() => launch('writing')} style={{ fontFamily: "'Newsreader', serif", fontSize: 18 }}>“{latest.title}”</button></div>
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

        {/* THE ONE WINDOW */}
        {app ? (
          <div
            key={mountKey}
            role="dialog"
            aria-label={app.title}
            className={`${s.win} ${party ? s.winParty : ''} ${leaving === 'close' ? s.winClose : ''} ${leaving === 'min' ? s.winMin : ''}`}
            style={{ left: x, top: y, width: W, maxHeight: maxH, '--fx': from.fx, '--fy': from.fy }}
          >
            <div className={s.titlebar} onPointerDown={onTitleDown} onPointerMove={onTitleMove} onPointerUp={onTitleUp} onDoubleClick={() => setZoomed((z) => !z)}>
              <div className={s.lights}>
                <button type="button" className={s.light} style={{ background: '#ff6f91' }} onClick={closeWin} aria-label="close">×</button>
                <button type="button" className={s.light} style={{ background: '#ffd84d' }} onClick={minWin} aria-label="minimize">–</button>
                <button type="button" className={s.light} style={{ background: '#6fe0b0' }} onClick={() => setZoomed((z) => !z)} aria-label={zoomed ? 'make smaller' : 'make bigger'}>+</button>
              </div>
              <span className={s.winTitle}>{app.title}</span>
            </div>
            <div className={s.winBody} style={{ maxHeight: maxH - 42 }}>
              <WindowBody id={app.id} posts={posts} notes={notes} actions={actions} />
            </div>
          </div>
        ) : null}

        {/* DOCK — the one way to open things */}
        <div className={s.dockWrap}>
          <nav className={`${s.dock} ${s.glass}`} onMouseEnter={onDockEnter} onMouseMove={onDockMove} onMouseLeave={onDockLeave} aria-label="apps">
            {APPS.map((a, i) => {
              const k = scales[a.id] || 1;
              return (
                <div key={a.id} style={{ display: 'contents' }}>
                  {i === APPS.length - 1 ? <span className={s.dockSep} aria-hidden="true" /> : null}
                  <button type="button" className={s.dockBtn} onClick={() => launch(a.id)} aria-label={`open ${a.label}`}>
                    <span ref={(el) => { iconEls.current[a.id] = el; }} className={`${s.dockIcon} ${bounce === a.id ? s.bounce : ''}`} style={{ width: BASE * k, height: BASE * k, background: a.color }}>
                      <AppGlyph app={a} size={24 * k} />
                    </span>
                    <span className={s.dockLabel}>{a.label}</span>
                    <span className={s.dot} style={{ opacity: open === a.id ? 1 : 0 }} />
                  </button>
                </div>
              );
            })}
          </nav>
        </div>

        {/* THE WORM: the only voice that gives hints */}
        {unlocked ? (
          <div className={s.guide}>
            <button type="button" onClick={feed} aria-label={`feed the worm (it is ${mood.name})`} className={s.press} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }}>
              <IdleWorm length={78} width={16} color={mood.color} />
            </button>
            {hint ? <div key={hint} className={`${s.bubble} ${s.glassLight}`}>{hint}</div> : null}
          </div>
        ) : null}
      </div>

      {/* LOCK SCREEN: the preview of claire, before anyone clicks */}
      {lockGone ? null : (
      <div className={`${s.lock} ${unlocked ? s.lockGone : ''}`} onClick={() => unlock('about')}>
        <div className={s.lockDate}>{date}</div>
        <div className={s.lockClock} suppressHydrationWarning>{time}</div>
        <div className={s.notes}>
          {LOCK_NOTES.map((n) => {
            const a = appById(n.icon);
            return (
              <button key={n.meta} type="button" className={`${s.note} ${s.glass} ${s.press}`} onClick={(e) => { e.stopPropagation(); unlock(n.app); }}>
                <span className={s.noteIcon} style={{ background: a.color }}><AppGlyph app={a} size={18} /></span>
                <span style={{ flex: 1 }}>
                  <span className={s.noteMeta}><span>{n.meta}</span><span>now</span></span>
                  <span className={s.noteText} style={{ display: 'block' }}>{n.text(latest)}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className={s.login}>
          <div className={s.avatar} style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><PixelFace size={72} radius={36} /></div>
          <div style={{ fontFamily: "'Pixelify Sans', sans-serif", fontSize: 20, fontWeight: 600 }}>claire wang</div>
          <button type="button" className={`${s.glass} ${s.press}`} onClick={(e) => { e.stopPropagation(); unlock('about'); }} style={{ borderRadius: 999, padding: '10px 20px', color: '#fff', font: 'inherit', fontSize: 14.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 14, height: 14, borderRadius: '50%', background: wormColor, boxShadow: `0 0 8px ${wormColor}` }} />
            click anywhere to log in
          </button>
          <div style={{ fontSize: 12.5, opacity: 0.75 }}>you&apos;ll get a worm for a cursor</div>
        </div>
      </div>
      )}

      <WormLayer active={unlocked} color={wormColor} label={city ? `worm · ${city}` : (demo ? 'you' : '')} demo={demo} getSpots={getSpots} />
    </div>
  );
}
