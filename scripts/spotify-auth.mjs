// One-time helper: prints a Spotify refresh token for /api/now-playing.
//
//   1. developer.spotify.com → create app → add redirect URI
//      http://127.0.0.1:8888/callback
//   2. SPOTIFY_CLIENT_ID=... SPOTIFY_CLIENT_SECRET=... node scripts/spotify-auth.mjs
//   3. open the printed link, approve, copy the refresh token it prints
//   4. add all three as env vars in Vercel (Production + Preview)
import http from 'node:http';

const id = process.env.SPOTIFY_CLIENT_ID;
const secret = process.env.SPOTIFY_CLIENT_SECRET;
if (!id || !secret) {
  console.error('set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET first');
  process.exit(1);
}
const redirect = 'http://127.0.0.1:8888/callback';
const scope = 'user-read-recently-played user-read-currently-playing';
const url = `https://accounts.spotify.com/authorize?${new URLSearchParams({ client_id: id, response_type: 'code', redirect_uri: redirect, scope })}`;

http.createServer(async (req, res) => {
  const u = new URL(req.url, redirect);
  if (u.pathname !== '/callback') { res.end(); return; }
  const code = u.searchParams.get('code');
  const r = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: redirect }),
  });
  const j = await r.json();
  res.end(j.refresh_token ? 'got it — check your terminal. you can close this tab.' : 'something went wrong — check your terminal.');
  console.log(j.refresh_token ? `\nSPOTIFY_REFRESH_TOKEN=${j.refresh_token}\n` : j);
  process.exit(0);
}).listen(8888, '127.0.0.1', () => console.log(`open this link and approve:\n\n${url}\n`));
