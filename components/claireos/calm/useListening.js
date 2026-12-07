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
  return { live: false, isPlaying: false, track: ON_REPEAT[0].track, artist: ON_REPEAT[0].artist, url: 'https://open.spotify.com/user/rsjahryaqu08yocko5k5cfd9s', playlist: null };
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
