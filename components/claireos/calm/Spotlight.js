import { useEffect, useMemo, useRef, useState } from 'react';
import { Ico } from './glyphs';
import { APPS, AppIcon } from './apps';
import { MORE_APPS, MoreIcon } from './more';
import { PROJECTS } from '../../../lib/projects';
import { PEOPLE, FILMS, RESTAURANTS } from '../../../lib/moreApps';

// ⌘K / "/" / the menu-bar magnifier: one box that searches everything on the
// site, including the full text of posts and notes (public/search-index.json,
// built by scripts/build-search-index.mjs and fetched the first time it opens).

let indexCache = null;
function useIndex(open) {
  const [docs, setDocs] = useState(indexCache);
  useEffect(() => {
    if (!open || indexCache) return;
    fetch('/search-index.json').then((r) => r.json()).then((d) => { indexCache = d; setDocs(d); }).catch(() => {});
  }, [open]);
  return docs;
}

const norm = (s) => (s || '').toLowerCase();
function snippet(text, q) {
  const i = norm(text).indexOf(q);
  if (i < 0) return null;
  const a = Math.max(0, i - 50);
  const b = Math.min(text.length, i + q.length + 90);
  return { pre: (a ? '…' : '') + text.slice(a, i), hit: text.slice(i, i + q.length), post: text.slice(i + q.length, b) + (b < text.length ? '…' : '') };
}
const domain = (u) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

