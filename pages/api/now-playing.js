// What claire is listening to (or last listened to), plus the playlist it
// came from. Uses the Spotify Web API with a refresh token for her account.
//
// Setup (once): create an app at developer.spotify.com, add the redirect URI
// http://127.0.0.1:8888/callback, run `node scripts/spotify-auth.mjs`, then set
// SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and SPOTIFY_REFRESH_TOKEN in Vercel.
// Without them this returns { configured: false } and the site falls back to
// the hand-written "on repeat" list.

const TOKEN_URL = 'https://accounts.spotify.com/api/token';
const API = 'https://api.spotify.com/v1';

async function accessToken() {
  const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: refresh } = process.env;
  if (!id || !secret || !refresh) {
    // names only, never values: says which var this deployment can't see
    const missing = [!id && 'SPOTIFY_CLIENT_ID', !secret && 'SPOTIFY_CLIENT_SECRET', !refresh && 'SPOTIFY_REFRESH_TOKEN'].filter(Boolean);
    return { why: 'missing-env', missing };
  }
  const r = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refresh }),
  });
  if (!r.ok) {
    // spotify's error code (e.g. invalid_grant = bad/revoked refresh token, invalid_client = wrong id/secret)
    let code = null;
    try { code = (await r.json()).error || null; } catch (e) { /* ignore */ }
    return { why: 'spotify-refused', status: r.status, code };
  }
  const j = await r.json();
  return j.access_token ? { token: j.access_token } : { why: 'no-token' };
}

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

async function playlist(ctx, token) {
  if (!ctx || ctx.type !== 'playlist' || !ctx.uri) return null;
  const id = ctx.uri.split(':').pop();
  const fallback = { name: null, url: `https://open.spotify.com/playlist/${id}` };
  try {
    const r = await fetch(`${API}/playlists/${id}?fields=name,external_urls`, { headers: { Authorization: `Bearer ${token}` } });
    if (!r.ok) return fallback; // e.g. spotify-made playlists the API won't describe
    const j = await r.json();
    return { name: j.name || null, url: (j.external_urls && j.external_urls.spotify) || fallback.url };
  } catch (e) {
    return fallback;
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  try {
    const a = await accessToken();
    if (!a.token) return res.status(200).json({ configured: false, ...a });
    const { token } = a;
    const auth = { headers: { Authorization: `Bearer ${token}` } };

    const now = await fetch(`${API}/me/player/currently-playing`, auth);
    if (now.status === 200) {
      const j = await now.json();
      if (j && j.item && j.currently_playing_type === 'track') {
        return res.status(200).json({ configured: true, isPlaying: !!j.is_playing, progressMs: j.progress_ms || 0, at: Date.now(), ...shape(j.item), playlist: await playlist(j.context, token) });
      }
    }

    const recent = await fetch(`${API}/me/player/recently-played?limit=1`, auth);
    if (!recent.ok) return res.status(200).json({ configured: true, error: true });
    const r = await recent.json();
    const it = r.items && r.items[0];
    if (!it) return res.status(200).json({ configured: true, empty: true });
    return res.status(200).json({ configured: true, isPlaying: false, playedAt: it.played_at, ...shape(it.track), playlist: await playlist(it.context, token) });
  } catch (e) {
    return res.status(200).json({ configured: true, error: true });
  }
}
