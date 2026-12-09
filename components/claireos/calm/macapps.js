import { useEffect, useState } from 'react';
import { Ico } from './glyphs';
import { PixelIcon } from './pixelIcons';
import { Avatar, READING, LINKS } from './apps';
import { PEOPLE } from '../../../lib/moreApps';
import { PROJECTS } from '../../../lib/projects';

// Desktop-only apps that make Claire OS act like a mac: About This Mac,
// Finder windows (Trash, Downloads), Safari, and the mac layout of Messages.
// Everything listed in them is real: things removed in the redesign, files
// that are actually on the site, links she actually keeps.

const mac = { bg: '#ffffff', side: '#f3f2f7', line: '#e4e2ea', ink: '#1d1430', sub: '#7a7590', blue: '#2f6bff', sans: "-apple-system, 'SF Pro Text', 'Space Grotesk', system-ui, sans-serif" };
const domain = (u) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

/* ---------- about this mac ---------- */
export function AboutOS({ dark = true, onMore }) {
  // laid out like macOS "About This Mac": laptop, model name, spec rows, More Info…
  const ink = dark ? '#ececec' : '#1d1d1f';
  const sub = dark ? '#9a9a9f' : '#6e6e73';
  const rows = [
    ['Chip', 'Claire V21 Pro'],
    ['Memory', '86 billion neurons'],
    ['Startup disk', 'MIT (on leave)'],
    ['Serial number', 'clairebookworm'],
    ['Claire OS', 'Neurons 2.0'],
  ];
  return (
    <div style={{ padding: '22px 24px 20px', fontFamily: mac.sans, color: ink, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100%', boxSizing: 'border-box' }}>
      <Laptop dark={dark} />
      <div style={{ fontSize: 25, fontWeight: 700, letterSpacing: -0.3, marginTop: 16 }}>Claire OS</div>
      <div style={{ fontSize: 11.5, color: sub, marginTop: 2 }}>San Francisco, V21, 2026</div>
      <div style={{ marginTop: 20, fontSize: 11.5, lineHeight: 1.75, width: '100%' }}>
        {rows.map(([k, v]) => (
          <div key={k} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 8 }}>
            <span style={{ textAlign: 'right', fontWeight: 600 }}>{k}</span>
            <span style={{ textAlign: 'left', color: sub }}>{v}</span>
          </div>
        ))}
      </div>
      <button type="button" onClick={onMore} style={{ marginTop: 20, font: `500 12px ${mac.sans}`, color: ink, background: dark ? '#5a5a5f' : '#ffffff', border: dark ? 0 : '0.5px solid rgba(0,0,0,0.18)', boxShadow: dark ? 'inset 0 0.5px 0 rgba(255,255,255,0.18)' : '0 0.5px 1px rgba(0,0,0,0.12)', borderRadius: 6, padding: '3px 14px', cursor: 'pointer' }}>More Info…</button>
      <div style={{ flex: 1, minHeight: 16 }} />
      <div style={{ fontSize: 10.5, color: sub, lineHeight: 1.5 }}>™ and © 2026 claire wang.<br />All Rights Reserved.</div>
    </div>
  );
}

// a little macbook in css: the screen shows the real wallpaper
function Laptop({ dark }) {
  return (
    <div style={{ width: 196 }} aria-hidden="true">
      <div style={{ margin: '0 auto', width: 172, padding: '5px 5px 6px', borderRadius: '9px 9px 2px 2px', background: '#0d0d0f', boxShadow: `0 0 0 1px ${dark ? '#55555a' : '#b9b9be'}` }}>
        <div style={{ height: 104, borderRadius: 3, background: `#0b1530 url(/wall/neurons-desk${dark ? '' : '-light'}.png) center / cover`, imageRendering: 'pixelated', position: 'relative' }}>
          <span style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 5, background: 'rgba(11,21,48,0.6)' }} />
        </div>
      </div>
      <div style={{ height: 7, borderRadius: '0 0 9px 9px', background: dark ? 'linear-gradient(180deg,#9a9aa0,#6c6c72)' : 'linear-gradient(180deg,#e2e2e6,#b4b4ba)', position: 'relative' }}>
        <span style={{ position: 'absolute', left: '50%', top: 0, width: 30, height: 3, transform: 'translateX(-50%)', borderRadius: '0 0 4px 4px', background: dark ? '#55555a' : '#a4a4aa' }} />
      </div>
    </div>
  );
}

