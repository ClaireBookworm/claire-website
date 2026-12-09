// The recs window: a peek at the real shelf (covers from the /recs table),
// each cover opening the full shelf. Loaded only when the window opens.
import recs from '../../../lib/recommendations.json';
import art from '../../../lib/table-art.json';

const faveFirst = (a) => [...a.filter((x) => x.fave), ...a.filter((x) => !x.fave)];
const ROWS = [
  ['books i push on everyone', recs.topBooks.map((t) => ({ type: 'book', title: t }))],
  ['albums', faveFirst(recs.albums).map((x) => ({ type: 'album', title: x.title, by: x.artist }))],
  ['films', faveFirst(recs.films).map((x) => ({ type: 'film', title: x.title, by: x.director }))],
].map(([label, items]) => [label, items.map((x) => ({ ...x, art: art[`${x.type}:${x.title}`] })).filter((x) => x.art && x.art.image).slice(0, 7)]);

export default function ShelfPreview({ reading }) {
  return (
    <div style={{ padding: '26px 28px 30px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap' }}>
        <span style={{ fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 30 }}>the shelf</span>
        <span style={{ fontSize: 14.5, color: '#5b4f72' }}>some of my favorite books, films, albums, and playlists that I love to recommend</span>
      </div>
      <div style={{ fontSize: 14, marginTop: 8 }}><span style={{ color: '#7a6f92' }}>reading now ·</span> <i>{reading.title}</i> by {reading.author}</div>
      {ROWS.map(([label, items]) => (
        <div key={label} style={{ marginTop: 22 }}>
          <div style={{ fontSize: 12, letterSpacing: '.06em', textTransform: 'uppercase', color: '#7a6f92', marginBottom: 10 }}>{label}</div>
          <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 4 }}>
            {items.map((x) => (
              <a key={x.title} href="/recs" title={x.by ? `${x.title} — ${x.by}` : x.title} style={{ flex: 'none', display: 'block', height: 132, aspectRatio: String(x.art.aspect || (x.type === 'album' ? 1 : 0.66)), borderRadius: x.type === 'album' ? 6 : 3, overflow: 'hidden', boxShadow: '0 6px 16px rgba(29,20,48,.18), 0 0 0 .5px rgba(29,20,48,.12)', background: '#e9e5f2' }}>
                <img src={x.art.image} alt={x.title} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', color: 'transparent' }} />
              </a>
            ))}
          </div>
        </div>
      ))}
      <a href="/recs" style={{ display: 'inline-block', marginTop: 26, background: '#ffd84d', color: '#1d1430', textDecoration: 'none', padding: '11px 20px', borderRadius: 999, fontSize: 15 }}>open the whole shelf →</a>
    </div>
  );
}
