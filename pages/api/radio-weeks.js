// Radio show playlists: Claire's own *public* playlists named like a week
// ("week 3: oct 6", "wk 12", ...), with when each was made (first track's
// added_at). Private playlists are never returned. Used to find season 2.
import { accessToken } from '../../lib/spotifyToken';

const API = 'https://api.spotify.com/v1';
const WEEK = /^\s*(week|wk)\s*\.?\s*\d+/i;

export default async function handler(req, res) {
  const t = await accessToken();
  if (!t.token) return res.status(200).json({ configured: false, why: t.why });
  const auth = { headers: { Authorization: `Bearer ${t.token}` } };
  const me = await fetch(`${API}/me`, auth).then((r) => (r.ok ? r.json() : null));
  const mine = [];
  let url = `${API}/me/playlists?limit=50`;
  for (let i = 0; url && i < 20; i++) {
    const r = await fetch(url, auth);
    if (!r.ok) return res.status(200).json({ configured: true, error: r.status });
    const j = await r.json();
    (j.items || []).forEach((p) => { if (p && p.public && me && p.owner && p.owner.id === me.id && WEEK.test(p.name)) mine.push(p); });
    url = j.next;
  }
  const weeks = await Promise.all(mine.map(async (p) => {
    const first = await fetch(`${API}/playlists/${p.id}/tracks?limit=1&fields=items(added_at)`, auth).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    return { id: p.id, name: p.name, tracks: p.tracks ? p.tracks.total : null, made: first && first.items && first.items[0] ? first.items[0].added_at : null };
  }));
  weeks.sort((a, b) => String(a.made).localeCompare(String(b.made)));
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');
  return res.status(200).json({ configured: true, count: weeks.length, weeks });
}