/* ---------- finder (trash + downloads) ---------- */
const OLD_WALL = 'linear-gradient(180deg, #160829 0%, #2b1150 46%, #6e2a7c 66%, #e8678f 84%, #ffb36b 100%)';
const OLD_TILES = ['#ffc94d', '#6cc3ff', '#ff9466', '#ff74c4', '#86dc72', '#a587ff', '#4fdcc4', '#dba574'];

const TRASH = [
  { name: 'sunset wallpaper.png', kind: 'PNG image', note: '',
    preview: <div style={{ width: '100%', aspectRatio: '16 / 10', borderRadius: 8, background: OLD_WALL, position: 'relative', overflow: 'hidden' }}><span style={{ position: 'absolute', left: '50%', bottom: '18%', width: '42%', aspectRatio: '1', transform: 'translateX(-50%)', borderRadius: '50%', background: 'linear-gradient(180deg,#ffe08a,#ff8fa8 70%)', opacity: 0.55, WebkitMaskImage: 'linear-gradient(180deg,#000 0 52%,transparent 52%), repeating-linear-gradient(180deg,#000 0 8px,transparent 8px 12px)' }} /></div> },
  { name: 'pink wordmark.png', kind: 'PNG image', note: '',
    preview: <div style={{ width: '100%', borderRadius: 8, background: '#2b1150', padding: '18px 0', textAlign: 'center', fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 40, color: '#ff6ec7', textShadow: '4px 4px 0 #2f5bff', lineHeight: 0.95 }}>CLAIRE<br />OS</div> },
  { name: 'rainbow app tiles', kind: 'folder', note: '',
    preview: <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>{OLD_TILES.map((c) => <span key={c} style={{ aspectRatio: '1', borderRadius: '24%', background: c }} />)}</div> },
  { name: 'Arc.app', kind: 'application', note: ':( rip to arc browser 2023-2026', icon: 'safari' },
  { name: 'IntanRHX.app', kind: 'application', note: 'lmk when people finally make a cheaper and more compact version of the intan', icon: 'terminal' },
];

const DOWNLOADS = [
  { name: 'claire_resume.pdf', kind: 'PDF document', note: '', href: '/resume',
    preview: <object data="/claire_resume.pdf#toolbar=0&navpanes=0&view=FitH" type="application/pdf" aria-label="resume preview" style={{ width: '100%', height: 260, borderRadius: 8, border: '1px solid #e4e2ea', display: 'block', background: '#fff' }}><a href="/resume" target="_blank" rel="noreferrer">open the resume</a></object> },
  { name: 'sinerider.png', kind: 'PNG image', note: 'a game of love and graphing <3. it reached #2 on hacker news and was shared by 3b1b! also used by real teachers :)', href: 'https://sinerider.com', preview: <img src="/projects/sinerider.webp" alt="" style={{ width: '100%', borderRadius: 8, display: 'block' }} /> },
  { name: 'Engineering X.webloc', kind: 'web link', note: 'essays with ed boyden & nina khera on the engineering of serendipity, understanding, and existence', href: 'https://engineeringx.substack.com/', icon: 'writing' },
  ...[['blonk-cover', 'blonk, my htmaa final project'], ['htmaa-chair', 'cnc’d chair that’s also a bookshelf'], ['htmaa-bracelet', '3d-scanned + printed bracelet'], ['htmaa-pcb', 'a milled pcb'], ['htmaa-edm', 'edm’d puzzle, wildcard week'], ['angelhacks', 'angelhacks']]
    .map(([f, note]) => ({ name: `${f}.webp`, kind: 'WebP image', note, preview: <img src={`/projects/${f}.webp`} alt="" style={{ width: '100%', borderRadius: 8, display: 'block' }} /> })),
  { name: 'PRISM preprint.pdf', kind: 'PDF document', note: 'e11 barcodes paper!', href: (PROJECTS.find((p) => p.title === 'E11 Bio') || { links: [{}] }).links[0].href, icon: 'notes' },
  { name: 'neurons wallpaper.png', kind: 'PNG image', note: '', preview: <img src="/wall/neurons-desk.png" alt="" style={{ width: '100%', borderRadius: 8, display: 'block', imageRendering: 'pixelated' }} /> },
  { name: 'clairebookworm.jpg', kind: 'JPEG image', note: '', preview: <img src="/clairebookworm.jpg" alt="" style={{ width: '60%', borderRadius: 12, display: 'block', margin: '0 auto' }} /> },
];

