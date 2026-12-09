import { useEffect, useRef, useState } from 'react';
import s from './calm.module.css';
import { WormShape, drawWorm, useWormRefs } from './Worm';

// With the worm cursor on (View → Worm Cursor), your cursor gets a worm and
// your clicks leave ripples. Off by default. Nobody else's worm is shown: there
// is no multiplayer, and no location lookup.

const SEG = 9;
const N = 10;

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

export default function WormLayer({ active, color, showWorm }) {
  const mine = useWormRefs();
  const me = useRef({ pts: [], tx: 0, ty: 0, seen: false });
  const [ripples, setRipples] = useState([]);
  const nextId = useRef(1);
  const on = active && showWorm;

  useEffect(() => {
    if (!on) return undefined;
    const onMove = (e) => {
      me.current.tx = e.clientX;
      me.current.ty = e.clientY;
      if (!me.current.seen) {
        me.current.seen = true;
        me.current.pts = Array.from({ length: N }, (_, k) => ({ x: e.clientX - k * SEG, y: e.clientY }));
      }
    };
    const onDown = (e) => {
      const id = nextId.current++;
      setRipples((r) => [...r.slice(-40), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setRipples((r) => r.filter((q) => q.id !== id)), 14500);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onDown);
    let raf;
    const frame = () => {
      const m = me.current;
      if (m.seen) {
        const h = m.pts[0];
        // head trails slightly behind the real cursor so the pointer stays visible
        h.x += (m.tx + 10 - h.x) * 0.3;
        h.y += (m.ty + 14 - h.y) * 0.3;
        follow(m.pts);
        drawWorm(mine, m.pts);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      cancelAnimationFrame(raf);
    };
  }, [on]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!on) return null;
  return (
    <div className={s.wormLayer} aria-hidden="true">
      {ripples.map((r) => <span key={`p${r.id}`} className={s.print} style={{ left: r.x, top: r.y, '--c': color }} />)}
      {ripples.map((r) => <span key={`r${r.id}`} className={s.ripple} style={{ left: r.x, top: r.y, '--c': color }} />)}
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <WormShape refs={mine} color={color} width={13} />
      </svg>
    </div>
  );
}
