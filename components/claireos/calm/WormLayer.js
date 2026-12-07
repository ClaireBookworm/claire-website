import { useEffect, useRef, useState } from 'react';
import s from './calm.module.css';
import { WormShape, drawWorm, useWormRefs } from './Worm';

// Your cursor gets a worm; your clicks leave ripples and fading footprints.
//
// Other visitors: real multiplayer needs a realtime backend (PartyKit,
// Liveblocks, Supabase Realtime…). Until one is wired in, nobody else is shown —
// except with ?worms=demo in the URL, which simulates three visitors for
// previewing the look. Never ship the demo as if it were real people.

const SEG = 9;
const N = 10;
const DEMO = [
  { name: 'tokyo', color: '#5ce6b5' },
  { name: 'nyc', color: '#7fb4ff' },
  { name: 'berlin', color: '#ff8ad1' },
];

function follow(pts) {
  for (let k = 1; k < pts.length; k++) {
    const a = pts[k - 1];
    const b = pts[k];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const d = Math.hypot(dx, dy) || 1;
    if (d > SEG) {
      b.x = a.x + (dx / d) * SEG;
      b.y = a.y + (dy / d) * SEG;
    }
  }
}

export default function WormLayer({ active, color, label, demo, getSpots, showWorm = true }) {
  const mine = useWormRefs();
  const o0 = useWormRefs();
  const o1 = useWormRefs();
  const o2 = useWormRefs();
  const otherRefs = [o0, o1, o2];
  const tagRef = useRef(null);
  const otherTags = [useRef(null), useRef(null), useRef(null)];
  const me = useRef({ pts: [], tx: 0, ty: 0, seen: false });
  const others = useRef([]);
  const [ripples, setRipples] = useState([]);
  const nextId = useRef(1);

  const addRipple = (x, y, c) => {
    const id = nextId.current++;
    setRipples((r) => [...r.slice(-40), { id, x, y, c }]);
    setTimeout(() => setRipples((r) => r.filter((q) => q.id !== id)), 14500);
  };

  useEffect(() => {
    if (!active) return undefined;
    const onMove = (e) => {
      me.current.tx = e.clientX;
      me.current.ty = e.clientY;
      if (!me.current.seen) {
        me.current.seen = true;
        me.current.pts = Array.from({ length: N }, (_, k) => ({ x: e.clientX - k * SEG, y: e.clientY }));
      }
    };
    const onDown = (e) => addRipple(e.clientX, e.clientY, color);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [active, color]);

  useEffect(() => {
    if (!active) return undefined;
    if (demo) {
      others.current = DEMO.map((d, i) => {
        const x = 200 + i * 300;
        const y = window.innerHeight - 160;
        return { ...d, pts: Array.from({ length: N }, (_, k) => ({ x: x - k * SEG, y })), tx: x, ty: y, wait: 0 };
      });
    } else {
      others.current = [];
    }
    let raf;
    let t = 0;
    const frame = () => {
      t += 1;
      const m = me.current;
      if (m.seen) {
        const h = m.pts[0];
        // head trails slightly behind the real cursor so the pointer stays visible
        h.x += (m.tx + 10 - h.x) * 0.3;
        h.y += (m.ty + 14 - h.y) * 0.3;
        follow(m.pts);
        drawWorm(mine, m.pts);
        if (tagRef.current) {
          tagRef.current.style.transform = `translate(${h.x + 14}px, ${h.y + 10}px)`;
          tagRef.current.style.opacity = '1';
        }
      }
      others.current.forEach((w, i) => {
        const h = w.pts[0];
        const dx = w.tx - h.x;
        const dy = w.ty - h.y;
        const d = Math.hypot(dx, dy);
        if (d > 4) {
          const wob = Math.sin(t * 0.18 + i) * 0.7;
          h.x += (dx / d) * 2.2 + (-dy / d) * wob;
          h.y += (dy / d) * 2.2 + (dx / d) * wob;
        } else if (++w.wait > 70 + Math.random() * 90) {
          w.wait = 0;
          if (Math.random() < 0.6) addRipple(h.x, h.y, w.color);
          const spots = (getSpots && getSpots()) || [];
          const sp = spots.length ? spots[Math.floor(Math.random() * spots.length)] : { x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight };
          w.tx = sp.x + (Math.random() - 0.5) * 40;
          w.ty = sp.y + (Math.random() - 0.5) * 20;
        }
        follow(w.pts);
        drawWorm(otherRefs[i], w.pts);
        const tag = otherTags[i].current;
        if (tag) tag.style.transform = `translate(${h.x + 14}px, ${h.y + 10}px)`;
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [active, demo]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!active) return null;
  return (
    <div className={s.wormLayer} aria-hidden="true">
      {ripples.map((r) => (
        <span key={`p${r.id}`} className={s.print} style={{ left: r.x, top: r.y, '--c': r.c }} />
      ))}
      {ripples.map((r) => (
        <span key={`r${r.id}`} className={s.ripple} style={{ left: r.x, top: r.y, '--c': r.c }} />
      ))}
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        {demo ? DEMO.map((d, i) => <WormShape key={d.name} refs={otherRefs[i]} color={d.color} width={12} />) : null}
        {showWorm ? <WormShape refs={mine} color={color} width={13} /> : null}
      </svg>
      {demo ? DEMO.map((d, i) => (
        <span key={d.name} ref={otherTags[i]} className={s.tag} style={{ background: d.color }}>{d.name}</span>
      )) : null}
      {label && showWorm ? (
        <span ref={tagRef} className={s.tag} style={{ background: color, opacity: 0 }}>{label}</span>
      ) : null}
    </div>
  );
}
