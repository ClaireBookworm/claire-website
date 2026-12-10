import { useState } from 'react';
import { Ico } from './glyphs';
import { GroupPfp, MemberPopup } from './pfp';
import { useListening, listenLabel, repeatList } from './useListening';
import { MacMessages } from './macapps';
import { LYFT, PEOPLE, FILMS, WATCHLIST, BELI, RESTAURANTS, CALENDAR, AIRPORTS, TRIPS, CITY, PASSPORT } from '../../../lib/moreApps';
import { CLAUDE_CHATS } from '../../../lib/claudeChats';

// The little imitation apps. Loaded only when one is opened (see MORE_APPS in
// more.js), so the first page load doesn't carry their code and data.

// "more apps": other apps Claire lives in, each with a one-line summary and a
// tiny working imitation of its UI (in Claire OS style, not the real app's).
// Phone: page 2 of the home screen. Desktop: the launchpad.

const ink = '#1d1430';
const sub = '#7a6f92';
const mono = "'JetBrains Mono', ui-monospace, monospace";

/* ---------- calendar ---------- */
function CalendarMini() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ fontSize: 12, color: sub, fontFamily: mono }}>{CALENDAR.label}</div>
      {CALENDAR.days.map((day) => (
        <div key={day.d} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ width: 30, flex: 'none', fontFamily: mono, fontSize: 12, color: sub, paddingTop: 5 }}>{day.d}</span>
          <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {day.items.map((it) => (
              <span key={it.what} style={{ display: 'flex', gap: 8, alignItems: 'baseline', background: `${it.c}22`, borderLeft: `3px solid ${it.c}`, borderRadius: 6, padding: '4px 8px', fontSize: 13, lineHeight: 1.35 }}>
                <span style={{ fontFamily: mono, fontSize: 11, color: sub, flex: 'none' }}>{it.t}</span>
                <span>{it.what}</span>
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------- claude: her chats, app-style (recents list → conversation) ---------- */
const cl = { bg: '#faf9f5', side: '#f5f4ee', bubble: '#f0eee6', line: '#e8e6dc', ink: '#1f1e1d', sub: '#87867f', accent: '#c96442', sans: "ui-sans-serif, -apple-system, 'Segoe UI', system-ui, sans-serif", serif: "'Newsreader', Georgia, serif" };
// **bold** and *italic* inside a line
function rich(t) {
  return t.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((x, i) => (x.startsWith('**') ? <b key={i}>{x.slice(2, -2)}</b> : x.startsWith('*') ? <i key={i}>{x.slice(1, -1)}</i> : x));
}
const turnsOf = (c) => c.turns || [{ q: c.q, status: c.status, a: c.a }];
function ClaudeBlock({ b }) {
  if (b.i) return <p style={{ margin: '0 0 14px', fontStyle: 'italic' }}>{b.i}</p>;
  if (b.h) return <p style={{ margin: '18px 0 8px', fontWeight: 650 }}>{b.h}</p>;
  if (b.m) return <p style={{ margin: '4px 0 14px', textAlign: 'center', fontStyle: 'italic', fontSize: 17 }}>{b.m}</p>;
  if (b.li) return <ul style={{ margin: '0 0 14px', paddingLeft: 22 }}>{b.li.map((x) => <li key={x} style={{ marginBottom: 6 }}>{rich(x)}</li>)}</ul>;
  if (b.table) {
    const cell = { textAlign: 'left', verticalAlign: 'top', padding: '9px 12px 9px 0', borderBottom: `1px solid ${cl.line}` };
    return (
      <div style={{ overflowX: 'auto', margin: '0 0 16px' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: 13.5, lineHeight: 1.45, minWidth: 540 }}>
          <thead><tr>{b.table.head.map((h) => <th key={h} style={{ ...cell, fontWeight: 650 }}>{h}</th>)}</tr></thead>
          <tbody>{b.table.rows.map((r) => <tr key={r[0]}>{r.map((x, k) => <td key={k} style={{ ...cell, whiteSpace: k === 1 ? 'nowrap' : 'normal', minWidth: k === 0 ? 120 : undefined, fontWeight: k === 1 ? 600 : 400 }}>{x}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  return <p style={{ margin: '0 0 14px' }}>{rich(b.p)}</p>;
}
function ClaudeChat({ chat }) {
  return (
    <div style={{ fontFamily: cl.sans, fontSize: 15, lineHeight: 1.6, color: cl.ink }}>
      {turnsOf(chat).map((t) => (
        <div key={t.q} style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', margin: '6px 0 16px' }}>
            <div style={{ maxWidth: '82%', background: cl.bubble, borderRadius: 14, padding: '10px 14px', lineHeight: 1.5 }}>{t.q}</div>
          </div>
          {t.status ? <div style={{ fontSize: 13.5, color: cl.sub, marginBottom: 12 }}>{t.status} <Ico name="right" size={11} weight={2.6} style={{ display: 'inline-block', verticalAlign: '-1px' }} /></div> : null}
          {t.a.map((b, k) => <ClaudeBlock key={k} b={b} />)}
        </div>
      ))}
    </div>
  );
}
const claudeInput = (txt) => <div style={{ border: `1px solid ${cl.line}`, borderRadius: 18, padding: '14px 16px', color: cl.sub, fontSize: 15, background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,.04)', fontFamily: cl.sans }}>{txt}</div>;
function ClaudeMini({ wide }) {
  const [open, setOpen] = useState(wide ? 0 : null);
  const chat = open == null ? null : CLAUDE_CHATS[open];
  const recents = (
    <>
      {CLAUDE_CHATS.map((c, k) => (
        <button key={c.title} type="button" onClick={() => setOpen(k)} style={{ display: 'flex', width: '100%', alignItems: 'baseline', gap: 10, border: 0, borderRadius: 8, background: wide && open === k ? '#e9e7df' : 'none', padding: wide ? '7px 10px' : '12px 0', borderBottom: wide ? 0 : `1px solid ${cl.line}`, textAlign: 'left', cursor: 'pointer', color: cl.ink, font: 'inherit', fontSize: wide ? 13.5 : 15 }}>
          <span style={{ flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.title}</span>
          {wide ? null : <span style={{ fontSize: 12.5, color: cl.sub }}>{c.when}</span>}
        </button>
      ))}
    </>
  );
  if (wide) {
    return (
      <div style={{ display: 'flex', background: cl.bg, color: cl.ink, fontFamily: cl.sans, height: '100%' }}>
        <div style={{ width: 210, flex: 'none', background: cl.side, borderRight: `1px solid ${cl.line}`, padding: '14px 10px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ fontFamily: cl.serif, fontSize: 21, padding: '0 10px 12px' }}>Claude</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', fontSize: 13.5 }}><span style={{ width: 20, height: 20, borderRadius: '50%', background: cl.accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Ico name="plus" size={12} weight={2.8} /></span>New chat</div>
          <div style={{ fontSize: 12, color: cl.sub, padding: '14px 10px 6px' }}>Recents</div>
          {recents}
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderTop: `1px solid ${cl.line}`, fontSize: 13 }}><img src="/clairebookworm.jpg" alt="" width={24} height={24} style={{ borderRadius: '50%' }} />Claire</div>
        </div>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '12px 22px', fontSize: 13.5, borderBottom: `1px solid ${cl.line}` }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>{chat.title} <span style={{ color: cl.sub }}><Ico name="down" size={13} /></span></span></div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '18px 0 6px' }}>
            <div style={{ maxWidth: 640, margin: '0 auto', padding: '0 24px' }}><ClaudeChat key={open} chat={chat} /></div>
          </div>
          <div style={{ maxWidth: 640, width: '100%', margin: '0 auto', padding: '6px 24px 16px', boxSizing: 'border-box' }}>{claudeInput('Reply to Claude…')}</div>
        </div>
      </div>
    );
  }
  if (!chat) {
    return (
      <div style={{ background: cl.bg, color: cl.ink, padding: '14px 18px 20px', minHeight: 420, fontFamily: cl.sans }}>
        <div style={{ fontFamily: cl.serif, fontSize: 26, margin: '4px 0 10px' }}>Recents</div>
        {recents}
        <div style={{ marginTop: 22 }}>{claudeInput('How can I help you today?')}</div>
      </div>
    );
  }
  return (
    <div style={{ background: cl.bg, color: cl.ink, padding: '10px 18px 18px' }}>
      <button type="button" onClick={() => setOpen(null)} style={{ border: `1px solid ${cl.line}`, background: '#fff', borderRadius: 999, width: 38, height: 38, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: cl.ink }} aria-label="back to recents"><Ico name="left" size={18} /></button>
      <div style={{ marginTop: 10 }}><ClaudeChat chat={chat} /></div>
      {claudeInput('Reply to Claude…')}
    </div>
  );
}

/* ---------- spotify-style home: live from her account ---------- */
function SpotifyMini({ wide }) {
  const l = useListening();
  const green = '#1ed760';
  const art = (src, size, r = 4) => (src ? <img src={src} alt="" width={size} height={size} style={{ width: size, height: size, borderRadius: r, objectFit: 'cover', flex: 'none', display: 'block' }} /> : <span style={{ width: size, height: size, borderRadius: r, flex: 'none', display: 'block', background: 'linear-gradient(135deg,#ff6ec7,#2f5bff)' }} />);
  const tiles = [
    l.from && l.from.name ? { name: l.from.name, url: l.from.url, art: l.from.art || null } : null,
    l.lastAlbum ? { name: l.lastAlbum.name, url: l.lastAlbum.url, art: l.lastAlbum.art } : null,
    { name: 'Liked Songs', url: 'https://open.spotify.com/collection/tracks', liked: true },
    ...repeatList(l).slice(0, wide ? 5 : 3).map((r) => ({ name: r.track, sub: r.artist, art: r.art || null, url: r.url || 'https://open.spotify.com/search/' + encodeURIComponent(`${r.track} ${r.artist}`) })),
  ].filter(Boolean).filter((t, i, all) => all.findIndex((u) => u.url === t.url) === i).slice(0, wide ? 8 : 6); // the playing-from album and last album are often the same
  const recent = l.recent && l.recent.length ? l.recent : repeatList(l).map((r) => ({ track: r.track, artist: r.artist, art: r.artBig || r.art, url: r.url }));
  const card = wide ? 150 : 112;
  const heading = (txt) => (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, margin: '22px 0 10px' }}>
      <span style={{ fontWeight: 800, fontSize: wide ? 22 : 19 }}>{txt}</span>
      <span style={{ fontSize: 11.5, color: '#9a9a9a' }}>opens spotify ↗</span>
    </div>
  );
  const shelf = (items, render) => (
    <div style={wide ? { display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${card}px, 1fr))`, gap: 16 } : { display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 6 }}>{items.map(render)}</div>
  );
  const cardEl = (key, url, src, title, subtitle) => (
    <a key={key} href={url} target="_blank" rel="noreferrer" style={{ width: wide ? 'auto' : card, flex: 'none', color: '#fff', textDecoration: 'none', padding: wide ? 10 : 0, borderRadius: 8, background: wide ? 'rgba(255,255,255,.03)' : 'none' }}>
      {wide ? <span style={{ display: 'block', aspectRatio: '1', borderRadius: 6, overflow: 'hidden' }}>{src ? <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : <span style={{ display: 'block', width: '100%', height: '100%', background: 'linear-gradient(135deg,#ff6ec7,#2f5bff)' }} />}</span> : art(src, card, 4)}
      <span style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginTop: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</span>
      <span style={{ display: 'block', fontSize: 11.5, color: '#b3b3b3', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{subtitle}</span>
    </a>
  );
  const player = (
    <a href={l.url} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 10, background: wide ? '#181818' : '#3a2a4a', borderRadius: wide ? 0 : 8, padding: wide ? '10px 16px' : 7, margin: wide ? 0 : '14px 0 12px', color: '#fff', textDecoration: 'none', position: 'relative', overflow: 'hidden', borderTop: wide ? '1px solid #282828' : 0 }}>
      {art(l.art || l.artBig, wide ? 48 : 38, 4)}
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{l.track}</span>
        <span style={{ display: 'block', fontSize: 12, color: '#cfcfcf' }}>{l.artist} · <span style={{ color: green }}>{listenLabel(l)}</span></span>
      </span>
      <span style={{ paddingRight: 8 }}><Ico name={l.isPlaying ? 'pause' : 'play'} size={22} /></span>
      <span style={{ position: 'absolute', left: wide ? 16 : 7, right: wide ? 16 : 7, bottom: 2, height: 2, background: 'rgba(255,255,255,.25)', borderRadius: 2 }}><span style={{ display: 'block', height: '100%', width: l.isPlaying && l.durationMs ? `${Math.min(100, ((l.progressMs || 0) / l.durationMs) * 100)}%` : '0%', background: '#fff' }} /></span>
    </a>
  );
  const main = (
    <>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 14 }}>
        {wide ? null : <img src="/clairebookworm.jpg" alt="" width={30} height={30} style={{ borderRadius: '50%' }} />}
        {['All', 'Music', 'Podcasts'].map((c, i) => <span key={c} style={{ fontSize: 13, padding: '5px 13px', borderRadius: 999, background: i ? '#2a2a2a' : green, color: i ? '#fff' : '#000', fontWeight: 600 }}>{c}</span>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: wide ? 'repeat(4, 1fr)' : '1fr 1fr', gap: 7 }}>
        {tiles.map((t) => (
          <a key={t.name} href={t.url} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.08)', borderRadius: 5, overflow: 'hidden', color: '#fff', textDecoration: 'none', height: wide ? 56 : 48 }}>
            {t.liked ? <span style={{ width: wide ? 56 : 48, height: wide ? 56 : 48, flex: 'none', background: 'linear-gradient(135deg,#450af5,#c4efd9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ico name="heart" size={wide ? 22 : 19} /></span> : art(t.art, wide ? 56 : 48, 0)}
            <span style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.2, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', paddingRight: 6 }}>{t.name}</span>
          </a>
        ))}
      </div>
      {l.playlists && l.playlists.length ? (
        <>
          {heading('Your recent playlists')}
          {shelf(l.playlists, (pl) => cardEl(pl.url, pl.url, pl.art, pl.name, 'Playlist'))}
        </>
      ) : null}
      {heading('Recently played')}
      {shelf(recent, (r) => cardEl(r.track + r.artist, r.url || l.url, r.art, r.track, r.artist))}
    </>
  );
  if (wide) {
    const lib = [
      { name: 'Liked Songs', sub: 'Playlist', url: 'https://open.spotify.com/collection/tracks', liked: true },
      ...(l.playlists || []).map((pl) => ({ name: pl.name, sub: 'Playlist · clairebookworm', url: pl.url, art: pl.art })),
      ...(l.lastAlbum ? [{ name: l.lastAlbum.name, sub: `Album · ${l.lastAlbum.artist}`, url: l.lastAlbum.url, art: l.lastAlbum.art }] : []),
    ];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#000', color: '#fff' }}>
        <div style={{ flex: 1, minHeight: 0, display: 'flex', gap: 8, padding: 8 }}>
          <div style={{ width: 250, flex: 'none', background: '#121212', borderRadius: 8, padding: '14px 10px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 6px 12px' }}>
              <img src="/clairebookworm.jpg" alt="" width={26} height={26} style={{ borderRadius: '50%' }} />
              <span style={{ fontWeight: 700, fontSize: 15 }}>Your Library</span>
            </div>
            {lib.map((x) => (
              <a key={x.url + x.name} href={x.url} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 6, borderRadius: 6, color: '#fff', textDecoration: 'none' }}>
                {x.liked ? <span style={{ width: 44, height: 44, flex: 'none', borderRadius: 4, background: 'linear-gradient(135deg,#450af5,#c4efd9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ico name="heart" size={18} /></span> : art(x.art, 44, 4)}
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: 'block', fontSize: 13.5, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{x.name}</span>
                  <span style={{ display: 'block', fontSize: 12, color: '#a7a7a7', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{x.sub}</span>
                </span>
              </a>
            ))}
          </div>
          <div style={{ flex: 1, minWidth: 0, overflowY: 'auto', borderRadius: 8, padding: '16px 22px 24px', background: 'linear-gradient(180deg,#1f3b2c 0,#121212 220px)' }}>{main}</div>
        </div>
        {player}
      </div>
    );
  }
  return (
    <div style={{ background: 'linear-gradient(180deg,#1f3b2c 0,#121212 160px)', color: '#fff', padding: '14px 14px 0', minHeight: 520, display: 'flex', flexDirection: 'column' }}>
      {main}
      <div style={{ flex: 1 }} />
      {player}
    </div>
  );
}

/* ---------- lyft-style profile + "where to?" ---------- */
const BADGE_CLIP = {
  shield: 'polygon(50% 100%, 0 72%, 0 12%, 50% 0, 100% 12%, 100% 72%)',
  penta: 'polygon(50% 0, 100% 38%, 81% 100%, 19% 100%, 0 38%)',
  house: 'polygon(50% 0, 100% 30%, 100% 100%, 0 100%, 0 30%)',
  hex: 'polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)',
};
function LyftMini() {
  const [to, setTo] = useState(null);
  const pink = '#a1239b';
  return (
    <div style={{ background: '#fff', color: '#1a1225', paddingBottom: 18 }}>
      <div style={{ textAlign: 'center', fontWeight: 700, fontSize: 16, padding: '4px 0 12px' }}>Profile</div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <img src="/clairebookworm.jpg" alt="" width={92} height={92} style={{ borderRadius: '50%', display: 'block' }} />
        <div style={{ fontWeight: 800, fontSize: 28, marginTop: 8 }}>Claire <span style={{ color: pink, fontSize: 20 }}>✔︎</span></div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', margin: '14px 22px 0', paddingTop: 14, borderTop: '1px solid #e7e4ea' }}>
        {[[LYFT.rides, 'Rides'], [`★${LYFT.rating}`, 'Rating'], [LYFT.years, 'Years']].map(([v, k], i) => (
          <span key={k} style={{ flex: 1, textAlign: 'center', borderLeft: i ? '2px solid #e7e4ea' : 0 }}>
            <span style={{ display: 'block', fontWeight: 800, fontSize: 24 }}>{v}</span>
            <span style={{ display: 'block', fontSize: 13, color: '#6b6478' }}>{k}</span>
          </span>
        ))}
      </div>
      <div style={{ height: 8, background: '#f1eff3', margin: '18px 0 14px' }} />
      <div style={{ padding: '0 16px' }}>
        <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 10 }}>Your badges</div>
        <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 4 }}>
          {LYFT.badges.map((b) => (
            <div key={b.name} style={{ flex: 'none', width: 84, textAlign: 'center' }}>
              <div style={{ width: 70, height: 70, margin: '0 auto', clipPath: BADGE_CLIP[b.shape], background: `linear-gradient(160deg, ${b.c[0]}, ${b.c[1]})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>{b.icon}</div>
              <div style={{ fontWeight: 800, fontSize: 12.5, marginTop: 6 }}>{b.name}</div>
              <div style={{ fontSize: 12, color: '#6b6478' }}>{b.sub}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ height: 8, background: '#f1eff3', margin: '16px 0 14px' }} />
      <div style={{ padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#f1eff3', borderRadius: 999, padding: '12px 16px', fontWeight: 700, fontSize: 17 }}>
          <span style={{ color: pink }}>●</span>{to ? <span>To: {to.name}</span> : 'Where to?'}
        </div>
        <div style={{ fontSize: 12, color: '#6b6478', letterSpacing: '.06em', margin: '12px 0 2px' }}>RECENT DESTINATIONS</div>
        {LYFT.places.map((pl) => (
          <button key={pl.name} type="button" onClick={() => setTo(pl)} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', border: 0, borderBottom: '1px solid #eee', background: to === pl ? '#faf0fa' : 'none', padding: '11px 4px', textAlign: 'left', cursor: 'pointer', font: 'inherit', color: '#1a1225' }}>
            <span style={{ width: 34, height: 34, borderRadius: '50%', background: '#f1eff3', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', color: '#ff00bf' }}><Ico name="pin" size={17} /></span>
            <span style={{ flex: 1 }}><span style={{ display: 'block', fontWeight: 600, fontSize: 15 }}>{pl.name}</span><span style={{ display: 'block', fontSize: 12.5, color: '#6b6478' }}>{pl.sub}, San Francisco</span></span>
            <span style={{ color: '#aaa' }}><Ico name="right" size={15} /></span>
          </button>
        ))}
        {to ? (
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(to.q)}`} target="_blank" rel="noreferrer" style={{ display: 'block', textAlign: 'center', marginTop: 14, background: pink, color: '#fff', borderRadius: 999, padding: '12px 0', fontWeight: 700, textDecoration: 'none' }}>see {to.name} on a map ↗</a>
        ) : null}
      </div>
    </div>
  );
}

/* ---------- messages-style: her fab people (names only for now) ---------- */
const domainOf = (u) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');
function MessagesMini({ wide }) {
  const [pop, setPop] = useState(null); // which group's member list is open
  if (wide) return <MacMessages />; // desktop window: the mac layout
  const pinned = PEOPLE.filter((x) => x.group);
  const rest = PEOPLE.filter((x) => !x.group);
  const row = { display: 'flex', alignItems: 'center', gap: 12, padding: '2px 0', color: '#000', textDecoration: 'none' };
  return (
    <div style={{ background: '#fff', color: '#000', padding: '0 16px 18px' }}>
      <div style={{ fontWeight: 800, fontSize: 32, letterSpacing: '-.02em', margin: '4px 0 8px' }}>Messages</div>
      <div style={{ background: '#eeeef0', borderRadius: 10, padding: '8px 12px', color: '#8e8e93', fontSize: 15, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 6 }}><Ico name="search" size={15} />Search</div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${pinned.length}, 1fr)`, gap: 6, marginBottom: 10 }}>
        {pinned.map((g, i) => (
          <span key={g.name} style={{ position: 'relative' }}>
            <button type="button" onClick={() => setPop(pop === g.name ? null : g.name)} aria-expanded={pop === g.name} style={{ width: '100%', border: 0, background: 'none', padding: 0, font: 'inherit', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <GroupPfp x={g} size={58} />
              <span style={{ fontSize: 12, color: '#3c3c43', textAlign: 'center', lineHeight: 1.2 }}>{g.name}</span>
            </button>
            {pop === g.name ? <MemberPopup x={g} onClose={() => setPop(null)} align={i === 0 ? 'left' : i === pinned.length - 1 ? 'right' : 'center'} /> : null}
          </span>
        ))}
      </div>
      {rest.map((x) => {
        const inner = (
          <>
            {x.gc ? <GroupPfp x={x} size={44} /> : (
              <span style={{ width: 44, height: 44, borderRadius: '50%', flex: 'none', background: `linear-gradient(180deg, ${x.c[0]}, ${x.c[1]})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: x.emoji ? 23 : 17, fontWeight: 600, color: 'rgba(0,0,0,.5)' }} aria-hidden="true">
                {x.emoji || x.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}
              </span>
            )}
            <span style={{ flex: 1, minWidth: 0, borderBottom: '1px solid #e5e5ea', padding: '10px 0 13px', display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <b style={{ fontWeight: 600, fontSize: 16.5, flex: 'none' }}>{x.name}</b>
              {x.url ? <span style={{ fontSize: 12.5, color: '#0a7cff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{domainOf(x.url)} ↗</span> : x.members ? <span style={{ fontSize: 12.5, color: '#8e8e93', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{x.members}</span> : null}
              <span style={{ marginLeft: 'auto', color: '#c7c7cc', flex: 'none' }}><Ico name="right" size={15} weight={2.6} /></span>
            </span>
          </>
        );
        if (x.url) return <a key={x.name} href={x.url} target="_blank" rel="noreferrer" style={row} aria-label={`${x.name}'s website, ${domainOf(x.url)}`}>{inner}</a>;
        if (x.gc) return (
          <span key={x.name} style={{ position: 'relative', display: 'block' }}>
            <button type="button" onClick={() => setPop(pop === x.name ? null : x.name)} aria-expanded={pop === x.name} style={{ ...row, width: '100%', border: 0, background: 'none', font: 'inherit', textAlign: 'left', cursor: 'pointer' }}>{inner}</button>
            {pop === x.name ? <MemberPopup x={x} onClose={() => setPop(null)} align="left" /> : null}
          </span>
        );
        return <div key={x.name} style={row}>{inner}</div>;
      })}
      {/* colors passed as query params (the ring's own override), so the embed on my old site keeps its white-on-dark config */}
      <iframe src="https://overengineering.kognise.dev/embed/claire?text_color=%238e8e93&border_color=transparent&link_color=%230a7cff&on_link_color=%23ffffff" title="overengineeRING embed" width="100%" height="100" frameBorder="0" style={{ userSelect: 'none', display: 'block', marginTop: 16, border: 0 }} />
    </div>
  );
}

/* ---------- letterboxd-style profile: dark, favorites, recent activity, ratings ---------- */
const lb = { bg: '#14181c', line: '#2c3440', text: '#9ab', white: '#fff', green: '#00e054' };
const starStr = (n) => '★'.repeat(Math.floor(n)) + (n % 1 ? '½' : '');
function Poster({ f, small }) {
  return (
    f.img ? <img src={`/films/${f.img}.webp`} alt={f.title} title={f.title} loading="lazy" style={{ width: '100%', aspectRatio: '2 / 3', objectFit: 'cover', display: 'block', borderRadius: 4, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.18), 0 0 0 1px rgba(255,255,255,.12)' }} /> : <div style={{ aspectRatio: '2 / 3', borderRadius: 4, background: `linear-gradient(165deg, ${f.c[0]}, ${f.c[1]})`, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.18)', display: 'flex', alignItems: 'flex-end', padding: small ? 5 : 6, overflow: 'hidden' }}>
      <span style={{ fontFamily: "'Newsreader', Georgia, serif", fontSize: small ? 9.5 : 10.5, lineHeight: 1.1, color: '#fff', textShadow: '0 1px 3px rgba(0,0,0,.6)', letterSpacing: '.02em' }}>{f.title}</span>
    </div>
  );
}
function FilmsMini() {
  const [tab, setTab] = useState('Profile');
  const max = Math.max(...FILMS.histogram);
  const label = (t) => <div style={{ fontSize: 10.5, letterSpacing: '.14em', color: lb.text, padding: '12px 0 8px', borderTop: `1px solid ${lb.line}` }}>{t}</div>;
  return (
    <div style={{ background: lb.bg, borderRadius: 14, padding: '14px 14px 16px', color: lb.text }}>
      <div style={{ textAlign: 'center', color: lb.white, fontWeight: 700, fontSize: 16, marginBottom: 10 }}>clairebookworm</div>
      <div style={{ display: 'flex', background: '#2c3440', borderRadius: 9, padding: 3, marginBottom: 14 }}>
        {['Profile', 'Diary', 'Watchlist'].map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} style={{ flex: 1, border: 0, borderRadius: 7, padding: '5px 0', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', background: t === tab ? '#456' : 'transparent', color: t === tab ? '#fff' : lb.text }}>{t}</button>
        ))}
      </div>
      {tab === 'Profile' ? (
        <>
          {label('FAVORITES')}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 7 }}>{FILMS.top.map((f) => <Poster key={f.title} f={f} />)}</div>
          <div style={{ height: 14 }} />
          {label('ALSO LOVE')}
          {FILMS.mentions.map((m) => (
            <div key={m.title} style={{ display: 'flex', alignItems: 'baseline', gap: 8, padding: '6px 0', borderBottom: `1px solid ${lb.line}` }}>
              <span style={{ flex: 1, color: '#def', fontSize: 14 }}>{m.title} <span style={{ color: '#678', fontSize: 12 }}>{m.year}</span></span>
              <span style={{ color: lb.green, fontSize: 12, letterSpacing: '.04em' }}>{starStr(m.stars)}</span>
            </div>
          ))}
          <div style={{ height: 12 }} />
          {label('RATINGS')}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
            <span style={{ color: lb.green, fontSize: 11 }}>★</span>
            <span style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 2, height: 44 }}>
              {FILMS.histogram.map((v, i) => <span key={i} style={{ flex: 1, height: `${Math.max(4, (v / max) * 100)}%`, background: '#456', borderRadius: '1px 1px 0 0' }} />)}
            </span>
            <span style={{ color: lb.green, fontSize: 10, letterSpacing: '-.05em' }}>★★★★★</span>
          </div>
        </>
      ) : tab === 'Watchlist' ? (
        <>
          {label(`WANT TO SEE · ${WATCHLIST.length} FILMS`)}
          {WATCHLIST.map(([t, y]) => (
            <div key={t + y} style={{ padding: '6px 0', borderBottom: `1px solid ${lb.line}`, color: '#def', fontSize: 14 }}>{t} <span style={{ color: '#678', fontSize: 12 }}>{y}</span></div>
          ))}
          <a href="https://letterboxd.com/clairebookworm/watchlist/" target="_blank" rel="noreferrer" style={{ display: 'block', marginTop: 12, fontSize: 12.5, color: lb.green, textDecoration: 'none' }}>open on letterboxd ↗</a>
        </>
      ) : (
        <>
          {label('RECENT ACTIVITY')}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 7 }}>
            {FILMS.recent.map((f) => (
              <div key={f.title}><Poster f={f} small /><div style={{ fontSize: 11, color: '#678', marginTop: 4, letterSpacing: '.05em' }}>{starStr(f.stars)}</div></div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- beli-style list: MY LISTS, Been tab, filter chips, score circles ---------- */
function BeliMini() {
  const [city, setCity] = useState('all');
  const cities = ['all', 'sf', 'boston', 'nyc'];
  const list = RESTAURANTS.map((r, i) => ({ ...r, rank: i + 1 })).filter((r) => city === 'all' || r.city === city);
  const chip = { flex: 'none', border: '1.5px solid #333', borderRadius: 999, padding: '4px 12px', fontSize: 12.5, background: '#fff', color: '#222', whiteSpace: 'nowrap', cursor: 'pointer' };
  return (
    <div style={{ background: '#fff', borderRadius: 14, padding: '12px 14px 14px', color: '#111', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.06)' }}>
      <a href={BELI.invite} target="_blank" rel="noreferrer" style={{ display: 'block', textAlign: 'center', fontSize: 12, color: '#1f6f78', textDecoration: 'none', marginBottom: 8 }}>do you have beli? if not, use my invite link &lt;3 ↗</a>
      <div style={{ textAlign: 'center', fontWeight: 700, fontSize: 12.5, letterSpacing: '.12em' }}>MY LISTS</div>
      <div style={{ fontWeight: 800, fontSize: 22, margin: '8px 0 6px', display: 'flex', alignItems: 'center', gap: 6 }}>All <Ico name="down" size={18} weight={2.8} /></div>
      <div style={{ display: 'flex', gap: 16, fontWeight: 700, fontSize: 13.5, borderBottom: '1px solid #e6e6e6', marginBottom: 10 }}>
        {['Been', 'Want to Try', 'Recs', 'Guides'].map((t, i) => <span key={t} style={{ padding: '4px 0 7px', color: i ? '#b5b5b5' : '#111', borderBottom: i ? 'none' : '3px solid #111', marginBottom: -1 }}>{t}</span>)}
      </div>
      <div style={{ display: 'flex', gap: 7, overflowX: 'auto', paddingBottom: 4 }}>
        <span style={{ ...chip, cursor: 'default', display: 'flex', alignItems: 'center' }}><Ico name="menu" size={15} /></span>
        <button type="button" className="cos-fade" style={chip} onClick={() => setCity(cities[(cities.indexOf(city) + 1) % cities.length])}>{city === 'all' ? 'City' : city} <Ico name="down" size={12} weight={2.6} style={{ display: 'inline-block', verticalAlign: '-1px' }} /></button>
        {['Reserve', 'Order', 'Open now'].map((t) => <span key={t} aria-disabled="true" style={{ ...chip, cursor: 'default', color: '#b5b5b5', borderColor: '#e2e2e2' }}>{t}</span>)}
      </div>
      <div style={{ color: '#1f6f78', fontWeight: 600, fontSize: 13, margin: '8px 0 2px' }}>↓↑ Score</div>
      {list.map((r) => (
        <div key={r.name} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid #eee' }}>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: 'block', fontWeight: 800, fontSize: 15.5, lineHeight: 1.2 }}>{r.rank}. {r.name}</span>
            <span style={{ display: 'block', fontSize: 12.5, marginTop: 3 }}>{r.price} • {r.kind}</span>
            <span style={{ display: 'block', fontSize: 12.5, color: '#333' }}>🍴 • {r.area}</span>
          </span>
          <span style={{ flex: 'none', width: 42, height: 42, borderRadius: 999, border: '1.5px solid #ddd', color: '#2e8b57', fontWeight: 700, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{r.score}</span>
        </div>
      ))}
      <div style={{ fontSize: 12.5, color: '#666', marginTop: 12, textAlign: 'center' }}>to find the rest of my ratings, add me on beli at <b style={{ color: '#111' }}>{BELI.user}</b></div>
    </div>
  );
}

/* ---------- flighty-style: dark globe up top, white sheet, tab bar ---------- */
const miles = ([lo1, la1], [lo2, la2]) => {
  const r = Math.PI / 180;
  const a = Math.sin(((la2 - la1) * r) / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(((lo2 - lo1) * r) / 2) ** 2;
  return 3959 * 2 * Math.asin(Math.sqrt(a));
};
function FlightsMini() {
  const [tab, setTab] = useState('flights');
  const W = 300; const H = 150;
  const legs = TRIPS.flatMap((t) => t.path.slice(1).map((to, i) => [t.path[i], to]));
  const used = [...new Set(TRIPS.flatMap((t) => t.path))];
  // pacific-centered strip, so SFO→TPE crosses the pacific
  const lon = (x) => (x > 60 ? x - 360 : x);
  const L0 = -245; const L1 = 16; const A0 = 12; const A1 = 72;
  const px = ([lo, la]) => [((lon(lo) - L0) / (L1 - L0)) * W, H - ((la - A0) / (A1 - A0)) * H];
  const stars = [];
  for (let i = 0; i < 40; i++) stars.push(<circle key={i} cx={(i * 73) % W} cy={(i * 37) % 40} r={i % 3 ? 0.5 : 0.9} fill="#fff" opacity={0.5} />);
  const grid = [];
  for (let la = 20; la <= 70; la += 10) { const y = px([0, la])[1]; grid.push(<path key={`la${la}`} d={`M0,${y} L${W},${y}`} stroke="rgba(120,170,255,.12)" />); }
  for (let lo = -240; lo <= 0; lo += 20) { const x = ((lo - L0) / (L1 - L0)) * W; grid.push(<path key={`lo${lo}`} d={`M${x},30 L${x},${H}`} stroke="rgba(120,170,255,.12)" />); }
  const mon = (w) => w.split(' ')[0].toUpperCase();
  const yr = (w) => w.split(' ')[1];
  const title = (t) => (t.path[t.path.length - 1] === t.path[0] ? `${CITY[t.path[0]]} to ${CITY[t.path[1]]} & back` : `${CITY[t.path[0]]} to ${CITY[t.path[t.path.length - 1]]}`);
  return (
    <div style={{ borderRadius: 18, overflow: 'clip', background: '#fff', fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Helvetica Neue', system-ui, sans-serif" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', display: 'block' }} aria-label="map of trips">
        <defs>
          <radialGradient id="globe" cx="50%" cy="110%" r="95%"><stop offset="0" stopColor="#1d4a7a" /><stop offset=".7" stopColor="#0d2240" /><stop offset="1" stopColor="#050a14" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#03050a" />
        {stars}
        <ellipse cx={W / 2} cy={H + 260} rx={W * 1.25} ry={300} fill="url(#globe)" />
        {grid}
        {legs.map(([a, b], i) => {
          const [x1, y1] = px(AIRPORTS[a]); const [x2, y2] = px(AIRPORTS[b]);
          const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.2;
          return <path key={i} d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} fill="none" stroke="#7fb2ff" strokeWidth="1.4" />;
        })}
        {used.map((a) => { const [x, y] = px(AIRPORTS[a]); return <circle key={a} cx={x} cy={y} r="2.3" fill="#4f8dff" stroke="#fff" strokeWidth="0.9" />; })}
      </svg>
      <div style={{ background: '#fff', borderRadius: '20px 20px 0 0', marginTop: -16, position: 'relative', padding: '16px 16px 12px', color: '#000' }}>
        <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: '-.02em', marginBottom: 8 }}>{tab === 'flights' ? 'My Flights' : 'Passport'}</div>
        {tab === 'flights' ? TRIPS.map((t) => (
          <div key={t.what + t.when} style={{ display: 'flex', gap: 14, padding: '10px 0', borderBottom: '1px solid #eee' }}>
            <span style={{ width: 44, flex: 'none', textAlign: 'center' }}>
              <span style={{ display: 'block', fontWeight: 600, fontSize: 19, lineHeight: 1 }}>{mon(t.when)}</span>
              <span style={{ display: 'block', fontSize: 10.5, color: '#888', letterSpacing: '.06em', marginTop: 3 }}>{yr(t.when)}</span>
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontWeight: 600, fontSize: 15 }}>{title(t)}</span>
              <span style={{ display: 'block', fontSize: 12.5, color: '#888', marginTop: 2 }}>{t.path.join('  →  ')}</span>
            </span>
          </div>
        )) : (
          <>
            <div style={{ borderRadius: 16, padding: '14px 16px', color: '#fff', background: 'linear-gradient(160deg,#1a0f4a,#1e3a8a)' }}>
              <div style={{ fontSize: 14, letterSpacing: '.06em', fontWeight: 600 }}>ALL-TIME PASSPORT</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '12px 10px', marginTop: 12 }}>
                <span><span style={{ display: 'block', fontSize: 11, color: '#9fb4ff', letterSpacing: '.06em' }}>FLIGHTS</span><b style={{ fontSize: 28 }}>{PASSPORT.flights}</b><span style={{ display: 'block', fontSize: 11.5, color: '#9fb4ff' }}>{PASSPORT.longHaul} long haul</span></span>
                <span><span style={{ display: 'block', fontSize: 11, color: '#9fb4ff', letterSpacing: '.06em' }}>DISTANCE</span><b style={{ fontSize: 28 }}>{PASSPORT.miles} mi</b><span style={{ display: 'block', fontSize: 11.5, color: '#9fb4ff' }}>{PASSPORT.around}× around the world</span></span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 12 }}>
                {[['FLIGHT TIME', PASSPORT.time], ['AIRPORTS', PASSPORT.airports], ['AIRLINES', PASSPORT.airlines]].map(([k, v]) => <span key={k}><span style={{ display: 'block', fontSize: 10.5, color: '#9fb4ff', letterSpacing: '.06em' }}>{k}</span><b style={{ fontSize: 20 }}>{v}</b></span>)}
              </div>
            </div>
            <div style={{ borderRadius: 16, padding: '14px 16px', color: '#fff', background: 'linear-gradient(160deg,#9b1c1c,#4a0d12)', marginTop: 10 }}>
              <b style={{ fontSize: 40, lineHeight: 1 }}>{PASSPORT.delayHours}</b>
              <div style={{ fontWeight: 600, fontSize: 15 }}>hours lost from delays</div>
              <div style={{ fontSize: 12.5, color: '#f5a3a3' }}>delayed flights averaged {PASSPORT.delayAvg} late</div>
            </div>
          </>
        )}
        {/* ios 26 "liquid glass" tab bar: a floating pill; the selected tab sits in a soft capsule */}
        <div style={{ position: 'sticky', bottom: 10, display: 'flex', justifyContent: 'center', marginTop: 16, pointerEvents: 'none' }}>
          <div style={{ pointerEvents: 'auto', display: 'flex', gap: 2, padding: 4, borderRadius: 999, background: 'rgba(250,250,252,.72)', WebkitBackdropFilter: 'blur(20px) saturate(180%)', backdropFilter: 'blur(20px) saturate(180%)', boxShadow: '0 8px 24px rgba(0,0,0,.12), inset 0 0 0 .5px rgba(0,0,0,.08), inset 0 1px 0 rgba(255,255,255,.8)' }}>
            {[['flights', 'plane', 'My Flights'], ['passport', 'passport', 'Passport']].map(([id, ic, l]) => (
              <button key={id} type="button" onClick={() => setTab(id)} aria-pressed={tab === id} style={{ border: 0, borderRadius: 999, padding: '6px 22px 5px', minWidth: 96, cursor: 'pointer', background: tab === id ? 'rgba(0,0,0,.06)' : 'transparent', color: tab === id ? '#0a84ff' : '#1c1c1e', font: 'inherit', fontSize: 10.5, fontWeight: 600, letterSpacing: '.01em', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <Ico name={ic} size={22} weight={1.9} />{l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- polytopia-style: fog of polygons, isometric island, move your unit ---------- */
const POLY_MAP = [
  'sspss',
  'smsss',
  'sscsp',
  'psssm',
  'sspss',
];
function fogTris() {
  // deterministic pale-blue triangles for the cloud "fog" around the island
  const out = []; let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let y = 0; y < 330; y += 30) {
    for (let x = -30; x < 330; x += 30) {
      const jx = rnd() * 14; const jy = rnd() * 14;
      const shade = ['#ffffff', '#e8edff', '#d3dcff', '#bccaff', '#a9b9ff'][Math.floor(rnd() * 5)];
      const shade2 = ['#ffffff', '#e8edff', '#d3dcff', '#bccaff'][Math.floor(rnd() * 4)];
      out.push(<polygon key={`${x}-${y}a`} points={`${x + jx},${y} ${x + 30},${y + jy} ${x},${y + 30}`} fill={shade} />);
      out.push(<polygon key={`${x}-${y}b`} points={`${x + 30},${y + jy} ${x + 30},${y + 30} ${x},${y + 30}`} fill={shade2} />);
    }
  }
  return out;
}
function PolyMini() {
  const [pos, setPos] = useState([2, 3]);
  const [turn, setTurn] = useState(0);
  const tw = 52; const th = 26; const ox = 150; const oy = 110;
  const at = (x, y) => [ox + (x - y) * (tw / 2), oy + (x + y) * (th / 2)];
  const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [pos[0] + dx, pos[1] + dy]).filter(([x, y]) => x >= 0 && y >= 0 && x < 5 && y < 5 && POLY_MAP[y][x] !== 'm' && POLY_MAP[y][x] !== 'c');
  const move = (x, y) => { setPos([x, y]); setTurn((t) => t + 1); };
  const tiles = [];
  POLY_MAP.forEach((row, y) => row.split('').forEach((t, x) => {
    const [cx, cy] = at(x, y);
    tiles.push(<polygon key={`t${x}${y}`} points={`${cx},${cy - th / 2} ${cx + tw / 2},${cy} ${cx},${cy + th / 2} ${cx - tw / 2},${cy}`} fill={(x + y) % 2 ? '#f2c46a' : '#e9b85c'} stroke="#d9a24a" strokeWidth=".6" />);
  }));
  const things = [];
  POLY_MAP.forEach((row, y) => row.split('').forEach((t, x) => {
    const [cx, cy] = at(x, y);
    if (t === 'p') things.push(<g key={`p${x}${y}`}><rect x={cx - 1.2} y={cy - 18} width="2.4" height="14" fill="#8a5a2b" /><path d={`M${cx},${cy - 19} q-9,-2 -12,4 M${cx},${cy - 19} q9,-2 12,4 M${cx},${cy - 19} q-4,-7 -9,-7 M${cx},${cy - 19} q4,-7 9,-7`} stroke="#3fae6a" strokeWidth="3" fill="none" strokeLinecap="round" /></g>);
    if (t === 'm') things.push(<g key={`m${x}${y}`}><polygon points={`${cx - 18},${cy + 2} ${cx},${cy - 26} ${cx + 18},${cy + 2}`} fill="#8b8f9c" /><polygon points={`${cx},${cy - 26} ${cx + 18},${cy + 2} ${cx + 4},${cy + 2}`} fill="#6b6f7c" /><polygon points={`${cx - 6},${cy - 16} ${cx},${cy - 26} ${cx + 6},${cy - 16}`} fill="#dfe9ff" /></g>);
    if (t === 'c') things.push(<g key={`c${x}${y}`}><rect x={cx - 11} y={cy - 16} width="22" height="14" fill="#fff4dc" stroke="#b88a3c" /><polygon points={`${cx - 13},${cy - 16} ${cx},${cy - 26} ${cx + 13},${cy - 16}`} fill="#ff8a3d" /><rect x={cx - 22} y={cy + 6} width="44" height="11" rx="2" fill="#2f5bff" /><text x={cx} y={cy + 14.5} fontSize="7.5" fill="#fff" textAnchor="middle" fontStyle="italic" fontWeight="700">Bookwormia ★2</text></g>);
  }));
  const rings = near.map(([x, y]) => { const [cx, cy] = at(x, y); return <ellipse key={`r${x}${y}`} cx={cx} cy={cy} rx="15" ry="7.5" fill="rgba(79,179,255,.35)" stroke="#4fb3ff" strokeWidth="2" style={{ cursor: 'pointer' }} onClick={() => move(x, y)} />; });
  const [ux, uy] = at(pos[0], pos[1]);
  return (
    <div style={{ borderRadius: 16, overflow: 'hidden', background: '#000', color: '#fff' }}>
      <svg viewBox="0 0 300 250" style={{ width: '100%', display: 'block' }} aria-label="a small desert island; tap a blue mark to move">
        <rect width="300" height="250" fill="#fff" />
        {fogTris()}
        <rect width="300" height="40" fill="url(#hud)" />
        <defs><linearGradient id="hud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity=".75" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient></defs>
        <g fontStyle="italic" textAnchor="middle" fill="#fff">
          <text x="100" y="13" fontSize="8">Score</text><text x="100" y="27" fontSize="13">{515 + turn * 5}</text>
          <text x="150" y="13" fontSize="8">Stars (+2)</text><text x="150" y="27" fontSize="13"><tspan fill="#ffd23f">★</tspan>{5 + turn * 2}</text>
          <text x="200" y="13" fontSize="8">Turn</text><text x="200" y="27" fontSize="13">{turn}</text>
        </g>
        {tiles}{things}{rings}
        <g style={{ transition: 'transform .3s' }}><circle cx={ux} cy={uy - 10} r="5" fill="#ffd23f" stroke="#2a1630" /><rect x={ux - 4.5} y={uy - 6} width="9" height="8" fill="#ff8a3d" stroke="#2a1630" /><path d={`M${ux + 5},${uy - 14} l6,-6`} stroke="#8a5a2b" strokeWidth="2" /></g>
      </svg>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: '#05050a' }}>
        <span style={{ fontSize: 22 }}>🐪</span>
        <span style={{ flex: 1 }}>
          <span style={{ display: 'block', fontStyle: 'italic', fontSize: 15 }}><span style={{ background: '#d9a24a', borderRadius: 999, padding: '1px 8px', fontSize: 12, marginRight: 6 }}>Ōumaji</span>Rider</span>
          <span style={{ display: 'block', fontSize: 12.5, opacity: 0.8 }}>Select a blue mark to move.</span>
        </span>
      </div>
    </div>
  );
}

/* ---------- vault: an unlock screen with no real password box ---------- */
function VaultMini() {
  const [stage, setStage] = useState(0); // 0 idle, 1 "typing", 2 refused
  const [tries, setTries] = useState(0);
  const lines = ['haha you thought it’d be that easy', 'still no', 'the answer is no, but i admire the persistence', 'ok fine: the secret is that there is no secret'];
  const go = () => {
    if (stage === 1) return;
    setStage(1);
    setTimeout(() => { setStage(2); setTries((t) => t + 1); }, 900);
  };
  return (
    <div style={{ borderRadius: 16, overflow: 'hidden', background: '#f6f6f6', color: '#111', textAlign: 'center' }}>
      <div style={{ background: '#efefef', height: 86, borderBottom: '1px solid #ddd', position: 'relative' }}>
        <span style={{ position: 'absolute', left: '50%', bottom: -40, transform: 'translateX(-50%)', width: 80, height: 80, borderRadius: '50%', background: 'radial-gradient(circle at 50% 50%, #f3f4fa 0 46%, #3b6cf0 47% 66%, #dfe3f2 67%)', boxShadow: '0 3px 10px rgba(0,0,0,.18), inset 0 0 0 2px #c6cbe0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">{Array.from({ length: 12 }).map((_, i) => <line key={i} x1="17" y1="3" x2="17" y2="7" stroke="#8a90a8" strokeWidth="1.6" transform={`rotate(${i * 30} 17 17)`} />)}<polygon points="17,9 20,18 14,18" fill="#1a1a2e" /></svg>
        </span>
      </div>
      <div style={{ padding: '52px 18px 18px' }}>
        <div style={{ display: 'inline-block', background: '#e8e6fa', borderRadius: 14, padding: 6, animation: stage === 2 ? 'cosShake .4s' : 'none' }}><img src="/clairebookworm.jpg" alt="" width={56} height={56} style={{ borderRadius: 10, display: 'block' }} /></div>
        <button type="button" onClick={go} aria-label="try to unlock claire's vault (there is no real password box)" style={{ display: 'flex', alignItems: 'center', width: '100%', marginTop: 14, border: '1.5px solid #d6d6d6', borderRadius: 12, background: '#fff', padding: '12px 14px', fontSize: 16, cursor: 'pointer', textAlign: 'left', color: '#c3c3c3', animation: stage === 2 ? 'cosShake .4s' : 'none' }}>
          <span style={{ flex: 1, color: stage === 1 ? '#111' : '#c3c3c3', letterSpacing: stage === 1 ? '.2em' : 0 }}>{stage === 1 ? '••••••••' : 'Enter your password'}</span>
          <span style={{ fontSize: 15, color: '#aaa', display: 'inline-block', animation: stage === 1 ? 'cosSpin 1s linear infinite' : 'none' }}>✳︎</span>
        </button>
        <div style={{ minHeight: 22, marginTop: 12, fontSize: 13.5, color: '#c2187a' }}>{tries ? lines[Math.min(tries - 1, lines.length - 1)] : 'tap the box to unlock'}</div>
      </div>
    </div>
  );
}


export { CalendarMini, ClaudeMini, SpotifyMini, LyftMini, MessagesMini, FilmsMini, BeliMini, FlightsMini, PolyMini, VaultMini };