export default function Spotlight({ open, onClose, posts, notes, onApp, onRoute }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const list = useRef(null);
  const docs = useIndex(open);

  useEffect(() => { if (open) { setQ(''); setSel(0); setTimeout(() => input.current && input.current.focus(), 0); } }, [open]);

  const groups = useMemo(() => {
    const k = norm(q.trim());
    if (!k) return [];
    const score = (title, extra = '') => {
      const t = norm(title);
      if (t === k) return 100;
      if (t.startsWith(k)) return 80;
      if (t.split(/[\s—–-]+/).some((w) => w.startsWith(k))) return 60;
      if (t.includes(k)) return 40;
      if (norm(extra).includes(k)) return 20;
      return 0;
    };
    const top = (arr, n) => arr.filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, n);

    const apps = top([
      ...APPS.filter((a) => a.id !== 'contact').map((a) => ({ key: `app-${a.id}`, s: score(a.label, a.title), title: a.label, sub: 'app', icon: <AppIcon app={a} size={22} radius={6} />, go: () => onApp(a.id) })),
      ...MORE_APPS.map((a) => ({ key: `more-${a.id}`, s: score(a.label), title: a.label, sub: a.link ? domain(a.href) : 'app', icon: <MoreIcon app={a} size={22} />, go: () => (a.link ? window.open(a.href, '_blank', 'noopener') : onApp(a.id)) })),
    ], 5);

    // posts and notes: title first, then the full text
    const textOf = {};
    (docs || []).forEach((d) => { textOf[`${d.kind}-${d.id}`] = d.text; });
    const docRows = (arr, kind) => top(arr.map((d) => {
      const t = score(d.title);
      const sn = t ? null : snippet(textOf[`${kind}-${d.id}`] || '', k);
      return { key: `${kind}-${d.id}`, s: t || (sn ? 10 : 0), title: d.title, sub: d.date, snip: sn, glyph: kind === 'post' ? '✎' : '◧', go: () => onRoute(`/${kind === 'post' ? 'posts' : 'notes'}/${d.id}`) };
    }), 6);

    const projects = top(PROJECTS.map((p) => ({ key: `proj-${p.title}`, s: score(p.title, `${p.blurb} ${(p.tags || []).join(' ')}`), title: p.title, sub: (p.tags || []).join(' · '), glyph: p.glyph || '◆', go: () => onRoute('/gallery') })), 4);
    const people = top(PEOPLE.map((x) => ({ key: `person-${x.name}`, s: score(x.name, x.url), title: x.name, sub: x.url ? domain(x.url) : x.group || x.gc ? 'group chat' : 'messages', glyph: x.emoji || '☺', go: () => (x.url ? window.open(x.url, '_blank', 'noopener') : onApp('messages')) })), 4);
    const films = top([...FILMS.top, ...FILMS.mentions, ...FILMS.recent.map((f) => ({ ...f }))].filter((f, i, a) => a.findIndex((g) => g.title === f.title) === i)
      .map((f) => ({ key: `film-${f.title}`, s: score(f.title, f.by), title: f.title, sub: f.stars ? `${'★'.repeat(Math.floor(f.stars))}${f.stars % 1 ? '½' : ''}` : f.year || 'letterboxd', glyph: '◉', go: () => onApp('films') })), 4);
    const places = top(RESTAURANTS.map((r) => ({ key: `place-${r.name}`, s: score(r.name, `${r.kind} ${r.where} ${r.area}`), title: r.name, sub: `${r.score} · ${r.where}`, glyph: '✦', go: () => onApp('beli') })), 4);

    // groups whose best hit is a title match come before groups that only matched body text
    const best = (r) => Math.max(...r.map((x) => x.s));
    return [['apps', apps], ['people', people], ['writing', docRows(posts, 'post')], ['notes', docRows(notes, 'note')], ['projects', projects], ['films', films], ['food', places]]
      .filter(([, r]) => r.length)
      .map((g, i) => [...g, i])
      .sort((a, b) => best(b[1]) - best(a[1]) || a[2] - b[2])
      .map(([n, r]) => [n, r]);
  }, [q, docs, posts, notes, onApp, onRoute]);

  const flat = groups.flatMap(([, r]) => r);
  useEffect(() => { setSel(0); }, [q]);
  useEffect(() => {
    const el = list.current && list.current.querySelector('[data-sel="1"]');
    if (el) el.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  if (!open) return null;
  const pick = (r) => { onClose(); setTimeout(r.go, 0); };
  const onKey = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setSel((i) => Math.min(flat.length - 1, i + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((i) => Math.max(0, i - 1)); }
    else if (e.key === 'Enter' && flat[sel]) { e.preventDefault(); pick(flat[sel]); }
  };

  let n = -1;
  return (
    <div className="cos-spot" onClick={onClose} role="dialog" aria-label="search">
      <div className="cos-spot-box" onClick={(e) => e.stopPropagation()}>
        <div className="cos-spot-field">
          <span aria-hidden="true" style={{ opacity: 0.7 }}><Ico name="search" size={18} /></span>
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="search claire os: apps, posts, notes, people, films…" aria-label="search" spellCheck={false} />
          <kbd>esc</kbd>
        </div>
        {q.trim() ? (
          <div className="cos-spot-list" ref={list}>
            {flat.length === 0 ? <div className="cos-spot-empty">{docs ? 'nothing here. try “neuro”, “bleachers”, or a friend’s name' : 'searching…'}</div> : null}
            {groups.map(([name, rows]) => (
              <div key={name}>
                <div className="cos-spot-group">{name}</div>
                {rows.map((r) => {
                  n += 1;
                  const i = n;
                  return (
                    <button key={r.key} type="button" data-sel={i === sel ? '1' : '0'} className={`cos-spot-row ${i === sel ? 'on' : ''}`} onMouseMove={() => setSel(i)} onClick={() => pick(r)}>
                      <span className="cos-spot-ic">{r.icon || r.glyph}</span>
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <span className="cos-spot-title">{r.title}</span>
                        {r.snip ? <span className="cos-spot-snip">{r.snip.pre}<mark>{r.snip.hit}</mark>{r.snip.post}</span> : null}
                      </span>
                      <span className="cos-spot-sub">{r.sub}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <div className="cos-spot-hint">↑↓ to move · enter to open · searches inside every post and note</div>
        )}
      </div>
    </div>
  );
}
