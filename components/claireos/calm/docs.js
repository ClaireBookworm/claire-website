import { useEffect, useRef, useState } from 'react';
import { Ico } from './glyphs';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { PROJECTS, FILTERS } from '../../../lib/projects';
import PHOTOS from '../../../lib/photos.json';
import CAPTIONS from '../../../lib/photoCaptions';

// Windows with real content: the writing + notes readers and the projects
// gallery. Same data as the old full-screen pages, now living in a window.


// Reading size, remembered across posts and visits.
const SIZES = [0.85, 1, 1.15, 1.3, 1.5];
function useTextSize() {
  const [i, setI] = useState(1);
  useEffect(() => {
    try { const v = Number(window.localStorage.getItem('claireos-text')); if (v >= 0 && v < SIZES.length) setI(v); } catch (e) { /* ignore */ }
  }, []);
  const set = (n) => { const v = Math.max(0, Math.min(SIZES.length - 1, n)); setI(v); try { window.localStorage.setItem('claireos-text', String(v)); } catch (e) { /* ignore */ } };
  return { zoom: SIZES[i], smaller: () => set(i - 1), bigger: () => set(i + 1), min: i === 0, max: i === SIZES.length - 1 };
}

function SizeButtons({ ts }) {
  const b = (on) => ({ border: 0, background: 'rgba(29,20,48,.06)', color: on ? '#1d1430' : 'rgba(29,20,48,.3)', width: 34, height: 30, font: 'inherit', fontWeight: 600, cursor: on ? 'pointer' : 'default' });
  return (
    <span style={{ display: 'inline-flex', borderRadius: 999, overflow: 'hidden', gap: 1 }}>
      <button type="button" onClick={ts.smaller} disabled={ts.min} aria-label="smaller text" style={{ ...b(!ts.min), fontSize: 12 }}>A−</button>
      <button type="button" onClick={ts.bigger} disabled={ts.max} aria-label="bigger text" style={{ ...b(!ts.max), fontSize: 15 }}>A+</button>
    </span>
  );
}

const KINDS = {
  writing: { base: '/posts', label: 'posts', accent: '#2f5bff', footer: true },
  notes: { base: '/notes', label: 'notes', accent: '#1f8a5b', footer: false },
};

function Article({ doc, accent, footer, pad = '40px 44px 64px' }) {
  if (!doc) return <div style={{ padding: 40, color: '#7a6f92' }}>pick something on the left ←</div>;
  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: pad }}>
      <div style={{ fontSize: 13, letterSpacing: '.06em', color: '#9a8f78', textTransform: 'uppercase' }}>{doc.meta}</div>
      <h1 style={{ fontFamily: "'Newsreader', serif", fontWeight: 600, fontSize: 40, lineHeight: 1.12, color: '#15140f', margin: '8px 0 6px', letterSpacing: '-0.01em', textWrap: 'balance' }}>{doc.title}</h1>
      <div style={{ width: 54, height: 3, borderRadius: 2, background: accent, margin: '16px 0 26px' }} />
      <div className="cc-article" dangerouslySetInnerHTML={{ __html: doc.contentHtml }} />
      {footer ? (
        <div style={{ marginTop: 34, paddingTop: 16, borderTop: '1px solid #e3dccb', fontSize: 14, color: '#9a8f78' }}>
          ↳ also on <a href="https://clairebookworm.substack.com" target="_blank" rel="noreferrer" style={{ color: '#2f5bff' }}>substack</a> · written by claire wang
        </div>
      ) : null}
    </div>
  );
}

