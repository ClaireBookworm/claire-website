import { useEffect, useState } from 'react';
import { ON_REPEAT } from './apps';

// Live "last listened to" from /api/now-playing; falls back to the
// hand-written on-repeat list until Spotify is connected.
export function useListening() {
  const [d, setD] = useState(null);
  useEffect(() => {
    let on = true;
    const get = () => fetch('/api/now-playing').then((r) => r.json()).then((j) => { if (on) setD(j); }).catch(() => {});
    get();
    const id = setInterval(get, 60000);
    return () => { on = false; clearInterval(id); };
  }, []);
  if (d && d.configured && d.track) return { live: true, ...d };
  return { live: false, repeat: d && d.repeat, isPlaying: false, track: ON_REPEAT[0].track, artist: ON_REPEAT[0].artist, url: 'https://open.spotify.com/user/rsjahryaqu08yocko5k5cfd9s', playlist: null };
}

export function ago(iso) {
  if (!iso) return '';
  const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (m < 2) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
}

export const listenLabel = (l) => (l.isPlaying ? 'listening now' : l.live ? `last listened ${ago(l.playedAt)}`.trim() : 'on repeat');

// "from the playlist “x”", "from liked songs", or "last album: x" when the
// track itself had no playlist/album and we fell back to her recent plays.
export function fromLine(f) {
  if (!f) return '';
  if (f.type === 'collection') return 'from liked songs';
  if (f.recent) return f.name ? `last ${f.type}: ${f.name}` : `a recent ${f.type}`;
  return f.name ? `from the ${f.type} “${f.name}”` : `from a ${f.type}`;
}

// the on-repeat songs with whatever cover art / links the api found for them
export const repeatList = (l) => ON_REPEAT.map((r, i) => ({ ...r, ...((l && l.repeat && l.repeat[i]) || {}) }));