// the desktop's icons, as a finder list (opens the app)
const DESKTOP_ITEMS = [
  ['downloads', 'downloads', 'folder'], ['radio', 'radio', 'application'], ['films', 'letterboxd', 'application'], ['beli', 'beli', 'application'],
  ['flights', 'flighty', 'application'], ['polytopia', 'polytopia', 'application'], ['rides', 'lyft', 'application'], ['vault', '1pass', 'application'],
  ['terminal', 'terminal', 'application'], ['photos', 'photos', 'folder'],
];

function Finder({ start, onApp }) {
  const [loc, setLoc] = useState(start);
  const [sel, setSel] = useState(0);
  const [tried, setTried] = useState(0);
  const go = (l) => { setLoc(l); setSel(0); };
  const items = loc === 'Trash' ? TRASH : loc === 'Downloads' ? DOWNLOADS
    : DESKTOP_ITEMS.map(([id, name, kind]) => ({ name, kind, icon: id, note: kind === 'folder' ? 'a folder on the desktop.' : 'an app on the desktop.', open: () => (id === 'downloads' ? go('Downloads') : onApp(id)) }));
  const it = items[Math.min(sel, items.length - 1)];
  const glyph = (x) => (x.icon ? <PixelIcon id={x.icon} size={20} /> : x.kind === 'folder' ? <PixelIcon id="downloads" size={20} /> : <PixelIcon id="photos" size={20} />);
  const openIt = (x) => (x.open ? x.open() : x.href ? window.open(x.href, '_blank', 'noopener') : null);
  const lines = ['are you sure? these are memories.', 'no. i’m sentimental.', 'the trash is load-bearing.'];
  return (
    <div style={{ display: 'flex', height: '100%', fontFamily: mac.sans, color: mac.ink, fontSize: 13, background: mac.bg }}>
      <div style={{ width: 150, flex: 'none', background: mac.side, borderRight: `1px solid ${mac.line}`, padding: '12px 8px' }}>
        <div style={{ fontSize: 11, color: mac.sub, padding: '0 8px 6px', fontWeight: 600 }}>Favorites</div>
        {['Desktop', 'Downloads', 'Trash'].map((f) => (
          <button key={f} type="button" onClick={() => go(f)} style={{ width: '100%', border: 0, font: 'inherit', color: mac.ink, cursor: 'pointer', textAlign: 'left', padding: '5px 8px', borderRadius: 6, background: f === loc ? '#dfe3f3' : 'none', display: 'flex', alignItems: 'center', gap: 7 }}>
            <PixelIcon id={f === 'Trash' ? 'trash' : f === 'Downloads' ? 'downloads' : 'photos'} size={15} />{f}
          </button>
        ))}
      </div>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 11.5, color: mac.sub, padding: '8px 14px', borderBottom: `1px solid ${mac.line}` }}><span style={{ flex: 1 }}>Name</span><span style={{ width: 120 }}>Kind</span></div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {items.map((x, i) => (
            <button key={x.name} type="button" onClick={() => setSel(i)} onDoubleClick={() => openIt(x)}
              style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', border: 0, font: 'inherit', textAlign: 'left', padding: '5px 14px', cursor: 'default', background: i === sel ? mac.blue : i % 2 ? '#f7f7fa' : '#fff', color: i === sel ? '#fff' : mac.ink }}>
              {glyph(x)}<span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{x.name}</span><span style={{ width: 120, opacity: 0.7 }}>{x.kind}</span>
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px', borderTop: `1px solid ${mac.line}`, fontSize: 12, color: mac.sub }}>
          <span>{items.length} items{loc === 'Trash' ? '' : ' · double-click to open'}</span>
          {loc === 'Trash' ? (
            <>
              <span style={{ marginLeft: 'auto', color: '#c2187a' }}>{tried ? lines[Math.min(tried - 1, lines.length - 1)] : ''}</span>
              <button type="button" onClick={() => setTried((t) => t + 1)} style={{ border: `1px solid ${mac.line}`, background: '#fff', borderRadius: 6, padding: '3px 10px', font: 'inherit', cursor: 'pointer' }}>Empty</button>
            </>
          ) : null}
        </div>
      </div>
      <div style={{ width: 230, flex: 'none', borderLeft: `1px solid ${mac.line}`, padding: 14, overflowY: 'auto', background: '#fbfbfd' }}>
        {it.preview || <div style={{ display: 'flex', justifyContent: 'center', padding: '14px 0' }}>{it.icon ? <PixelIcon id={it.icon} size={72} /> : null}</div>}
        <div style={{ fontWeight: 600, marginTop: 12, wordBreak: 'break-word' }}>{it.name}</div>
        <div style={{ color: mac.sub, fontSize: 12, marginTop: 2 }}>{it.kind}</div>
        <div style={{ marginTop: 10, lineHeight: 1.45 }}>{it.note}</div>
        {it.open ? <button type="button" onClick={it.open} style={{ marginTop: 10, border: 0, background: 'none', padding: 0, font: 'inherit', color: mac.blue, cursor: 'pointer' }}>open</button> : null}
        {it.href ? <a href={it.href} target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: 10, color: mac.blue }}>open ↗</a> : null}
      </div>
    </div>
  );
}

