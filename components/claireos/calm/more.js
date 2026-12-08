import { useEffect, useState } from 'react';
import { AppIcon } from './apps';
import { PixelIcon } from './pixelIcons';
import { SHOW_DRAFTS, FILMS, BELI, RESTAURANTS, CALENDAR, CLAUDE_QS, AIRPORTS, TRIPS, LINKS_MORE } from '../../../lib/moreApps';

// "more apps": other apps Claire lives in, each with a one-line summary and a
// tiny working imitation of its UI (in Claire OS style, not the real app's).
// Phone: page 2 of the home screen. Desktop: the launchpad.

const ink = '#1d1430';
const sub = '#7a6f92';
const mono = "'JetBrains Mono', ui-monospace, monospace";

/* ---------- calendar ---------- */
function CalendarMini() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ fontSize: 12, color: sub, fontFamily: mono }}>{CALENDAR.label}</div>
      {CALENDAR.days.map((day) => (
        <div key={day.d} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ width: 30, flex: 'none', fontFamily: mono, fontSize: 12, color: sub, paddingTop: 5 }}>{day.d}</span>
          <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {day.items.map((it) => (
              <span key={it.what} style={{ display: 'flex', gap: 8, alignItems: 'baseline', background: `${it.c}22`, borderLeft: `3px solid ${it.c}`, borderRadius: 6, padding: '4px 8px', fontSize: 13, lineHeight: 1.35 }}>
                <span style={{ fontFamily: mono, fontSize: 11, color: sub, flex: 'none' }}>{it.t}</span>
                <span>{it.what}</span>
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------- claude: past questions, answer types itself out ---------- */
function ClaudeMini() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const cur = CLAUDE_QS[i];
  useEffect(() => {
    setN(0);
    const id = setInterval(() => setN((k) => (k >= cur.a.length ? k : k + 2)), 18);
    return () => clearInterval(id);
  }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2 }}>
        {CLAUDE_QS.map((c, k) => (
          <button key={c.q} type="button" onClick={() => setI(k)} style={{ flex: 'none', border: 0, borderRadius: 999, padding: '5px 10px', fontSize: 12, cursor: 'pointer', background: k === i ? ink : 'rgba(29,20,48,.06)', color: k === i ? '#fff' : ink, maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.q}</button>
        ))}
      </div>
      <div style={{ alignSelf: 'flex-end', maxWidth: '85%', background: '#f1ebe3', borderRadius: '14px 14px 4px 14px', padding: '8px 12px', fontSize: 14 }}>{cur.q}</div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        <span style={{ flex: 'none', marginTop: 2 }}><PixelIcon id="claudeapp" size={20} /></span>
        <span style={{ fontSize: 14, lineHeight: 1.5, minHeight: 42 }}>{cur.a.slice(0, n)}<span style={{ opacity: n < cur.a.length ? 1 : 0 }}>▍</span></span>
      </div>
    </div>
  );
}

/* ---------- letterboxd-ish ---------- */
function FilmsMini({ compact }) {
  return (
    <div>
      <div style={{ fontSize: 11.5, letterSpacing: '.08em', color: sub, marginBottom: 8 }}>FAVORITE FILMS</div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${compact ? 2 : 4}, 1fr)`, gap: 8 }}>
        {FILMS.top.map((f) => (
          <div key={f.title} style={{ aspectRatio: '2 / 3', borderRadius: 8, background: `linear-gradient(160deg, ${f.c[0]}, ${f.c[1]})`, color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 8, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.15)' }}>
            <span style={{ fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 14, lineHeight: 1.1, textShadow: '0 1px 3px rgba(0,0,0,.35)' }}>{f.title}</span>
            <span style={{ fontSize: 11, opacity: 0.85 }}>{f.year}{f.by ? ` · ${f.by}` : ''}</span>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 11.5, letterSpacing: '.08em', color: sub, margin: '14px 0 6px' }}>ALMOST MADE IT</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        {FILMS.mentions.map((m) => <span key={m} style={{ fontSize: 12.5, background: 'rgba(29,20,48,.06)', borderRadius: 999, padding: '3px 9px' }}>{m}</span>)}
      </div>
    </div>
  );
}

/* ---------- beli-ish ---------- */
function BeliMini() {
  const [city, setCity] = useState('all');
  const list = RESTAURANTS.map((r, i) => ({ ...r, rank: i + 1 })).filter((r) => city === 'all' || r.city === city);
  return (
    <div>
      <a href={BELI.invite} target="_blank" rel="noreferrer" style={{ display: 'block', fontSize: 12.5, color: '#2f5bff', textDecoration: 'none', marginBottom: 10 }}>do you have beli? if not, use my invite link &lt;3 ↗</a>
      <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
        {['all', 'sf', 'boston', 'nyc'].map((c) => (
          <button key={c} type="button" onClick={() => setCity(c)} style={{ border: 0, borderRadius: 999, padding: '4px 11px', fontSize: 12.5, cursor: 'pointer', background: c === city ? ink : 'rgba(29,20,48,.06)', color: c === city ? '#fff' : ink }}>{c}</button>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {list.map((r) => (
          <div key={r.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: '1px solid rgba(29,20,48,.07)' }}>
            <span style={{ width: 22, flex: 'none', fontFamily: mono, fontSize: 12, color: sub, textAlign: 'right' }}>{r.rank}</span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontWeight: 600, fontSize: 14 }}>{r.name}</span>
              <span style={{ display: 'block', fontSize: 12, color: sub }}>{r.where} · {r.city}</span>
            </span>
            {r.score ? <span style={{ flex: 'none', width: 34, height: 34, borderRadius: 999, border: '2px solid #40c07a', color: '#1f8a4c', fontWeight: 700, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{r.score}</span> : null}
          </div>
        ))}
      </div>
      <div style={{ fontSize: 12.5, color: sub, marginTop: 12 }}>to find the rest of my ratings, add me on beli at <b style={{ color: ink }}>{BELI.user}</b></div>
    </div>
  );
}

/* ---------- flighty-ish: arcs on a dotted map ---------- */
const miles = ([lo1, la1], [lo2, la2]) => {
  const r = Math.PI / 180;
  const a = Math.sin(((la2 - la1) * r) / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(((lo2 - lo1) * r) / 2) ** 2;
  return 3959 * 2 * Math.asin(Math.sqrt(a));
};
function FlightsMini() {
  const W = 300; const H = 130;
  const legs = TRIPS.flatMap((t) => t.path.slice(1).map((to, i) => [t.path[i], to]));
  const used = [...new Set(TRIPS.flatMap((t) => t.path))];
  const total = Math.round(legs.reduce((sum, [a, b]) => sum + miles(AIRPORTS[a], AIRPORTS[b]), 0));
  // a pacific-centered strip: asia wraps to the left of hawaii, so SFO→TPE crosses the pacific
  const lon = (x) => (x > 60 ? x - 360 : x);
  const L0 = -245; const L1 = 16; const A0 = 16; const A1 = 71;
  const px = ([lo, la]) => [((lon(lo) - L0) / (L1 - L0)) * W, H - ((la - A0) / (A1 - A0)) * H];
  const lab = { SFO: [-4, 3, 'end'], SAN: [-4, 9, 'end'], SLC: [0, -6, 'middle'], AUS: [0, 11, 'middle'], BOS: [4, -3, 'start'], EWR: [-3, 10, 'end'], KEF: [0, -6, 'middle'], EDI: [-4, -4, 'end'], STN: [-4, 10, 'end'], OGG: [0, 11, 'middle'], TPE: [0, 11, 'middle'] };
  const dots = [];
  for (let x = 5; x < W; x += 9) for (let y = 5; y < H; y += 9) dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r="0.8" fill="rgba(255,255,255,.13)" />);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', display: 'block', background: '#141028', borderRadius: 12 }} aria-label="map of trips">
        {dots}
        {legs.map(([a, b], i) => {
          const [x1, y1] = px(AIRPORTS[a]); const [x2, y2] = px(AIRPORTS[b]);
          const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.22;
          return <path key={i} d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} fill="none" stroke="#ffd23f" strokeWidth="1.1" strokeOpacity="0.8" />;
        })}
        {used.map((a) => {
          const [x, y] = px(AIRPORTS[a]); const l = lab[a];
          return <g key={a}><circle cx={x} cy={y} r={l ? 2.2 : 1.4} fill="#fff" />{l ? <text x={x + l[0]} y={y + l[1]} textAnchor={l[2]} fontSize="6.5" fill="#fff" fontFamily="monospace">{a}</text> : null}</g>;
        })}
      </svg>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, margin: '10px 0' }}>
        {[[legs.length, 'flights'], [used.length, 'airports'], [total.toLocaleString(), 'miles']].map(([v, k]) => (
          <div key={k} style={{ background: 'rgba(29,20,48,.05)', borderRadius: 10, padding: '7px 10px' }}>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{v}</div><div style={{ fontSize: 11.5, color: sub }}>{k}</div>
          </div>
        ))}
      </div>
      {TRIPS.map((t) => (
        <div key={t.what + t.when} style={{ display: 'flex', gap: 10, alignItems: 'baseline', padding: '5px 0', borderBottom: '1px solid rgba(29,20,48,.07)', fontSize: 13 }}>
          <span style={{ fontFamily: mono, fontWeight: 600, width: 128, flex: 'none' }}>{t.path.join(' → ')}</span>
          <span style={{ color: sub, flex: 1 }}>{t.what}</span>
          <span style={{ fontFamily: mono, fontSize: 11, color: sub }}>{t.when}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- polytopia-ish: a little isometric desert you can poke ---------- */
const MAP = [
  'ffffff',
  'fsspsf',
  'fswcsf',
  'fpssmf',
  'fssusf',
  'ffffff',
];
function PolyMini() {
  const [sel, setSel] = useState('2,3');
  const tw = 44; const th = 22;
  const tiles = [];
  MAP.forEach((row, y) => row.split('').forEach((t, x) => {
    const cx = 150 + (x - y) * (tw / 2); const cy = 20 + (x + y) * (th / 2);
    const fill = { f: '#3b3550', s: (x + y) % 2 ? '#f5c86b' : '#ecb95a', p: '#ecb95a', w: '#4fb3ff', c: '#f5c86b', m: '#d99a3c', u: '#f5c86b' }[t];
    const key = `${x},${y}`;
    tiles.push(
      <g key={key} onClick={() => t !== 'f' && setSel(key)} style={{ cursor: t === 'f' ? 'default' : 'pointer' }}>
        <polygon points={`${cx},${cy - th / 2} ${cx + tw / 2},${cy} ${cx},${cy + th / 2} ${cx - tw / 2},${cy}`} fill={fill} stroke={sel === key ? '#fff' : 'rgba(0,0,0,.12)'} strokeWidth={sel === key ? 2 : 1} />
        {t === 'p' ? <g><rect x={cx - 1} y={cy - 16} width="2" height="12" fill="#8a5a2b" /><ellipse cx={cx} cy={cy - 17} rx="8" ry="3.5" fill="#3fae6a" /></g> : null}
        {t === 'm' ? <polygon points={`${cx - 10},${cy} ${cx},${cy - 16} ${cx + 10},${cy}`} fill="#c98a33" /> : null}
        {t === 'c' ? <g><rect x={cx - 9} y={cy - 14} width="18" height="12" fill="#fff4dc" stroke="#2a1630" strokeWidth="1" /><rect x={cx - 1} y={cy - 26} width="1.5" height="12" fill="#2a1630" /><polygon points={`${cx + 0.5},${cy - 26} ${cx + 9},${cy - 23} ${cx + 0.5},${cy - 20}`} fill="#ff6ec7" /></g> : null}
        {t === 'u' ? <g><circle cx={cx} cy={cy - 9} r="4" fill="#ffd23f" stroke="#2a1630" /><rect x={cx - 3} y={cy - 6} width="6" height="6" fill="#ff8a3d" stroke="#2a1630" /></g> : null}
      </g>,
    );
  }));
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontSize: 12, marginBottom: 6 }}>
        <span>ōumaji</span><span>turn 23</span><span>★ 14 (+5)</span>
      </div>
      <svg viewBox="0 0 300 160" style={{ width: '100%', display: 'block', background: '#241d3a', borderRadius: 12 }} aria-label="a small desert map, tap a tile">{tiles}</svg>
      <div style={{ fontSize: 12.5, color: sub, marginTop: 8 }}>i play ōumaji, the desert tribe. tap a tile. (this is a toy, not the game.)</div>
    </div>
  );
}

/* ---------- vault: you can't get in ---------- */
function VaultMini() {
  const [tries, setTries] = useState(0);
  const [shake, setShake] = useState(false);
  const lines = ['haha you thought it’d be that easy', 'still no', 'the answer is no, but i admire the persistence', 'ok fine: the secret is that there is no secret'];
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center', animation: shake ? 'cosShake .4s' : 'none' }}><PixelIcon id="vault" size={84} /></div>
      <div style={{ fontWeight: 700, fontSize: 16, marginTop: 8 }}>claire&apos;s vault</div>
      <div style={{ textAlign: 'left', margin: '12px 0', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {['diary_2019.txt', 'real_opinions.md', 'the wifi password', 'ranking of my friends (jk)'].map((f) => (
          <div key={f} style={{ display: 'flex', gap: 8, fontSize: 13.5, background: 'rgba(29,20,48,.05)', borderRadius: 8, padding: '7px 10px', filter: 'blur(.3px)' }}><span>🔒</span><span style={{ color: sub }}>{f}</span></div>
        ))}
      </div>
      <button type="button" onClick={() => { setTries((t) => t + 1); setShake(true); setTimeout(() => setShake(false), 420); }} style={{ border: 0, borderRadius: 999, background: ink, color: '#fff', padding: '8px 18px', fontSize: 14, cursor: 'pointer' }}>unlock</button>
      <div style={{ minHeight: 22, marginTop: 10, fontSize: 13.5, color: '#c2187a' }}>{tries ? lines[Math.min(tries - 1, lines.length - 1)] : ''}</div>
    </div>
  );
}

export const MORE_APPS = [
  { id: 'calendar', label: 'calendar', what: 'what my week actually looked like', draft: true, Mini: CalendarMini },
  { id: 'claudeapp', label: 'claude', what: 'some things i’ve asked claude', draft: true, Mini: ClaudeMini },
  { id: 'films', label: 'letterboxd', what: 'my top four, and the ones that almost made it', href: 'https://letterboxd.com/clairebookworm/', Mini: FilmsMini },
  { id: 'beli', label: 'beli', what: 'my top restaurants, ranked', Mini: BeliMini },
  { id: 'flights', label: 'flighty', what: 'flights i’ve taken', draft: true, Mini: FlightsMini },
  { id: 'polytopia', label: 'polytopia', what: 'my favorite phone game', Mini: PolyMini },
  { id: 'vault', label: 'vault', what: 'my secrets (good luck)', Mini: VaultMini },
  { id: 'substack', label: 'substack', what: 'my substack', href: LINKS_MORE.substack, link: true },
  { id: 'instagram', label: 'instagram', what: 'my instagram', href: LINKS_MORE.instagram, link: true },
].filter((a) => (!a.draft || SHOW_DRAFTS) && (!a.link || a.href));

export const moreById = (id) => MORE_APPS.find((a) => a.id === id);

// the card: icon, name, one line on what it is, then the mini UI
export function MorePreview({ app, compact }) {
  const { Mini } = app;
  return (
    <div style={{ color: ink }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <AppIcon app={app} size={44} />
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 19 }}>{app.label}</span>
          <span style={{ display: 'block', fontSize: 13, color: sub }}>{app.what}</span>
        </span>
        {app.href ? <a href={app.href} target="_blank" rel="noreferrer" style={{ flex: 'none', fontSize: 13, color: '#2f5bff', textDecoration: 'none', background: 'rgba(47,91,255,.08)', borderRadius: 999, padding: '5px 11px' }}>open ↗</a> : null}
      </div>
      {Mini ? <Mini compact={compact} /> : null}
    </div>
  );
}

// desktop: the launchpad overlay
export function Launchpad({ open, onClose }) {
  const [sel, setSel] = useState(null);
  useEffect(() => {
    if (!open) { setSel(null); return undefined; }
    const k = (e) => { if (e.key === 'Escape') { if (sel) setSel(null); else onClose(); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, sel, onClose]);
  if (!open) return null;
  const app = sel && moreById(sel);
  return (
    <div className="cos-launchpad" onClick={() => (sel ? setSel(null) : onClose())} role="dialog" aria-label="more apps">
      {!app ? (
        <div className="cos-launchpad-grid">
          {MORE_APPS.map((a) => (a.link ? (
            <a key={a.id} href={a.href} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="cos-launchpad-app">
              <AppIcon app={a} size={76} />
              <span>{a.label} ↗</span>
            </a>
          ) : (
            <button key={a.id} type="button" onClick={(e) => { e.stopPropagation(); setSel(a.id); }} className="cos-launchpad-app">
              <AppIcon app={a} size={76} />
              <span>{a.label}</span>
            </button>
          )))}
        </div>
      ) : (
        <div className="cos-launchpad-card" onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => setSel(null)} className="cos-launchpad-back">‹ all apps</button>
          <MorePreview app={app} />
        </div>
      )}
      <div className="cos-launchpad-hint">{app ? 'esc or click outside to go back' : 'esc or click anywhere to close'}</div>
    </div>
  );
}

// the launchpad's own dock icon: a 3×3 grid of colored squares
export function LaunchpadIcon({ size = 52 }) {
  const cols = ['#ff6ec7', '#ffd23f', '#40d39c', '#4fb3ff', '#b9a6ff', '#ff8a3d', '#7ec8ff', '#ffb3c7', '#9cf0c8'];
  return (
    <span style={{ width: size, height: size, borderRadius: '26%', background: 'linear-gradient(160deg,#3a3358,#1b1630)', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: size * 0.07, padding: size * 0.18, boxSizing: 'border-box', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.25), 0 6px 14px rgba(10,0,30,.28)' }}>
      {cols.map((c) => <span key={c} style={{ background: c, borderRadius: size * 0.05 }} />)}
    </span>
  );
}
