// What claire is listening to (or last listened to), plus the playlist it
// came from. Uses the Spotify Web API with a refresh token for her account.
//
// Setup (once): create an app at developer.spotify.com, add the redirect URI
// http://127.0.0.1:8888/callback, run `node scripts/spotify-auth.mjs`, then set
// SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and SPOTIFY_REFRESH_TOKEN in Vercel.
// Without them this returns { configured: false } and the site falls back to
// the hand-written "on repeat" list.

import { accessToken } from '../../lib/spotifyToken';
import { getPlaylistData } from '../../lib/spotify';
import { ON_REPEAT } from '../../lib/onRepeat';

const API = 'https://api.spotify.com/v1';

const shape = (t) => ({
  track: t.name,
  artist: (t.artists || []).map((a) => a.name).join(', '),
  url: t.external_urls && t.external_urls.spotify,
  album: (t.album && t.album.name) || null,
  // smallest cover for the menu bar, a medium one for the lock-screen player
  art: t.album && t.album.images && t.album.images.length ? t.album.images[t.album.images.length - 1].url : null,
  artBig: t.album && t.album.images && t.album.images.length ? (t.album.images[1] || t.album.images[0]).url : null,
  durationMs: t.duration_ms || null,
});

// Where a track was played from. Spotify gives a "context" (playlist, album,
// artist, or the liked-songs collection); we look up its name. Spotify-made
// playlists often can't be described through the API, so name may be null.
const KINDS = { playlist: 'playlist', album: 'album', artist: 'artist', collection: 'liked songs' };
async function describe(ctx, token) {
  if (!ctx || !ctx.uri || !KINDS[ctx.type]) return null;
  const id = ctx.uri.split(':').pop();
  const url = (ctx.external_urls && ctx.external_urls.spotify) || (ctx.type === 'collection' ? 'https://open.spotify.com/collection/tracks' : `https://open.spotify.com/${ctx.type}/${id}`);
  if (ctx.type === 'collection') return { type: 'collection', name: 'liked songs', url };
  const path = { playlist: `playlists/${id}?fields=name,external_urls,images`, album: `albums/${id}`, artist: `artists/${id}` }[ctx.type];
  try {
    const r = await fetch(`${API}/${path}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!r.ok) {
      // spotify no longer lets this app read playlists through the api; the public
      // embed page still has the name + cover (private playlists stay hidden)
      if (ctx.type === 'playlist') {
        const e = await getPlaylistData(id);
        if (e && e.name) return { type: 'playlist', name: e.name, url, art: e.art };
      }
      return { type: ctx.type, name: null, url };
    }
    const j = await r.json();
    const imgs = j.images || [];
    return { type: ctx.type, name: j.name || null, url: (j.external_urls && j.external_urls.spotify) || url, art: imgs.length ? imgs[imgs.length > 1 ? 1 : 0].url : null };
  } catch (e) {
    return { type: ctx.type, name: null, url };
  }
}

// The track's own source if it was a playlist/album/liked songs; otherwise the
// most recent playlist or album in her last 50 plays (marked recent: true).
async function source(ctx, recentItems, token) {
  if (ctx && ['playlist', 'album', 'collection'].includes(ctx.type)) return describe(ctx, token);
  const hit = (recentItems || []).find((it) => it.context && ['playlist', 'album'].includes(it.context.type));
  if (!hit) return ctx ? describe(ctx, token) : null;
  const d = await describe(hit.context, token);
  return d ? { ...d, recent: true } : null;
}

// The last album she listened to that isn't the current song's album: an album
// she played as an album if there is one in her last 50 plays, otherwise the
// album of the most recent other track (skipping singles).
function lastAlbum(items, currentTrack) {
  const skip = currentTrack && currentTrack.album ? currentTrack.album.id : null;
  const pack = (al, how) => ({
    name: al.name,
    artist: (al.artists || []).map((a) => a.name).join(', '),
    url: al.external_urls && al.external_urls.spotify,
    art: al.images && al.images.length ? al.images[al.images.length - 1].url : null,
    how,
  });
  const played = items.find((it) => it.context && it.context.type === 'album' && it.track.album && it.track.album.id !== skip);
  if (played) return pack(played.track.album, 'played as an album');
  const any = items.find((it) => it.track && it.track.album && it.track.album.id !== skip && it.track.album.album_type === 'album');
  return any ? pack(any.track.album, 'from a recent song') : null;
}

// her last few distinct tracks, newest first, for the spotify app's "recently played" row
function recentList(items) {
  const seen = new Set(); const out = [];
  for (const it of items) {
    const t = it.track; if (!t || seen.has(t.id)) continue;
    seen.add(t.id);
    const imgs = (t.album && t.album.images) || [];
    out.push({ track: t.name, artist: (t.artists || []).map((a) => a.name).join(', '), art: imgs.length ? (imgs[1] || imgs[0]).url : null, url: t.external_urls && t.external_urls.spotify });
    if (out.length >= 8) break;
  }
  return out;
}

// the playlists she's played from most recently (distinct, up to 6)
async function recentPlaylists(items, token) {
  const seen = new Set(); const ctxs = [];
  for (const it of items) {
    const c = it.context;
    if (!c || c.type !== 'playlist' || seen.has(c.uri)) continue;
    seen.add(c.uri); ctxs.push(c);
    if (ctxs.length >= 10) break;
  }
  const out = await Promise.all(ctxs.map((c) => describe(c, token)));
  const names = new Set();
  return out.filter((x) => x && x.name && !names.has(x.name) && names.add(x.name));
}

// cover art + links for the hand-written on-repeat songs, found by search and
// kept for half a day (the list barely changes)
let repeatCache = null; let repeatAt = 0;
async function repeatArt(token) {
  if (repeatCache && Date.now() - repeatAt < 12 * 3600e3) return repeatCache;
  const out = await Promise.all(ON_REPEAT.map(async (r) => {
    try {
      const q = encodeURIComponent(`${r.track} ${r.artist}`);
      const x = await fetch(`${API}/search?type=track&limit=1&q=${q}`, { headers: { Authorization: `Bearer ${token}` } });
      if (!x.ok) return null;
      const t = (((await x.json()).tracks || {}).items || [])[0];
      if (!t) return null;
      const s = shape(t);
      return { art: s.art, artBig: s.artBig, url: s.url };
    } catch (e) { return null; }
  }));
  if (out.some(Boolean)) { repeatCache = out; repeatAt = Date.now(); }
  return out;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  try {
    const a = await accessToken();
    if (!a.token) return res.status(200).json({ configured: false, ...a });
    const { token } = a;
    const auth = { headers: { Authorization: `Bearer ${token}` } };

    const [now, recent] = await Promise.all([
      fetch(`${API}/me/player/currently-playing`, auth),
      fetch(`${API}/me/player/recently-played?limit=50`, auth),
    ]);
    const items = recent.ok ? ((await recent.json()).items || []) : [];

    if (now.status === 200) {
      const j = await now.json();
      if (j && j.item && j.currently_playing_type === 'track') {
        return res.status(200).json({ configured: true, isPlaying: !!j.is_playing, progressMs: j.progress_ms || 0, at: Date.now(), ...shape(j.item), from: await source(j.context, items, token), lastAlbum: lastAlbum(items, j.item), recent: recentList(items), playlists: await recentPlaylists(items, token), repeat: await repeatArt(token) });
      }
    }

    if (!recent.ok) return res.status(200).json({ configured: true, error: true, repeat: await repeatArt(token) });
    const it = items[0];
    if (!it) return res.status(200).json({ configured: true, empty: true, repeat: await repeatArt(token) });
    return res.status(200).json({ configured: true, isPlaying: false, playedAt: it.played_at, ...shape(it.track), from: await source(it.context, items, token), lastAlbum: lastAlbum(items, it.track), recent: recentList(items), playlists: await recentPlaylists(items, token), repeat: await repeatArt(token) });
  } catch (e) {
    return res.status(200).json({ configured: true, error: true });
  }
}
