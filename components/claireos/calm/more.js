import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { AppIcon, TILE_SHADOW } from './apps';
import { PixelIcon, NIGHT, ACCENTS } from './pixelIcons';
import { SHOW_DRAFTS, DRAFTS, LINKS_MORE } from '../../../lib/moreApps';

// "more apps": other apps Claire lives in. Each one's little imitation UI lives
// in minis.js and loads the first time it's opened.
const lazy = (name) => dynamic(() => import('./minis').then((m) => m[name]), {
  ssr: false,
  loading: () => <div style={{ padding: 40, textAlign: 'center', opacity: 0.4, fontSize: 13 }}>opening…</div>,
});
const CalendarMini = lazy('CalendarMini');
const ClaudeMini = lazy('ClaudeMini');
const SpotifyMini = lazy('SpotifyMini');
const LyftMini = lazy('LyftMini');
const MessagesMini = lazy('MessagesMini');
const FilmsMini = lazy('FilmsMini');
const BeliMini = lazy('BeliMini');
const FlightsMini = lazy('FlightsMini');
const PolyMini = lazy('PolyMini');
const VaultMini = lazy('VaultMini');

export const MORE_APPS = [
  { id: 'calendar', label: 'calendar', theme: { bg: '#ffffff', fg: '#1d1430', sub: '#7a6f92' }, Mini: CalendarMini },
  { id: 'spotify', mark: '#7fe0c0', label: 'spotify', brand: ['#3be477', '#1aa34a'], logo: 'spotify', href: 'https://open.spotify.com/user/rsjahryaqu08yocko5k5cfd9s', theme: { bg: '#1f3b2c', fg: '#ffffff', sub: '#b3d1bf' }, Mini: SpotifyMini },
  { id: 'messages', mark: '#7fe0c0', label: 'messages', brand: ['#6ef07a', '#1fc23a'], logo: 'imessage', theme: { bg: '#ffffff', fg: '#000000', sub: '#8e8e93' }, Mini: MessagesMini },
  { id: 'claudeapp', mark: '#ffb38a', label: 'claude', theme: { bg: '#faf9f5', fg: '#1f1e1d', sub: '#87867f' }, brand: ['#e89a7c', '#c4613f'], logo: 'claude', Mini: ClaudeMini },
  { id: 'films', mark: 'linear-gradient(90deg,#ffb38a 0 34%,#7fe0c0 34% 66%,#8fc8ff 66%)', label: 'letterboxd', theme: { bg: '#14181c', fg: '#ffffff', sub: '#9ab' }, brand: ['#3a4654', '#14181c'], logo: 'letterboxd', href: 'https://letterboxd.com/clairebookworm/', Mini: FilmsMini },
  { id: 'beli', label: 'beli', theme: { bg: '#ffffff', fg: '#111111', sub: '#666666' }, Mini: BeliMini },
  { id: 'flights', label: 'flighty', theme: { bg: '#ffffff', fg: '#1d1430', sub: '#7a6f92' }, Mini: FlightsMini },
  { id: 'polytopia', label: 'polytopia', theme: { bg: '#05050a', fg: '#ffffff', sub: '#c9c4d6' }, Mini: PolyMini },
  { id: 'rides', mark: '#ff8fb8', label: 'lyft', brand: ['#ff4fd8', '#c2008f'], logo: 'lyft', theme: { bg: '#ffffff', fg: '#1a1225', sub: '#6b6478' }, Mini: LyftMini },
  { id: 'vault', label: '1pass', theme: { bg: '#efefef', fg: '#111111', sub: '#777777' }, Mini: VaultMini },
  { id: 'substack', mark: '#ffb38a', label: 'substack', brand: ['#ff9257', '#ff6719'], logo: 'substack', href: LINKS_MORE.substack, link: true },
  { id: 'instagram', mark: '#ff8fb8', label: 'instagram', brand: ['#ffb347', '#ff0069'], logo: 'instagram', href: LINKS_MORE.instagram, link: true },
].filter((a) => (!DRAFTS.includes(a.id) || SHOW_DRAFTS) && (!a.link || a.href));