// Notes-app look: rows grouped by year, bold title, then date + first line.
const notesUI = { side: '#f6f4ee', line: '#e9e4d7', sel: '#fde68a', ink: '#1d1430', sub: '#8a8270' };
const yearOf = (d) => { const m = String(d || '').match(/(19|20)\d\d/); return m ? m[0] : 'undated'; };
function groupByYear(list) {
  const out = [];
  list.forEach((p) => {
    const y = yearOf(p.date);
    const g = out.find((x) => x.y === y);
    if (g) g.items.push(p); else out.push({ y, items: [p] });
  });
  return out;
}
function useFilter(list) {
  const [q, setQ] = useState('');
  const k = q.trim().toLowerCase();
  const shown = k ? list.filter((p) => `${p.title} ${p.excerpt || ''}`.toLowerCase().includes(k)) : list;
  return { q, setQ, shown };
}
const searchBox = (f, placeholder) => (
  <input value={f.q} onChange={(e) => f.setQ(e.target.value)} placeholder={placeholder} aria-label={placeholder}
    style={{ width: '100%', boxSizing: 'border-box', border: 0, borderRadius: 9, background: 'rgba(118,108,80,.1)', padding: '7px 11px', font: 'inherit', fontSize: 14, color: notesUI.ink, outline: 'none' }} />
);