export const TrashWindow = ({ onApp }) => <Finder start="Trash" onApp={onApp} />;
export const DownloadsWindow = ({ onApp }) => <Finder start="Downloads" onApp={onApp} />;

/* ---------- safari ---------- */
const ago = (iso) => {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (!isFinite(s)) return '';
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))} min ago`;
  if (s < 7200) return '1 hour ago';
  if (s < 86400) return `${Math.round(s / 3600)} hours ago`;
  if (s < 86400 * 2) return '1 day ago';
  if (s < 86400 * 14) return `${Math.round(s / 86400)} days ago`;
  return `${Math.round(s / (86400 * 7))} weeks ago`;
};
// curius.app's own look: warm paper, lora titles, quiet grey meta, highlights as quotes
const cu = { bg: '#fbf9f4', ink: '#2c2a26', sub: '#8a857a', line: '#ebe6db', accent: '#6a8f5a', serif: "Lora, 'Newsreader', Georgia, serif" };
function CuriusPage() {
  const [links, setLinks] = useState(null);
  useEffect(() => {
    fetch('/api/curius').then((r) => r.json()).then((d) => setLinks(d.links || [])).catch(() => setLinks([]));
  }, []);
  return (
    <div style={{ background: cu.bg, minHeight: '100%', color: cu.ink }}>
      <div style={{ maxWidth: 640, margin: '0 auto', padding: '26px 28px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span style={{ fontFamily: cu.serif, fontSize: 26 }}>Claire Wang</span>
          <span style={{ fontSize: 13, color: cu.sub }}>· what i’ve been reading</span>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 13, color: cu.sub, margin: '10px 0 14px', borderBottom: `1px solid ${cu.line}`, paddingBottom: 10 }}>
          <span style={{ color: cu.ink, fontWeight: 600 }}>Pages</span><span>Notes</span><span>Favorites</span><span>To Read</span>
        </div>
        {links == null ? <div style={{ color: cu.sub, fontSize: 14, padding: '20px 0' }}>loading curius…</div> : null}
        {links && links.length === 0 ? <div style={{ color: cu.sub, fontSize: 14, padding: '20px 0' }}>couldn’t reach curius right now. <a href="https://curius.app/claire-wang" target="_blank" rel="noreferrer" style={{ color: cu.accent }}>open it directly ↗</a></div> : null}
        {(links || []).map((l) => (
          <div key={l.url + l.at} style={{ padding: '12px 0', borderBottom: `1px solid ${cu.line}` }}>
            <a href={l.url} target="_blank" rel="noreferrer" style={{ fontFamily: cu.serif, fontSize: 16.5, lineHeight: 1.35, color: cu.ink, textDecoration: 'none' }}>{l.title}</a>
            <div style={{ fontSize: 12.5, color: cu.sub, marginTop: 3 }}>{domain(l.url).split('/')[0].replace(/^www\./, '')} · {ago(l.at)}{l.count ? ` · ${l.count} highlight${l.count > 1 ? 's' : ''}` : ''}</div>
            {l.highlights.map((h) => <div key={h} style={{ marginTop: 6, borderLeft: `3px solid #e8d9a8`, padding: '1px 0 1px 10px', fontSize: 13.5, lineHeight: 1.45, color: '#55514a' }}>{h}</div>)}
          </div>
        ))}
        <a href="https://curius.app/claire-wang" target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: 16, fontSize: 13, color: cu.accent }}>see everything on curius ↗</a>
      </div>
    </div>
  );
}

