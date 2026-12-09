// Spotify access token from the refresh token in the env (see pages/api/now-playing.js for setup).
const TOKEN_URL = 'https://accounts.spotify.com/api/token';

export async function accessToken() {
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

