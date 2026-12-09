// Radio weeks with their tracklists, for the radio window in Claire OS.
// Scrapes the public Spotify embeds (no credentials); cached for a day.
import { WEEKS } from '../../lib/radio';
import { getPlaylistData } from '../../lib/spotify';

export default async function handler(req, res) {
  const weeks = await Promise.all(WEEKS.map(async (w) => {
    const data = await getPlaylistData(w.pid);
    return { wk: w.wk, date: w.date, theme: w.theme, pid: w.pid, tracks: data && data.tracks.length ? data.tracks : (w.fallback || []) };
  }));
  res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=604800');
  res.status(200).json({ weeks });
}
