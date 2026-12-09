// Claire's latest Curius saves (public: curius.app/claire-wang), for the Safari window.
// Uses the same public endpoint the Curius page itself calls. Cached 5 minutes.
const USER_ID = '1940'; // claire-wang on curius

export default async function handler(req, res) {
  try {
    const input = encodeURIComponent(JSON.stringify({ 0: { userId: USER_ID, limit: 12, page: 0, filter: 'all' } }));
    const r = await fetch(`https://curius.app/trpc/bookmark.listByHandle?batch=1&input=${input}`, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ClaireOS/1.0)' } });
    if (!r.ok) throw new Error(`curius ${r.status}`);
    const j = await r.json();
    const list = (j && j[0] && j[0].result && j[0].result.data && j[0].result.data.bookmarks) || [];
    const links = list.map((b) => ({
      title: (b.link && b.link.title) || (b.link && b.link.url) || '',
      url: b.link && b.link.url,
      at: b.createdAt,
      highlights: (b.highlights || []).slice(0, 2).map((h) => h.text).filter(Boolean),
      count: (b.highlights || []).length,
    })).filter((x) => x.url);
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=3600');
    res.status(200).json({ links });
  } catch (e) {
    res.setHeader('Cache-Control', 's-maxage=60');
    res.status(200).json({ links: [], error: String(e.message || e) });
  }
}
