import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { PROJECTS, FILTERS } from '../../../lib/projects';

// Windows with real content: the writing + notes readers and the projects
// gallery. Same data as the old full-screen pages, now living in a window.

const BARS = ['#5ce6b5', '#2f5bff', '#ffd23f', '#b9a6ff', '#ff9f43', '#ff6f91'];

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

// Desktop: list on the left, article on the right. Narrow window → one pane.
export function ReaderBody({ kind, list, doc, width }) {
  const k = KINDS[kind];
  const narrow = width < 720;
  const [showList, setShowList] = useState(false);
  const scroller = useRef(null);
  useEffect(() => { setShowList(false); if (scroller.current) scroller.current.scrollTop = 0; }, [doc && doc.id]);
  const listPane = (
    <div style={{ width: narrow ? '100%' : 260, flex: 'none', overflowY: 'auto', borderRight: narrow ? 0 : '1px solid rgba(29,20,48,.08)', background: 'rgba(245,241,250,.7)' }}>
      <div style={{ padding: '12px 16px 6px', fontSize: 11.5, letterSpacing: '.08em', color: '#7a6f92', textTransform: 'uppercase' }}>{list.length} {k.label}</div>
      {list.map((p, i) => {
        const on = doc && p.id === doc.id;
        return (
          <Link key={p.id} href={`${k.base}/${p.id}`} scroll={false} onClick={() => setShowList(false)} style={{ display: 'block', textDecoration: 'none', padding: '10px 14px 10px 13px', margin: '0 8px 2px', borderRadius: 10, borderLeft: `3px solid ${BARS[i % BARS.length]}`, background: on ? '#fff' : 'transparent', boxShadow: on ? '0 1px 4px rgba(29,20,48,.08)' : 'none' }}>
            <div style={{ fontFamily: kind === 'writing' ? "'Newsreader', serif" : 'inherit', fontWeight: kind === 'writing' ? 600 : 500, fontSize: kind === 'writing' ? 16 : 14.5, color: '#1d1430', lineHeight: 1.2 }}>{p.title}</div>
            <div style={{ fontSize: 12, color: '#7a6f92', marginTop: 3 }}>{p.meta}</div>
          </Link>
        );
      })}
    </div>
  );
  if (narrow && showList) return <div style={{ display: 'flex', height: '100%' }}>{listPane}</div>;
  return (
    <div style={{ display: 'flex', height: '100%' }}>
      {narrow ? null : listPane}
      <div ref={scroller} style={{ flex: 1, minWidth: 0, overflowY: 'auto', background: '#fbfaf5', userSelect: 'text' }}>
        {narrow ? (
          <button type="button" onClick={() => setShowList(true)} style={{ margin: '12px 0 0 16px', border: 0, background: 'rgba(47,91,255,.08)', color: '#2f5bff', borderRadius: 999, padding: '6px 12px', font: 'inherit', fontSize: 13, cursor: 'pointer' }}>‹ all {k.label}</button>
        ) : null}
        <Article doc={doc} accent={k.accent} footer={k.footer} pad={narrow ? '22px 24px 48px' : undefined} />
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
      <div style={{ flex: 1, overflowY: compact ? 'visible' : 'auto', padding: 16, display: 'grid', gridTemplateColumns: compact ? '1fr' : 'repeat(auto-fill, minmax(250px, 1fr))', gap: 12, alignContent: 'start', background: compact ? 'transparent' : 'rgba(245,241,250,.6)' }}>
        {list.map((p) => (
          <div key={p.title} style={{ background: '#fff', borderRadius: 14, padding: '14px 15px 13px', boxShadow: '0 1px 3px rgba(29,20,48,.08), 0 0 0 1px rgba(29,20,48,.05)', display: 'flex', flexDirection: 'column', gap: 9 }}>
            <a href={p.href} target="_blank" rel="noreferrer" style={{ display: 'flex', flexDirection: 'column', gap: 9, textDecoration: 'none', color: '#1d1430', flex: 1 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 32, height: 32, flex: 'none', borderRadius: 9, background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, boxShadow: 'inset 0 0 0 1px rgba(29,20,48,.08)' }}>{p.glyph}</span>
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
        ))}
      </div>
    </div>
  );
}

// Phone: list page, or the article when the URL is a single post / note.
export function PhoneReader({ kind, list, doc, single }) {
  const k = KINDS[kind];
  if (single && doc) {
    return (
      <div style={{ background: '#fbfaf5', margin: '0 0 0', minHeight: '100%' }}>
        <Article doc={doc} accent={k.accent} footer={k.footer} pad="8px 20px 60px" />
      </div>
    );
  }
  return (
    <div style={{ background: '#fff', borderRadius: 14, margin: '0 16px 24px', overflow: 'hidden' }}>
      {list.map((p) => (
        <Link key={p.id} href={`${k.base}/${p.id}`} scroll={false} style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 50, padding: '10px 16px', borderBottom: '0.5px solid rgba(60,60,67,.18)', textDecoration: 'none', color: '#1d1430' }}>
          <span style={{ flex: 1, fontFamily: kind === 'writing' ? "'Newsreader', serif" : 'inherit', fontSize: kind === 'writing' ? 18 : 16, lineHeight: 1.25 }}>{p.title}</span>
          <span style={{ fontSize: 12.5, color: 'rgba(60,60,67,.6)', whiteSpace: 'nowrap' }}>{p.date}</span>
        </Link>
      ))}
    </div>
  );
}
