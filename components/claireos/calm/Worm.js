import { useEffect, useRef } from 'react';

// The new worm: one smooth body (no stacked circles), a soft rim, a little
// shine, two eyes and a blush. Drawn imperatively so it can follow the
// cursor at 60fps without re-rendering React.

export const WORM_COLORS = ['#ff9f43', '#ff6f91', '#5ce6b5', '#7fb4ff', '#b9a6ff', '#ffd23f', '#ff8ad1', '#6fd6c9'];

export const randomWormColor = () => WORM_COLORS[Math.floor(Math.random() * WORM_COLORS.length)];

function shade(hex, k = 0.78) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k);
  const g = Math.round(((n >> 8) & 255) * k);
  const b = Math.round((n & 255) * k);
  return `rgb(${r},${g},${b})`;
}

// pts: head first. Smooth tail→head path through segment midpoints.
export function smoothPath(pts) {
  if (!pts || pts.length < 2) return '';
  const f = (v) => v.toFixed(1);
  const last = pts[pts.length - 1];
  let d = `M${f(last.x)} ${f(last.y)}`;
  for (let i = pts.length - 1; i > 0; i--) {
    const a = pts[i];
    const b = pts[i - 1];
    d += ` Q${f(a.x)} ${f(a.y)} ${f((a.x + b.x) / 2)} ${f((a.y + b.y) / 2)}`;
  }
  d += ` L${f(pts[0].x)} ${f(pts[0].y)}`;
  return d;
}

export function useWormRefs() {
  return { under: useRef(null), body: useRef(null), shine: useRef(null), face: useRef(null) };
}

export function WormShape({ refs, color = '#ff9f43', width = 14 }) {
  const w = width;
  return (
    <g>
      <path ref={refs.under} fill="none" stroke={shade(color)} strokeWidth={w + 3} strokeLinecap="round" strokeLinejoin="round" />
      <path ref={refs.body} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      <path ref={refs.shine} fill="none" stroke="rgba(255,255,255,.45)" strokeWidth={w * 0.26} strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${-w * 0.2})`} />
      <g ref={refs.face}>
        <ellipse cx={w * 0.14} cy={-w * 0.2} rx={w * 0.1} ry={w * 0.14} fill="#2a1630" />
        <ellipse cx={w * 0.14} cy={w * 0.2} rx={w * 0.1} ry={w * 0.14} fill="#2a1630" />
        <circle cx={w * 0.17} cy={-w * 0.24} r={w * 0.035} fill="#fff" />
        <circle cx={w * 0.17} cy={w * 0.16} r={w * 0.035} fill="#fff" />
        <ellipse cx={-w * 0.12} cy={-w * 0.34} rx={w * 0.09} ry={w * 0.05} fill="#ff6f91" opacity=".55" />
        <ellipse cx={-w * 0.12} cy={w * 0.34} rx={w * 0.09} ry={w * 0.05} fill="#ff6f91" opacity=".55" />
      </g>
    </g>
  );
}

export function drawWorm(refs, pts) {
  const d = smoothPath(pts);
  if (refs.under.current) refs.under.current.setAttribute('d', d);
  if (refs.body.current) refs.body.current.setAttribute('d', d);
  if (refs.shine.current) refs.shine.current.setAttribute('d', smoothPath(pts.slice(1, -1)));
  if (refs.face.current && pts.length > 1) {
    const h = pts[0];
    const n = pts[1];
    const ang = (Math.atan2(h.y - n.y, h.x - n.x) * 180) / Math.PI;
    refs.face.current.setAttribute('transform', `translate(${h.x.toFixed(1)} ${h.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
  }
}

// A decorative worm that wiggles in place, head to the right.
export function IdleWorm({ length = 74, width = 14, color = '#ff9f43', speed = 1 }) {
  const refs = useWormRefs();
  const h = width * 2.6;
  useEffect(() => {
    const n = 8;
    const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf;
    const frame = (t) => {
      const ph = reduce ? 0 : (t / 1000) * 5 * speed;
      const pts = [];
      for (let i = 0; i < n; i++) {
        const x = width + (length - width) * (1 - i / (n - 1));
        const y = h / 2 + Math.sin(i * 0.85 - ph) * (width * 0.32) * (0.4 + i / n);
        pts.push({ x, y });
      }
      drawWorm(refs, pts);
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [length, width, h, speed]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <svg width={length + width} height={h} viewBox={`0 0 ${length + width} ${h}`} aria-hidden="true" style={{ overflow: 'visible', display: 'block' }}>
      <WormShape refs={refs} color={color} width={width} />
    </svg>
  );
}
