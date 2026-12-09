// Real icons for every small control, instead of a text glyph sitting on a
// circle (text glyphs sit on the font's baseline, so they never quite center).
// All drawn on a 24×24 grid in currentColor; display:block so a flex parent
// centers them exactly.

const STROKE = {
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  close: 'M6.5 6.5l11 11M17.5 6.5l-11 11',
  left: 'M14.5 5.5L8 12l6.5 6.5',
  right: 'M9.5 5.5L16 12l-6.5 6.5',
  down: 'M5.5 9.5L12 16l6.5-6.5',
  up: 'M5.5 14.5L12 8l6.5 6.5',
  menu: 'M4.5 7h15M4.5 12h15M4.5 17h15',
  power: 'M12 3.5v8M6.6 7a7.5 7.5 0 1 0 10.8 0',
  search: 'M15.6 15.6L20.5 20.5',
  share: 'M12 3.5v11M8 7.5l4-4 4 4M8.5 10.5H5.5v10h13v-10h-3',
  arrowL: 'M19 12H5.5M11 6l-6 6 6 6',
  arrowR: 'M5 12h13.5M13 6l6 6-6 6',
  passport: 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 17.5h6M15.4 10.5a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0z',
  sun: 'M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6',
};
const FILL = {
  play: 'M8 5.2v13.6a.6.6 0 0 0 .92.5l10.6-6.8a.6.6 0 0 0 0-1L8.92 4.7A.6.6 0 0 0 8 5.2z',
  pause: 'M6.5 4.5h3.6v15H6.5zM13.9 4.5h3.6v15h-3.6z',
  heart: 'M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.3 0 5.6 3.1 4.4 6.6-1.7 4.8-9.2 9.4-9.2 9.4z',
  moon: 'M20 14.6A8.5 8.5 0 0 1 9.4 4a8.5 8.5 0 1 0 10.6 10.6z',
  pin: 'M12 22s-7-6.6-7-12.2A7 7 0 0 1 19 9.8C19 15.4 12 22 12 22zm0-9.4a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6z',
  plane: 'M21 15.6v-1.9l-7.6-4.8V3.8a1.4 1.4 0 0 0-2.8 0v5.1L3 13.7v1.9l7.6-2.4v5.1l-2 1.5v1.4l3.4-1 3.4 1v-1.4l-2-1.5v-5.1z',
  expand: 'M6 6h7.5L6 13.5zM18 18h-7.5L18 10.5z',
};

export function Ico({ name, size = 16, weight = 2.2, style }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: 'false', style: { display: 'block', flex: 'none', ...style } };
  if (FILL[name]) return <svg {...common} fill="currentColor" fillRule="evenodd"><path d={FILL[name]} /></svg>;
  return (
    <svg {...common} fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round">
      {name === 'search' ? <circle cx="10.5" cy="10.5" r="6.2" /> : null}
      {name === 'sun' ? <circle cx="12" cy="12" r="4.2" /> : null}
      <path d={STROKE[name]} />
    </svg>
  );
}