export function SafariWindow({ posts, onOpenPost }) {
  const [url, setUrl] = useState('');
  const [tab, setTab] = useState('curius');
  const friends = PEOPLE.filter((x) => x.url);
  const mine = [{ name: 'htmaa', url: 'https://htmaa.clairebookworm.com/' }, ...LINKS.map((l) => ({ name: l.label, url: l.href }))];
  const go = (e) => {
    e.preventDefault();
    const u = url.trim();
    if (!u) return;
    window.open(/^https?:\/\//.test(u) ? u : /\.\w{2,}/.test(u) && !/\s/.test(u) ? `https://${u}` : `https://duckduckgo.com/?q=${encodeURIComponent(u)}`, '_blank', 'noopener');
  };
  const tile = (x) => (
    <a key={x.url} href={x.url} target="_blank" rel="noreferrer" style={{ width: 76, textAlign: 'center', textDecoration: 'none', color: mac.ink }}>
      <span style={{ display: 'flex', width: 56, height: 56, margin: '0 auto', borderRadius: 12, alignItems: 'center', justifyContent: 'center', fontSize: x.emoji ? 26 : 22, fontWeight: 600, background: x.c ? `linear-gradient(180deg, ${x.c[0]}, ${x.c[1]})` : '#e9eaf2', color: 'rgba(0,0,0,.55)', boxShadow: '0 1px 3px rgba(0,0,0,.12)' }}>{x.emoji || x.name[0].toUpperCase()}</span>
      <span style={{ display: 'block', fontSize: 11.5, marginTop: 5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{x.name}</span>
    </a>
  );
  const tabs = [['curius', 'curius.app/claire-wang'], ['start', 'Favorites']];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', fontFamily: mac.sans, color: mac.ink, background: '#f6f6f9' }}>
      <form onSubmit={go} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px', background: '#ecebf1' }}>
        <span style={{ color: mac.sub, display: 'flex', gap: 10 }}><Ico name="left" size={16} weight={2.4} /><Ico name="right" size={16} weight={2.4} style={{ opacity: 0.45 }} /></span>
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder={tab === 'curius' ? 'curius.app/claire-wang' : 'Search or enter website name'} aria-label="address bar" style={{ flex: 1, border: 0, borderRadius: 8, padding: '6px 12px', font: 'inherit', fontSize: 13, background: '#fff', textAlign: 'center', outline: 'none' }} />
        <span style={{ color: mac.sub }}><Ico name="share" size={16} weight={2} /></span>
      </form>
      <div style={{ display: 'flex', background: '#e4e3ea', borderBottom: `1px solid ${mac.line}` }}>
        {tabs.map(([k, label]) => (
          <button key={k} type="button" onClick={() => setTab(k)} style={{ flex: 1, border: 0, borderRight: `1px solid ${mac.line}`, padding: '6px 10px', font: 'inherit', fontSize: 12, cursor: 'pointer', background: tab === k ? '#f6f6f9' : 'transparent', color: tab === k ? mac.ink : mac.sub }}>{label}</button>
        ))}
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {tab === 'curius' ? <CuriusPage /> : (
          <div style={{ padding: '22px 30px' }}>
            <div style={{ fontWeight: 700, fontSize: 18 }}>Favorites</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 6px', marginTop: 12 }}>{friends.map(tile)}</div>
            <div style={{ fontWeight: 700, fontSize: 18, marginTop: 24 }}>Mine</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 6px', marginTop: 12 }}>{mine.map(tile)}</div>
            <div style={{ fontWeight: 700, fontSize: 18, marginTop: 24 }}>Reading List</div>
            <div style={{ marginTop: 8, background: '#fff', borderRadius: 12, overflow: 'hidden', border: `1px solid ${mac.line}` }}>
              <div style={{ padding: '10px 14px', borderBottom: `1px solid ${mac.line}`, fontSize: 13.5 }}><b style={{ fontWeight: 600 }}>{READING.title}</b> <span style={{ color: mac.sub }}>· {READING.author} · reading now</span></div>
              {(posts || []).slice(0, 3).map((p) => (
                <button key={p.id} type="button" onClick={() => onOpenPost(p.id)} style={{ display: 'flex', width: '100%', textAlign: 'left', border: 0, borderBottom: `1px solid ${mac.line}`, background: 'none', font: 'inherit', fontSize: 13.5, padding: '10px 14px', cursor: 'pointer', color: mac.ink }}>
                  <span style={{ flex: 1 }}>{p.title}</span><span style={{ color: mac.sub, fontSize: 12 }}>my blog · {p.date}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- messages, mac layout ---------- */
function Avatar44({ x, size = 40 }) {
  if (x.group || x.gc) {
    const s = size * 0.62;
    const dot = { position: 'absolute', width: s, height: s, borderRadius: '50%', background: 'linear-gradient(180deg,#a5a9b4,#858a96)' };
    return <span style={{ width: size, height: size, position: 'relative', flex: 'none' }}><span style={{ ...dot, left: 0, top: 0 }} /><span style={{ ...dot, right: 0, bottom: 0, border: '2px solid #fff' }} /></span>;
  }
  return <span style={{ width: size, height: size, borderRadius: '50%', flex: 'none', background: `linear-gradient(180deg, ${x.c[0]}, ${x.c[1]})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: x.emoji ? size * 0.5 : size * 0.38, fontWeight: 600, color: 'rgba(0,0,0,.5)' }}>{x.emoji || x.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}</span>;
}
export function MacMessages() {
  const all = [...PEOPLE.filter((x) => !x.group), ...PEOPLE.filter((x) => x.group)];
  const [sel, setSelRaw] = useState(PEOPLE.find((x) => x.url) || PEOPLE[0]);
  const [roster, setRoster] = useState(false); // a group chat's member list, like the dropdown under a gc's name
  const setSel = (x) => { setSelRaw(x); setRoster(false); };
  const isGroup = sel.group || sel.gc;
  const members = (sel.members || '').split(',').map((m) => m.trim()).filter(Boolean);
  return (
    <div style={{ display: 'flex', height: '100%', fontFamily: mac.sans, color: mac.ink, background: '#fff' }}>
      <div style={{ width: 'min(420px, 52%)', flex: 'none', background: mac.side, borderRight: `1px solid ${mac.line}`, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '10px 12px 6px' }}><div style={{ background: '#e6e5ec', borderRadius: 8, padding: '5px 10px', fontSize: 13, color: mac.sub }}>⌕ Search</div></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, padding: '6px 8px 10px' }}>
          {PEOPLE.filter((x) => x.group).map((g) => (
            <button key={g.name} type="button" onClick={() => setSel(g)} style={{ border: 0, background: sel === g ? '#dfe3f3' : 'none', borderRadius: 10, padding: '6px 2px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer', font: 'inherit', color: mac.ink }}>
              <Avatar44 x={g} size={38} /><span style={{ fontSize: 10.5, lineHeight: 1.15, textAlign: 'center' }}>{g.name}</span>
            </button>
          ))}
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {all.filter((x) => !x.group).map((x) => (
            <button key={x.name} type="button" onClick={() => setSel(x)} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', border: 0, font: 'inherit', textAlign: 'left', padding: '7px 12px', cursor: 'pointer', background: sel === x ? mac.blue : 'none', color: sel === x ? '#fff' : mac.ink }}>
              <Avatar44 x={x} size={36} />
              <span style={{ minWidth: 0 }}>
                <span style={{ display: 'block', fontWeight: 600, fontSize: 13.5 }}>{x.name}</span>
                <span style={{ display: 'block', fontSize: 12, opacity: 0.7, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{x.url ? domain(x.url) : x.members || ' '}</span>
              </span>
            </button>
          ))}
          <iframe src="https://overengineering.kognise.dev/embed/claire?text_color=%238e8e93&border_color=transparent&link_color=%232f6bff&on_link_color=%23ffffff" title="overengineeRING embed" width="100%" height="100" frameBorder="0" style={{ display: 'block', border: 0, marginTop: 8 }} />
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ borderBottom: `1px solid ${mac.line}` }}>
          <button type="button" onClick={() => isGroup && setRoster((v) => !v)} aria-expanded={isGroup ? roster : undefined}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, width: '100%', border: 0, background: 'none', font: 'inherit', color: mac.ink, padding: '10px 16px 8px', cursor: isGroup ? 'pointer' : 'default' }}>
            <Avatar44 x={sel} size={34} />
            <span style={{ fontWeight: 600, fontSize: 13 }}>{sel.name}{isGroup ? <Ico name={roster ? 'up' : 'right'} size={11} weight={2.6} style={{ display: 'inline-block', verticalAlign: '-1px', marginLeft: 4, color: mac.sub }} /> : null}</span>
            {isGroup ? <span style={{ fontSize: 11.5, color: mac.sub }}>{members.length} people</span> : null}
          </button>
          {isGroup && roster ? (
            <div style={{ padding: '2px 16px 12px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 6 }}>
              {members.map((m) => <span key={m} style={{ fontSize: 12.5, background: '#efeff4', borderRadius: 999, padding: '3px 10px' }}>{m}</span>)}
            </div>
          ) : null}
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, textAlign: 'center' }}>
          {sel.url ? (
            <>
              <div style={{ fontSize: 12, color: mac.sub }}>find their corner of the internet here :)</div>
              <a href={sel.url} target="_blank" rel="noreferrer" style={{ display: 'block', width: 300, borderRadius: 18, overflow: 'hidden', textDecoration: 'none', color: mac.ink, background: '#e9e9ee', textAlign: 'left' }}>
                <span style={{ display: 'flex', height: 140, alignItems: 'center', justifyContent: 'center', fontSize: 54, background: sel.c ? `linear-gradient(180deg, ${sel.c[0]}, ${sel.c[1]})` : '#dcdce4' }}>{sel.emoji || sel.name[0].toUpperCase()}</span>
                <span style={{ display: 'block', padding: '10px 14px' }}><b style={{ display: 'block', fontWeight: 600, fontSize: 14 }}>{sel.name}’s website</b><span style={{ fontSize: 12.5, color: mac.sub }}>{domain(sel.url)} ↗</span></span>
              </a>
            </>
          ) : (
            isGroup ? null : <div style={{ fontSize: 13, color: mac.sub, maxWidth: 260 }}>{`${sel.name} doesn’t have a website (yet). say hi to them in real life.`}</div>
          )}
        </div>
        <div style={{ padding: '10px 16px 14px' }}><div style={{ border: `1px solid ${mac.line}`, borderRadius: 18, padding: '6px 14px', fontSize: 13, color: '#b1aec0' }}>iMessage</div></div>
      </div>
    </div>
  );
}