function NoteRow({ kind, p, on, phone, last }) {
  const k = KINDS[kind];
  return (
    <Link href={`${k.base}/${p.id}`} scroll={false} className="cos-row" aria-current={on ? 'page' : undefined}
      style={{ display: 'block', textDecoration: 'none', color: notesUI.ink, padding: phone ? '11px 16px' : '9px 12px', borderRadius: phone ? 0 : 9, background: on ? notesUI.sel : 'transparent', position: 'relative' }}>
      <span style={{ display: 'block', fontWeight: 600, fontSize: phone ? 16.5 : 14.5, lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.title}</span>
      <span style={{ display: 'block', fontSize: phone ? 14 : 12.5, color: notesUI.sub, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        <span style={{ color: '#5f584a', marginRight: 7 }}>{p.date}</span>{p.excerpt}
      </span>
      {last || on ? null : <span aria-hidden="true" style={{ position: 'absolute', left: phone ? 16 : 12, right: phone ? 0 : 12, bottom: 0, height: 1, background: notesUI.line }} />}
    </Link>
  );
}

// The index as a notes-app list. On the phone it's the whole page; on the
// desktop it's the sidebar next to the post.
function NotesList({ kind, list, current, phone }) {
  const f = useFilter(list);
  const groups = groupByYear(f.shown);
  return (
    <div style={phone ? { padding: '0 0 24px' } : { padding: '0 8px 12px' }}>
      <div style={{ padding: phone ? '0 16px 14px' : '0 4px 10px' }}>{searchBox(f, 'Search')}</div>
      {groups.map((g) => (
        <div key={g.y}>
          <div style={{ fontSize: phone ? 19 : 12, fontWeight: 700, color: phone ? notesUI.ink : notesUI.sub, padding: phone ? '6px 20px 8px' : '10px 12px 4px', letterSpacing: phone ? 0 : '.02em' }}>{g.y}</div>
          <div style={phone ? { background: '#fff', borderRadius: 12, margin: '0 16px 18px', overflow: 'hidden' } : undefined}>
            {g.items.map((p, i) => <NoteRow key={p.id} kind={kind} p={p} on={current === p.id} phone={phone} last={i === g.items.length - 1} />)}
          </div>
        </div>
      ))}
      {f.shown.length === 0 ? <div style={{ padding: '20px 16px', color: notesUI.sub, fontSize: 14 }}>nothing matches “{f.q}”</div> : null}
      <div style={{ textAlign: 'center', fontSize: 12, color: notesUI.sub, padding: '6px 0 0' }}>{list.length} {kind === 'writing' ? 'posts' : 'notes'}</div>
    </div>
  );
}

// Desktop window: notes-app sidebar of posts on the left, the post on the right.
export function ReaderBody({ kind, list, doc, view }) {
  const k = KINDS[kind];
  const ts = useTextSize();
  const scroller = useRef(null);
  useEffect(() => { if (scroller.current) scroller.current.scrollTop = 0; }, [view, doc && doc.id]);
  const open = view === 'doc' && doc;
  // opening the window shows the newest entry instead of an empty right pane
  const router = useRouter();
  useEffect(() => {
    if (!open && list && list.length) router.replace(`${k.base}/${list[0].id}`, undefined, { scroll: false });
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div style={{ display: 'flex', height: '100%', background: '#fbfaf5' }}>
      <aside style={{ width: 270, flex: 'none', background: notesUI.side, borderRight: `1px solid ${notesUI.line}`, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ padding: '12px 14px 8px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <span style={{ fontWeight: 700, fontSize: 19, color: notesUI.ink }}>{k.label}</span>
          {kind === 'writing' ? <a href="https://clairebookworm.substack.com" target="_blank" rel="noreferrer" style={{ fontSize: 12, color: notesUI.sub }}>also on my substack!</a> : null}
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}><NotesList kind={kind} list={list} current={open ? doc.id : null} /></div>
      </aside>
      <div ref={scroller} style={{ flex: 1, minWidth: 0, overflowY: 'auto', userSelect: 'text' }}>
        {open ? (
          <>
            <div style={{ position: 'sticky', top: 0, zIndex: 1, padding: '10px 16px', display: 'flex', justifyContent: 'flex-end', background: 'linear-gradient(#fbfaf5 70%, rgba(251,250,245,0))' }}>
              <SizeButtons ts={ts} />
            </div>
            <div style={{ zoom: ts.zoom }}><Article doc={doc} accent={k.accent} footer={k.footer} pad="0 44px 64px" /></div>
          </>
        ) : (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, color: notesUI.sub, padding: 30, textAlign: 'center' }}>
            <span style={{ fontFamily: "'Newsreader', serif", fontSize: 26, color: notesUI.ink }}>{kind === 'writing' ? 'cold-brew-blog' : 'notes'}</span>
            <span style={{ fontSize: 14 }}>pick a {kind === 'writing' ? 'post' : 'note'} on the left. newest is at the top.</span>
          </div>
        )}
      </div>
    </div>
  );
}

// One project. Cards with `images` get a photo on top; the little strip
// underneath swaps which photo is showing.
// a project's logo from /public/logos/<name>.svg|png, falling back to its glyph if the file isn't there
function Logo({ p }) {
  const [ok, setOk] = useState(true);
  if (!p.logo || !ok) return p.glyph;
  return <img src={`/logos/${p.logo}.${p.logoExt || 'svg'}`} alt="" onError={() => setOk(false)} style={{ width: 22, height: 22, objectFit: 'contain' }} />;
}

function ProjectCard({ p }) {
  const [pick, setPick] = useState(0);
  const imgs = p.images || [];
  const cur = imgs[pick];
  return (
    <div className={cur ? 'cos-pcard cos-pcard-img' : 'cos-pcard'} style={{ background: '#fff', borderRadius: 14, boxShadow: '0 1px 3px rgba(29,20,48,.08), 0 0 0 1px rgba(29,20,48,.05)', display: 'flex', flexDirection: 'column' }}>
      {cur ? (
        <div className="cos-pcard-media" style={{ borderRadius: 14, overflow: 'hidden' }}>
          <a href={cur.href || p.href} target="_blank" rel="noreferrer" className="cos-photo cos-pcard-cover" style={{ position: 'relative', display: 'block', background: '#e8e2f2', overflow: 'hidden' }}>
            <img src={`/projects/${cur.src}.webp`} alt={cur.label || p.title} loading="lazy" decoding="async" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            {cur.label ? <span className="cos-stamp" style={{ fontSize: 13 }}>{cur.label}</span> : null}
          </a>
          {imgs.length > 1 ? (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${imgs.length}, 1fr)`, gap: 4, padding: 4 }}>
              {imgs.map((im, i) => (
                <button key={im.src} type="button" onClick={() => setPick(i)} onMouseEnter={() => setPick(i)} aria-label={`show ${im.label || `photo ${i + 1}`}`} style={{ padding: 0, border: 0, borderRadius: 6, overflow: 'hidden', aspectRatio: '1', cursor: 'pointer', outline: i === pick ? '2px solid #1d1430' : 'none', outlineOffset: -2, opacity: i === pick ? 1 : 0.7, background: '#e8e2f2' }}>
                  <img src={`/projects/${im.src}.webp`} alt="" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
      <div style={{ padding: '14px 15px 13px', display: 'flex', flexDirection: 'column', gap: 9, flex: 'auto' }}>
        <a href={p.href} target="_blank" rel="noreferrer" style={{ display: 'flex', flexDirection: 'column', gap: 9, textDecoration: 'none', color: '#1d1430', flex: 1 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 32, height: 32, flex: 'none', borderRadius: 9, background: p.logo ? '#fff' : p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, boxShadow: 'inset 0 0 0 1px rgba(29,20,48,.08)', overflow: 'hidden' }}><Logo p={p} /></span>
            <span style={{ fontFamily: "'Pixelify Sans', sans-serif", fontWeight: 700, fontSize: 15.5, lineHeight: 1.15 }}>{p.title}</span>
          </span>
          <span style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {p.tags.map((tg) => <span key={tg} style={{ fontSize: 11, color: '#7a6f92', background: 'rgba(29,20,48,.05)', borderRadius: 999, padding: '2px 8px' }}>{tg}</span>)}
          </span>
          <span style={{ fontSize: 13, lineHeight: 1.5, color: '#4a4460' }}>{p.blurb}</span>
        </a>
        {p.links && p.links.length ? (
          <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {p.links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer" style={{ fontSize: 12.5, color: '#2f5bff', textDecoration: 'none', background: 'rgba(47,91,255,.07)', borderRadius: 999, padding: '3px 10px' }}>{l.label} ↗</a>)}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function ProjectsBody({ compact }) {
  const [filter, setFilter] = useState('all');
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: compact ? 'auto' : '100%' }}>
      <div style={{ flex: 'none', display: 'flex', gap: 6, padding: compact ? '0 16px 12px' : '12px 16px', overflowX: 'auto', borderBottom: compact ? 0 : '1px solid rgba(29,20,48,.08)' }}>
        {FILTERS.map((f) => (
          <button key={f} type="button" onClick={() => setFilter(f)} style={{ flex: 'none', border: 0, borderRadius: 999, padding: '6px 13px', font: 'inherit', fontSize: 13, cursor: 'pointer', background: filter === f ? '#1d1430' : 'rgba(29,20,48,.06)', color: filter === f ? '#fff' : '#1d1430' }}>{f}</button>
        ))}
      </div>
      <div className="cos-pgrid" style={{ flex: 1, overflowY: compact ? 'visible' : 'auto', padding: 16, display: 'grid', gridTemplateColumns: compact ? '1fr' : 'repeat(auto-fill, minmax(250px, 1fr))', gap: 12, alignContent: 'start', background: compact ? 'transparent' : 'rgba(245,241,250,.6)' }}>
        {list.map((p) => <ProjectCard key={p.title} p={p} />)}
      </div>
    </div>
  );
}

// Phone: the index, or the article when the URL is a single post / note.
export function PhoneReader({ kind, list, doc, single }) {
  const k = KINDS[kind];
  const ts = useTextSize();
  if (single && doc) {
    return (
      <div style={{ background: '#fbfaf5', minHeight: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '6px 16px 0' }}><SizeButtons ts={ts} /></div>
        <div style={{ zoom: ts.zoom }}><Article doc={doc} accent={k.accent} footer={k.footer} pad="8px 20px 60px" /></div>
      </div>
    );
  }
  return <NotesList kind={kind} list={list} phone />;
}

// photos/: a grid of thumbnails; click one for a big view with ← → to browse.
export function PhotosBody({ compact }) {
  const [sel, setSel] = useState(null);
  const box = useRef(null);
  const go = (d) => setSel((i) => (i == null ? i : (i + d + PHOTOS.length) % PHOTOS.length));
  useEffect(() => { if (sel != null && box.current) box.current.focus(); }, [sel]);
  const onKey = (e) => {
    if (sel == null) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'Escape') setSel(null);
  };
  const btn = { border: 0, borderRadius: 999, background: 'rgba(255,255,255,.14)', color: '#fff', width: 44, height: 44, fontSize: 20, cursor: 'pointer', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 };
  return (
    <div ref={box} tabIndex={-1} onKeyDown={onKey} style={{ position: 'relative', height: compact ? 'auto' : '100%', outline: 'none' }}>
      <div style={{ height: compact ? 'auto' : '100%', overflowY: compact ? 'visible' : 'auto', padding: compact ? '0 12px 24px' : 14, background: compact ? 'transparent' : 'rgba(245,241,250,.6)' }}>
        <div style={{ columns: compact ? '2 140px' : '3 180px', columnGap: 10 }}>
          {PHOTOS.map((ph, i) => (
            <button key={ph.id} type="button" onClick={() => setSel(i)} aria-label={`open photo ${i + 1} of ${PHOTOS.length}`} className="cos-photo" style={{ position: 'relative', display: 'block', width: '100%', padding: 0, border: 0, margin: '0 0 10px', borderRadius: 10, overflow: 'hidden', cursor: 'zoom-in', background: '#e8e2f2', breakInside: 'avoid', aspectRatio: `${ph.w} / ${ph.h}` }}>
              <img src={`/photos/thumb/${ph.id}.webp`} alt={CAPTIONS[ph.id] || ''} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              {CAPTIONS[ph.id] ? <span className="cos-stamp" style={{ fontSize: 15 }}>{CAPTIONS[ph.id]}</span> : null}
            </button>
          ))}
        </div>
      </div>
      {sel != null ? (
        <div style={{ position: compact ? 'fixed' : 'absolute', inset: 0, zIndex: compact ? 60 : 5, background: 'rgba(14,8,24,.94)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: compact ? 0 : '0 0 16px 16px', overflow: 'hidden', containerType: 'size' }} onClick={() => setSel(null)}>
          {/* the same photo, blurred, fills the empty sides — vertical shots stop floating in black */}
          <img src={`/photos/thumb/${PHOTOS[sel].id}.webp`} alt="" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(40px) saturate(1.3) brightness(.55)', transform: 'scale(1.15)', pointerEvents: 'none' }} />
          {/* sized to the photo's exact shape so the caption sits on the photo itself */}
          <span key={PHOTOS[sel].id} className="cos-photo-in" style={{ position: 'relative', display: 'block', aspectRatio: `${PHOTOS[sel].w} / ${PHOTOS[sel].h}`, width: `min(100cqw - 120px, (100cqh - 60px) * ${(PHOTOS[sel].w / PHOTOS[sel].h).toFixed(4)})` }} onClick={(e) => e.stopPropagation()}>
            <img src={`/photos/full/${PHOTOS[sel].id}.webp`} alt={CAPTIONS[PHOTOS[sel].id] || ''} style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', borderRadius: 10, boxShadow: '0 20px 60px rgba(0,0,0,.5)' }} />
            {CAPTIONS[PHOTOS[sel].id] ? <span className="cos-stamp" style={{ fontSize: 22, left: 16, bottom: 12 }}>{CAPTIONS[PHOTOS[sel].id]}</span> : null}
          </span>
          <button type="button" aria-label="previous photo" onClick={(e) => { e.stopPropagation(); go(-1); }} style={{ ...btn, position: 'absolute', left: 12, top: '50%', marginTop: -22 }}><Ico name="left" size={20} weight={2.6} /></button>
          <button type="button" aria-label="next photo" onClick={(e) => { e.stopPropagation(); go(1); }} style={{ ...btn, position: 'absolute', right: 12, top: '50%', marginTop: -22 }}><Ico name="right" size={20} weight={2.6} /></button>
          <button type="button" aria-label="close photo" onClick={() => setSel(null)} style={{ ...btn, position: 'absolute', right: 12, top: 12, width: 36, height: 36, fontSize: 16 }}><Ico name="close" size={15} weight={2.6} /></button>
          <span style={{ position: 'absolute', bottom: 12, left: 0, right: 0, textAlign: 'center', color: 'rgba(255,255,255,.7)', fontSize: 12.5 }}>{sel + 1} / {PHOTOS.length}</span>
        </div>
      ) : null}
    </div>
  );
}
