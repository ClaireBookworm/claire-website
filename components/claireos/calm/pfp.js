// Letter avatars for people without a photo, and the two-bubble avatar for a
// group chat. Colors come from a hash of the name, so they look random but
// stay the same on every visit (and on the server and client alike).
import { useState } from 'react';

const PASTELS = ['#ffb38a', '#ff8fb8', '#7fe0c0', '#ffd27a', '#b9a6ff', '#8fc8ff', '#a6e3ff', '#ffc2d6'];
const hash = (str) => { let h = 7; for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
export const membersOf = (x) => (x.members || '').split(',').map((m) => m.trim()).filter(Boolean);

const colorOf = (name) => hash(name) % PASTELS.length;

export function LetterPfp({ name, size = 22, ring, shade }) {
  return (
    <span aria-hidden="true" style={{ width: size, height: size, borderRadius: '50%', flex: 'none', background: PASTELS[shade ?? colorOf(name)], color: 'rgba(20,14,40,.62)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: size * 0.46, lineHeight: 1, boxShadow: ring ? `0 0 0 2px ${ring}` : undefined, fontFamily: "-apple-system, 'SF Pro Text', system-ui, sans-serif" }}>
      {name[0].toUpperCase()}
    </span>
  );
}

// two members, picked by the group's name, overlapping like iMessage
export function GroupPfp({ x, size = 46, ring = '#fff' }) {
  const ms = membersOf(x);
  const h = hash(x.name);
  const n = ms.length;
  const a = n ? ms[h % n] : x.name;
  // the second bubble: a different person, preferably with a different letter
  const others = ms.filter((m) => m !== a);
  const pool = others.filter((m) => m[0] !== a[0]).length ? others.filter((m) => m[0] !== a[0]) : others;
  const b = pool.length ? pool[(h >>> 7) % pool.length] : a;
  const s = Math.round(size * 0.64);
  return (
    <span aria-hidden="true" style={{ width: size, height: size, position: 'relative', flex: 'none', display: 'block' }}>
      <span style={{ position: 'absolute', left: 0, top: 0 }}><LetterPfp name={a} size={s} /></span>
      <span style={{ position: 'absolute', right: 0, bottom: 0 }}><LetterPfp name={b} size={s} ring={ring} shade={colorOf(b) === colorOf(a) ? (colorOf(a) + 3) % PASTELS.length : undefined} /></span>
    </span>
  );
}

// tap a group → a small card of who's in it
export function MemberPopup({ x, onClose, align = 'center', dark }) {
  const ms = membersOf(x);
  const side = align === 'left' ? { left: 0 } : align === 'right' ? { right: 0 } : { left: '50%', transform: 'translateX(-50%)' };
  return (
    <>
      <span onClick={(e) => { e.stopPropagation(); onClose(); }} style={{ position: 'fixed', inset: 0, zIndex: 20 }} />
      <span role="dialog" aria-label={`${x.name} members`} onClick={(e) => e.stopPropagation()} style={{ position: 'absolute', top: 'calc(100% + 6px)', ...side, zIndex: 21, width: 190, background: dark ? '#2b2b2e' : '#fff', color: dark ? '#ececec' : '#1d1430', borderRadius: 14, boxShadow: '0 10px 30px rgba(20,10,40,.22), 0 0 0 .5px rgba(20,10,40,.12)', padding: '8px 6px', textAlign: 'left', animation: 'cosPop .16s ease-out' }}>
        <span style={{ display: 'block', fontSize: 11.5, color: '#8e8e93', padding: '2px 8px 6px' }}>{ms.length} people</span>
        {ms.map((m) => (
          <span key={m} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '5px 8px', fontSize: 14 }}><LetterPfp name={m} size={24} />{m}</span>
        ))}
      </span>
    </>
  );
}