export const moreById = (id) => MORE_APPS.find((a) => a.id === id);

// the app's own mark (white, from Simple Icons) on a tile in its brand colors;
// apps without a published mark keep their pixel icon
export function MoreIcon({ app, size = 60 }) {
  if (!app.logo) return <AppIcon app={app} size={size} />;
  const m = `url(/logos/${app.logo}.svg) center / contain no-repeat`;
  return (
    <span style={{ width: size, height: size, borderRadius: '26%', background: NIGHT.tile, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', boxShadow: TILE_SHADOW }}>
      <span style={{ width: size * 0.52, height: size * 0.52, display: 'block', background: app.mark, WebkitMask: m, mask: m }} />
    </span>
  );
}

// the app itself, full-bleed: a slim title row in the app's own colors, then its UI
export const themeOf = (app) => app.theme || { bg: '#ffffff', fg: '#1d1430', sub: '#7a6f92' };
export function MorePreview({ app, bare, wide }) {
  const { Mini } = app;
  const t = themeOf(app);
  if (bare) return <div className="cos-full" style={{ background: t.bg, color: t.fg, minHeight: '100%', height: wide ? '100%' : undefined }}>{Mini ? <Mini wide={wide} /> : null}</div>;
  return (
    <div style={{ background: t.bg, color: t.fg, minHeight: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 16px 12px' }}>
        <MoreIcon app={app} size={34} />
        <span style={{ flex: 1, minWidth: 0, fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 17 }}>{app.label}</span>
        {app.href ? <a href={app.href} target="_blank" rel="noreferrer" style={{ flex: 'none', fontSize: 12.5, color: t.fg, textDecoration: 'none', border: `1px solid ${t.sub}`, borderRadius: 999, padding: '4px 10px', opacity: 0.85 }}>open ↗</a> : null}
      </div>
      <div className="cos-full">{Mini ? <Mini /> : null}</div>
    </div>
  );
}

// desktop: the launchpad overlay; picking an app opens it as a window
export function Launchpad({ open, onClose, onOpen }) {
  useEffect(() => {
    if (!open) return undefined;
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="cos-launchpad" onClick={onClose} role="dialog" aria-label="more apps">
      <div className="cos-launchpad-grid">
        {MORE_APPS.map((a) => (a.link ? (
          <a key={a.id} href={a.href} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="cos-launchpad-app">
            <MoreIcon app={a} size={76} />
            <span>{a.label} ↗</span>
          </a>
        ) : (
          <button key={a.id} type="button" onClick={(e) => { e.stopPropagation(); onOpen(a.id); }} className="cos-launchpad-app">
            <MoreIcon app={a} size={76} />
            <span>{a.label}</span>
          </button>
        )))}
      </div>
      <div className="cos-launchpad-hint">esc or click anywhere to close</div>
    </div>
  );
}

// desktop: the mark itself, no app tile. Brand marks are painted through the
// white logo as a mask; apps without one keep their pixel icon.
export function DeskIcon({ app, size = 56 }) {
  if (!app.logo) return <PixelIcon id={app.id} size={size} />;
  const m = `url(/logos/${app.logo}.svg) center / contain no-repeat`;
  return (
    <span style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ width: size * 0.82, height: size * 0.82, display: 'block', background: app.mark, WebkitMask: m, mask: m }} />
    </span>
  );
}

// the launchpad's own dock icon: a 3×3 grid of colored squares
export function LaunchpadIcon({ size = 52 }) {
  const cols = [...ACCENTS, ...ACCENTS.slice(0, 3)];
  return (
    <span style={{ width: size, height: size, borderRadius: '26%', background: NIGHT.tile, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: size * 0.07, padding: size * 0.18, boxSizing: 'border-box', boxShadow: TILE_SHADOW }}>
      {cols.map((c, i) => <span key={i} style={{ background: c, borderRadius: size * 0.05 }} />)}
    </span>
  );
}
