import { useEffect, useState } from 'react';
import { ON_REPEAT } from './apps';
import { listenLabel, fromLine, repeatList } from './useListening';

// The lock-screen music player. Live Spotify data when it's connected:
// a playing track ticks forward from the server's progress, a finished one
// sits at 0:00 with a play button. Without Spotify it plays the on-repeat
// list as a toy (and says "on repeat", not "listening now").
const mmss = (ms) => {
  const t = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

const ic = { width: 28, height: 28, fill: 'currentColor' };
const Prev = () => <svg viewBox="0 0 32 32" {...ic}><path d="M15 16 27 8v16zM4 16l11-8v16z" /><rect x="3" y="8" width="2.4" height="16" rx="1" /></svg>;
const Next = () => <svg viewBox="0 0 32 32" {...ic}><path d="M17 16 5 8v16zM28 16 17 8v16z" /><rect x="26.6" y="8" width="2.4" height="16" rx="1" /></svg>;
const Pause = () => <svg viewBox="0 0 32 32" {...ic} width={34} height={34}><rect x="8" y="6" width="5.5" height="20" rx="1.6" /><rect x="18.5" y="6" width="5.5" height="20" rx="1.6" /></svg>;
const Play = () => <svg viewBox="0 0 32 32" {...ic} width={34} height={34}><path d="M9 5.5v21a1 1 0 0 0 1.5.9l17-10.5a1 1 0 0 0 0-1.8l-17-10.5A1 1 0 0 0 9 5.5z" /></svg>;
const Phones = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
    <rect x="3" y="14" width="4.5" height="7" rx="1.8" fill="currentColor" />
    <rect x="16.5" y="14" width="4.5" height="7" rx="1.8" fill="currentColor" />
  </svg>
);

const FAKE_LEN = [222000, 237000, 201000, 214000]; // toy lengths for the on-repeat list

export default function LockPlayer({ listen, className = '', compact = false, onOpen }) {
  const [, tick] = useState(0);
  const [toy, setToy] = useState({ i: 0, start: 0, paused: false, at: 0 });
  useEffect(() => { setToy((t) => ({ ...t, start: Date.now() })); }, []);
  useEffect(() => {
    const id = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);

  let track; let artist; let album; let art; let pos; let len; let playing; let url;
  if (listen.live) {
    ({ track, artist, album, url } = listen);
    art = listen.artBig || listen.art;
    len = listen.durationMs || 1;
    playing = !!listen.isPlaying;
    pos = playing ? Math.min(len, (listen.progressMs || 0) + (Date.now() - (listen.at || Date.now()))) : 0;
  } else {
    const r = repeatList(listen)[toy.i];
    ({ track, artist, album } = r);
    art = r.artBig || r.art;
    url = listen.url;
    len = FAKE_LEN[toy.i % FAKE_LEN.length];
    playing = !toy.paused;
    const elapsed = toy.start ? (toy.paused ? toy.at : Date.now() - toy.start) : 0;
    pos = elapsed % len;
  }

  const toyBtn = (fn) => (e) => {
    e.stopPropagation();
    if (listen.live) { if (onOpen) onOpen(); else window.open(url, '_blank', 'noopener'); return; }
    setToy(fn);
  };
  // the song opens the site's own spotify app (not open.spotify.com) when there is one
  const openApp = (e) => { if (!onOpen) return; e.preventDefault(); e.stopPropagation(); onOpen(); };
  const skip = (d) => toyBtn((t) => ({ i: (t.i + d + ON_REPEAT.length) % ON_REPEAT.length, start: Date.now(), paused: false, at: 0 }));
  const playPause = toyBtn((t) => (t.paused
    ? { ...t, paused: false, start: Date.now() - t.at }
    : { ...t, paused: true, at: Date.now() - t.start }));

  const btn = { border: 0, background: 'none', color: '#fff', padding: 6, cursor: 'pointer', display: 'flex', borderRadius: 999 };
  return (
    <div className={className} onClick={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()} style={{ display: 'block', width: '100%', boxSizing: 'border-box', padding: compact ? '11px 15px 4px' : '14px 16px 10px', borderRadius: 22, color: '#fff', textAlign: 'left' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <a href={url} target="_blank" rel="noreferrer" onClick={openApp} aria-label={`${track} by ${artist} on spotify`} style={{ flex: 'none', display: 'block' }}>
          {art
            ? <img src={art} alt="" width={48} height={48} style={{ width: 48, height: 48, borderRadius: 9, display: 'block', objectFit: 'cover' }} />
            : <span aria-hidden="true" style={{ width: 48, height: 48, borderRadius: 9, display: 'block', background: 'linear-gradient(135deg,#ff6ec7,#7a5cff 55%,#2f5bff)' }} />}
        </a>
        <a href={url} target="_blank" rel="noreferrer" onClick={openApp} style={{ flex: 1, minWidth: 0, color: '#fff', textDecoration: 'none' }}>
          <span style={{ display: 'block', fontSize: 11, opacity: 0.7, textTransform: 'lowercase', letterSpacing: '.02em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{listenLabel(listen)}{listen.live && listen.from ? ` · ${fromLine(listen.from)}` : ''}</span>
          <span style={{ display: 'block', fontWeight: 600, fontSize: 15.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track}</span>
          <span style={{ display: 'block', fontSize: 13.5, opacity: 0.75, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{album ? `${artist} — ${album}` : artist}</span>
        </a>
        <span style={{ flex: 'none', opacity: 0.85, alignSelf: 'flex-start', marginTop: 2 }}><Phones /></span>
      </div>
      <div style={{ marginTop: compact ? 9 : 12, height: 5, borderRadius: 9, background: 'rgba(255,255,255,.22)', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${(pos / len) * 100}%`, background: 'rgba(255,255,255,.85)', borderRadius: 9, transition: 'width 1s linear' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, opacity: 0.6, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
        <span suppressHydrationWarning>{mmss(pos)}</span><span suppressHydrationWarning>-{mmss(len - pos)}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30, marginTop: compact ? -6 : 0, transform: compact ? 'scale(.85)' : undefined }}>
        <button type="button" style={btn} onClick={skip(-1)} aria-label="previous track"><Prev /></button>
        <button type="button" style={btn} onClick={playPause} aria-label={playing ? 'pause' : 'play'}>{playing ? <Pause /> : <Play />}</button>
        <button type="button" style={btn} onClick={skip(1)} aria-label="next track"><Next /></button>
      </div>
    </div>
  );
}
