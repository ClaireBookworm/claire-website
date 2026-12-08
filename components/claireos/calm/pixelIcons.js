// 16×16 pixel-art app icons. Each map is 16 strings of 16 chars; each char is
// a palette key ('.' = transparent). Rendered as crisp SVG rects at any size.

const K = '#2a1630'; // outline
const W = '#ffffff';

export const PIXEL_ICONS = {
  about: {
    bg: 'linear-gradient(160deg,#fff6c2,#ffc7de)',
    pal: { k: K, y: '#ffd23f', Y: '#f5b70a', p: '#ff8ab3', w: W },
    map: [
      '................',
      '.....kkkkkk.....',
      '...kkyyyyyykk...',
      '..kyyyyyyyyyyk..',
      '..kywwyyyywwyk..',
      '.kyykkyyyykkyyk.',
      '.kyykkyyyykkyyk.',
      '.kyyyyyyyyyyyyk.',
      '.kppyyyyyyyyppk.',
      '.kyyykyyyykyyYk.',
      '..kyyykkkkyyYk..',
      '..kYyyyyyyyYYk..',
      '...kkYYYYYYkk...',
      '.....kkkkkk.....',
      '................',
      '................',
    ],
  },
  projects: {
    bg: 'linear-gradient(160deg,#c9f7e4,#9fd8ff)',
    pal: { k: K, F: '#2f7fd8', f: '#69b8ff', l: '#a9dcff', y: '#ffd23f', o: '#ff9f43' },
    map: [
      '................',
      '..kkkkk.........',
      '.kFFFFFk........',
      '.kFFFFFFkkkkkkk.',
      '.kFFFFFFFFFFFFk.',
      '.kkkkkkkkkkkkkk.',
      '.kllllllllllllk.',
      '.kffffffffyfffk.',
      '.kfffffffyyyffk.',
      '.kffffffyyoyyfk.',
      '.kfffffffyyyffk.',
      '.kffffffyyfyyfk.',
      '.kffffffffffffk.',
      '.kffffffffffffk.',
      '..kkkkkkkkkkkk..',
      '................',
    ],
  },
  writing: {
    // a cold brew, obviously
    bg: 'linear-gradient(160deg,#ffe2c4,#ffb59a)',
    pal: { k: K, w: W, r: '#ff5d8f', c: '#7a4528', C: '#a8673d', i: '#cfeeff', g: '#e9f6ff' },
    map: [
      '..........kk....',
      '.........krk....',
      '........krk.....',
      '..kkkkkkrkkkkk..',
      '..kwwwwwrwwwwk..',
      '..kkkkkkrkkkkk..',
      '...kggggrgggk...',
      '...kCCCiriiCk...',
      '...kCiiCrCiik...',
      '...kCiiCrCCCk...',
      '...kccccrcick...',
      '...kcccccccck...',
      '...kccwwwwcck...',
      '...kcccccccck...',
      '....kkkkkkkk....',
      '................',
    ],
  },
  radio: {
    bg: 'linear-gradient(160deg,#ffd0ec,#c9b6ff)',
    pal: { k: K, p: '#ff6ec7', P: '#d94aa6', d: '#2a2440', g: '#9cf0c8', w: W, y: '#ffd23f' },
    map: [
      '................',
      '....kkkkkkkk....',
      '....k......k....',
      '.kkkkkkkkkkkkkk.',
      '.kppppppppppppk.',
      '.kpkkkpwwpkkkpk.',
      '.kkdddkwwkdddkk.',
      'kpkdwdkggkdwdkpk',
      'kpkdddkggkdddkpk',
      '.kpkkkpyypkkkpk.',
      '.kppppppppppppk.',
      '.kPPPPPPPPPPPPk.',
      '.kkkkkkkkkkkkkk.',
      '..kk........kk..',
      '................',
      '................',
    ],
  },
  recs: {
    bg: 'linear-gradient(160deg,#fff3b0,#ffcf8a)',
    pal: { k: K, b: '#2f5bff', g: '#5ce6b5', p: '#ff6f91', y: '#ffd23f', w: W, o: '#ff9f43' },
    map: [
      '................',
      '.......y........',
      '......yyy.......',
      '.......y........',
      '..kkkkkkkkkkkk..',
      '..kppppppppwpk..',
      '..kkkkkkkkkkkk..',
      '.kkkkkkkkkkkkk..',
      '.kbbbbbbbbbwbk..',
      '.kkkkkkkkkkkkk..',
      '...kkkkkkkkkkkk.',
      '...kgggggggggwk.',
      '...kkkkkkkkkkkk.',
      '..kkkkkkkkkkkk..',
      '..koooooooowok..',
      '..kkkkkkkkkkkk..',
    ],
  },
  notes: {
    bg: 'linear-gradient(160deg,#e6dcff,#b9a6ff)',
    pal: { k: K, y: '#fff59a', Y: '#e8d860', l: '#c9b56a', r: '#ff5d8f', R: '#c2185b' },
    map: [
      '.......rr.......',
      '......rRRr......',
      '..kkkkkrrkkkkk..',
      '..kyyyyyyyyyyk..',
      '..kyyyyyyyyyyk..',
      '..kyllllllllyk..',
      '..kyyyyyyyyyyk..',
      '..kyllllllllyk..',
      '..kyyyyyyyyyyk..',
      '..kylllllllyyk..',
      '..kyyyyyyyyyyk..',
      '..kylllllyyYYk..',
      '..kyyyyyyyYkk...',
      '..kyyyyyyyYk....',
      '..kkkkkkkkkk....',
      '................',
    ],
  },
  terminal: {
    bg: 'linear-gradient(160deg,#3a3358,#1b1630)',
    pal: { k: '#0c0a14', s: '#c9c2e6', S: '#8f88b0', d: '#120e1f', g: '#5ce6b5', p: '#ff6ec7' },
    map: [
      '................',
      '.kkkkkkkkkkkkkk.',
      '.kssssssssssssk.',
      '.ksddddddddddsk.',
      '.ksdgddddddddsk.',
      '.ksddgdddddddsk.',
      '.ksdddgddddddsk.',
      '.ksddgdddggggsk.',
      '.ksdgddddddddsk.',
      '.ksddddddddddsk.',
      '.kssssssssspssk.',
      '.kkkkkkkkkkkkkk.',
      '......kSSk......',
      '....kkSSSSkk....',
      '....kkkkkkkk....',
      '................',
    ],
  },
  contact: {
    bg: 'linear-gradient(160deg,#ffffff,#d9ecff)',
    pal: { k: K, w: W, g: '#e4e9f7', r: '#ff5d8f', R: '#ff9fbf' },
    map: [
      '................',
      '................',
      '.kkkkkkkkkkkkkk.',
      '.kkwwwwwwwwwwkk.',
      '.kwkwwwwwwwwkwk.',
      '.kwwkwwwwwwkwwk.',
      '.kwwwkwrrwkwwwk.',
      '.kwwwwkrrkwwwwk.',
      '.kwwwkrRRrkwwwk.',
      '.kwwkwrrrrwkwwk.',
      '.kwkwwwrrwwwkwk.',
      '.kkgggggggggggk.',
      '.kkkkkkkkkkkkkk.',
      '................',
      '................',
      '................',
    ],
  },
};

// photos: a little polaroid of a sunset over hills
PIXEL_ICONS.photos = {
  bg: 'linear-gradient(160deg,#ffe0f0,#ffb3c7)',
  pal: { k: '#2a1630', w: '#ffffff', g: '#e9e4f2', s: '#ffb36b', y: '#ffd23f', p: '#ff6f91', b: '#7fb4ff', h: '#5ce6b5', H: '#2fa37a' },
  map: [
    '................',
    '..kkkkkkkkkkkk..',
    '..kwwwwwwwwwwk..',
    '..kwbbbbbbbbwk..',
    '..kwbbbbyybbwk..',
    '..kwbbbyyyybwk..',
    '..kwssyyyysswk..',
    '..kwppppppppwk..',
    '..kwhhpphhppwk..',
    '..kwHhhhHhhhwk..',
    '..kwHHHHHHHHwk..',
    '..kwwwwwwwwwwk..',
    '..kwwwwwwwwwwk..',
    '..kwgggggwwwwk..',
    '..kkkkkkkkkkkk..',
    '................',
  ],
};

// htmaa: a milled copper board with a chip — how to make (almost) anything
PIXEL_ICONS.htmaa = {
  bg: 'linear-gradient(160deg,#dcfbea,#8fe3c0)',
  pal: { k: '#2a1630', c: '#e3955a', C: '#a9561f', g: '#ffd23f', b: '#2b2540', w: '#e9e4f2', s: '#c9c4d6' },
  map: [
    '................',
    '.kkkkkkkkkkkkkk.',
    '.kgccccccccccgk.',
    '.kcccccccccccck.',
    '.kcccscscsCCCck.',
    '.kcccbbbbbbcCck.',
    '.kcccbwbbbbcCck.',
    '.kCCCbbbbbbCCgk.',
    '.kcccbbbbbbccck.',
    '.kcccbbbbbbccck.',
    '.kcccscscscccck.',
    '.kcccccCcccccck.',
    '.kcccccCCCCCgck.',
    '.kgccccccccccgk.',
    '.kkkkkkkkkkkkkk.',
    '................',
  ],
};

// the 'more apps' page: calendar, claude, films, beli, flights, polytopia, vault, rides, substack, instagram
PIXEL_ICONS.calendar = {
  bg: 'linear-gradient(160deg,#ffffff,#ffe1e1)',
  pal: {"k": "#2a1630", "r": "#ff5a5f", "w": "#ffffff", "g": "#d8d2e6", "t": "#ff5a5f"},
  map: [
    '................',
    '.kkkkkkkkkkkkkk.',
    '.krrrrrrrrrrrrk.',
    '.krrwrrrrrrwrrk.',
    '.kkkkkkkkkkkkkk.',
    '.kwwwwwwwwwwwwk.',
    '.kwgwgwgwgwgwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kwgwgwtwgwgwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kwgwgwgwgwgwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kwgwgwwwwwwwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kkkkkkkkkkkkkk.',
    '................',
  ],
};
PIXEL_ICONS.claudeapp = {
  bg: 'linear-gradient(160deg,#fff1e6,#ffc9a3)',
  pal: {"k": "#2a1630", "o": "#e8794a", "w": "#fffaf5", "d": "#2a1630"},
  map: [
    '................',
    '..kkkkkkkkkkkk..',
    '.kwwwwwwwwwwwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kwwdwwdwwdwwwk.',
    '.kwwdwwdwwdwwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kwwwwwwwwwwwwk.',
    '..kkkkwkkkkkkk..',
    '.....kwk........',
    '.....kk.........',
    '..........oo....',
    '.........oooo...',
    '..........oo....',
    '................',
  ],
};
PIXEL_ICONS.films = {
  bg: 'linear-gradient(160deg,#3b3550,#1b1630)',
  pal: {"k": "#0d0a16", "f": "#e9e4f2", "a": "#ff8a3d", "b": "#40d39c", "c": "#4fb3ff"},
  map: [
    '................',
    '.kkkkkkkkkkkkkk.',
    '.kfkfkfkfkfkfkk.',
    '.kkkkkkkkkkkkkk.',
    '.kaaaakbbbbkcck.',
    '.kaaaakbbbbkcck.',
    '.kaaaakbbbbkcck.',
    '.kaaaakbbbbkcck.',
    '.kaaaakbbbbkcck.',
    '.kaaaakbbbbkcck.',
    '.kkkkkkkkkkkkkk.',
    '.kfkfkfkfkfkfkk.',
    '.kkkkkkkkkkkkkk.',
    '................',
    '................',
    '................',
  ],
};
PIXEL_ICONS.beli = {
  bg: 'linear-gradient(160deg,#2f8d96,#155a62)',
  pal: {"k": "#2a1630", "w": "#ffffff", "s": "#c9c4d6", "r": "#ff6b6b", "g": "#40c07a"},
  map: [
    '................',
    '..s..........s..',
    '..s.s..kkkk..s..',
    '..sss.kwwwwk.s..',
    '..sss.kwrgwk.ss.',
    '...s.kwwrrwwk.s.',
    '...s.kwgrrgwk.s.',
    '...s.kwwrrwwk.s.',
    '...s..kwwwwk..s.',
    '...s...kkkk...s.',
    '...s..........s.',
    '...s..........s.',
    '...s..........s.',
    '...s..........s.',
    '................',
    '................',
  ],
};
PIXEL_ICONS.flights = {
  bg: 'linear-gradient(160deg,#4f8dff,#1c3fa8)',
  pal: {"k": "#2a1630", "w": "#ffffff", "b": "#2f5bff"},
  map: [
    '................',
    '.......kk.......',
    '......kwwk......',
    '......kwwk......',
    '......kwwk......',
    '...kkkkwwkkkk...',
    '.kkwwwwwwwwwwkk.',
    '.kbbbbbwwbbbbbk.',
    '..kkkkkwwkkkkk..',
    '......kwwk......',
    '......kwwk......',
    '.....kkwwkk.....',
    '....kwwwwwwk....',
    '.....kkkkkk.....',
    '................',
    '................',
  ],
};
PIXEL_ICONS.polytopia = {
  bg: 'linear-gradient(160deg,#cfe0ff,#8fa8f0)',
  pal: {"k": "#2a1630", "s": "#f5c86b", "S": "#d99a3c", "g": "#3fae6a", "t": "#8a5a2b", "w": "#ffffff"},
  map: [
    '................',
    '.......gg.......',
    '......gggg......',
    '.....gg.tgg.....',
    '.........t......',
    '.........t......',
    '.......kkkk.....',
    '.....kkwwwwkk...',
    '...kkssssssskk..',
    '.kksssSSSsssssk.',
    '.kssSSSSSSssssk.',
    '..kkssssssSSkk..',
    '....kkssssskk...',
    '......kkkkk.....',
    '................',
    '................',
  ],
};
PIXEL_ICONS.vault = {
  bg: 'linear-gradient(160deg,#e6e8ef,#9aa3b8)',
  pal: {"k": "#2a1630", "m": "#5b6178", "l": "#7d849c", "y": "#ffd23f", "d": "#2a1630"},
  map: [
    '................',
    '.kkkkkkkkkkkkkk.',
    '.kmmmmmmmmmmmmk.',
    '.kmllllllllllmk.',
    '.kmlllkkkkllmmk.',
    '.kmllkyyyykllmk.',
    '.kmllkydyykllmk.',
    '.kmllkyddykllmk.',
    '.kmllkyyyykllmk.',
    '.kmlllkkkkllmmk.',
    '.kmllllllllllmk.',
    '.kmmmmmmmmmmmmk.',
    '.kkkkkkkkkkkkkk.',
    '..kk........kk..',
    '................',
    '................',
  ],
};
PIXEL_ICONS.rides = {
  bg: 'linear-gradient(160deg,#ffe0f3,#ff8fcf)',
  pal: {"k": "#2a1630", "p": "#7a3cff", "w": "#cfe8ff", "d": "#2a1630", "y": "#ffd23f"},
  map: [
    '................',
    '................',
    '................',
    '.....kkkkkk.....',
    '....kpwwwwpk....',
    '...kppwwwwppk...',
    '.kkpppppppppkk..',
    '.kypppppppppyk..',
    '.kppppppppppppk.',
    '.kpkkppppppkkpk.',
    '.kkdddkkkkdddkk.',
    '...ddd....ddd...',
    '................',
    '................',
    '................',
    '................',
  ],
};
PIXEL_ICONS.substack = {
  bg: 'linear-gradient(160deg,#fff1e6,#ffb27a)',
  pal: {"k": "#2a1630", "w": "#ffffff", "o": "#ff6719", "g": "#c9c4d6"},
  map: [
    '................',
    '..kkkkkkkkkkkk..',
    '..kwwwwwwwwwwk..',
    '..kwoooooooowk..',
    '..kwwwwwwwwwwk..',
    '..kwgggggggwwk..',
    '..kwwwwwwwwwwk..',
    '..kwggggggggwk..',
    '..kwwwwwwwwwwk..',
    '..kwgggggwwwwk..',
    '..kwwwwwwwwwwk..',
    '..kwggggggggwk..',
    '..kwwwwwwwwwwk..',
    '..kkkkkkkkkkkk..',
    '................',
    '................',
  ],
};
PIXEL_ICONS.instagram = {
  bg: 'linear-gradient(160deg,#ffe8f1,#ffb3c7)',
  pal: {"k": "#2a1630", "w": "#ffffff", "g": "#e9e4f2", "d": "#2a1630", "r": "#ff5a8a"},
  map: [
    '................',
    '................',
    '.....kkkk.......',
    '..kkkwwwwkkkkk..',
    '.kggggggggggggk.',
    '.kggkkkkkkggrgk.',
    '.kgkwwwwwwkgggk.',
    '.kgkwddddwkgggk.',
    '.kgkwddddwkgggk.',
    '.kgkwwwwwwkgggk.',
    '.kggkkkkkkggggk.',
    '.kggggggggggggk.',
    '..kkkkkkkkkkkk..',
    '................',
    '................',
    '................',
  ],
};

PIXEL_ICONS.trash = {
  bg: '#16224a',
  pal: {"k": "#2a1630", "w": "#e9edf5", "g": "#9aa6c0", "m": "#c9d1e3"},
  map: [
    '................',
    '......kkkk......',
    '.....kwwwwk.....',
    '..kkkkkkkkkkkk..',
    '..kwwwwwwwwwwk..',
    '..kkkkkkkkkkkk..',
    '...kmgmmgmmgmk..',
    '...kmgmmgmmgmk..',
    '...kmgmmgmmgmk..',
    '...kmgmmgmmgmk..',
    '...kmgmmgmmgmk..',
    '...kmgmmgmmgmk..',
    '....kgmmgmmgk...',
    '....kmmmmmmmk...',
    '....kkkkkkkkk...',
    '................',
  ],
};
PIXEL_ICONS.downloads = {
  bg: '#16224a',
  pal: {"k": "#2a1630", "y": "#7fb4ff", "b": "#4f86e8", "w": "#ffffff"},
  map: [
    '................',
    '.kkkkk..........',
    '.kyyyykkkkkkkk..',
    '.kyyyyyyyyyyyyk.',
    '.kkkkkkkkkkkkkk.',
    '.kbbbbbbbbbbbbk.',
    '.kbbbbbwwbbbbbk.',
    '.kbbbbbwwbbbbbk.',
    '.kbbbbbwwbbbbbk.',
    '.kbbbwwwwwwbbbk.',
    '.kbbbbwwwwbbbbk.',
    '.kbbbbbwwbbbbbk.',
    '.kbbbbbbbbbbbbk.',
    '.kkkkkkkkkkkkkk.',
    '................',
    '................',
  ],
};
PIXEL_ICONS.safari = {
  bg: '#16224a',
  pal: {"k": "#2a1630", "b": "#4fb3ff", "w": "#ffffff", "r": "#ff5a5f", "g": "#cfe8ff"},
  map: [
    '................',
    '.....kkkkkk.....',
    '...kkbbwbbbkk...',
    '..kbbbbbbbbbbk..',
    '..kbbbbbbbbrbk..',
    '.kbwbbbbbbrrbbk.',
    '.kbbbbbbbrrrbbk.',
    '.kbbbbbbrrrbbbk.',
    '.kwbbbbwgwbbbwk.',
    '.kbbbbgggbbbbbk.',
    '.kbbbbggbbbbbbk.',
    '..kbbggbbbbbbk..',
    '..kbbgbbbbbbbk..',
    '...kkbbbbwbkk...',
    '.....kkkkkk.....',
    '................',
  ],
};

// night palette: every sprite is redrawn in one pastel accent picked from its
// own dominant hue, so the icons keep their identity on the uniform navy tiles
export const NIGHT = { navy: '#0b1530', tile: '#16224a', ink: '#dfe6ff' };
export const ACCENTS = ['#ffb38a', '#ff8fb8', '#7fe0c0', '#ffd27a', '#b9a6ff', '#8fc8ff'];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (m) => (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255;
function hue(m) {
  const [r, g, b] = m.map((v) => v / 255);
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  if (mx - mn < 0.08) return null;
  let h;
  if (mx === r) h = ((g - b) / (mx - mn)) % 6;
  else if (mx === g) h = (b - r) / (mx - mn) + 2;
  else h = (r - g) / (mx - mn) + 4;
  return (h * 60 + 360) % 360;
}
const ACC_H = ACCENTS.map((a) => hue(rgb(a)));
export function snapAccent(color) {
  const h = color ? hue(rgb(color)) : null;
  if (h == null) return ACCENTS[5];
  let best = 0;
  let bd = 999;
  ACC_H.forEach((a, i) => { const d = Math.min(Math.abs(a - h), 360 - Math.abs(a - h)); if (d < bd) { bd = d; best = i; } });
  return ACCENTS[best];
}
const mix = (a, b, t) => '#' + rgb(a).map((v, i) => Math.round(v * (1 - t) + rgb(b)[i] * t).toString(16).padStart(2, '0')).join('');
const toned = {};
function nightPal(id) {
  if (toned[id]) return toned[id];
  const ic = PIXEL_ICONS[id];
  const count = {};
  ic.map.forEach((row) => { for (const c of row) { const f = ic.pal[c]; if (!f) continue; const m = rgb(f); const l = lum(m); if (hue(m) != null && l > 0.3 && l < 0.9) count[f] = (count[f] || 0) + 1; } });
  const top = Object.entries(count).sort((a, b) => b[1] - a[1])[0];
  const acc = snapAccent(top ? top[0] : null);
  const lite = mix(acc, '#ffffff', 0.55);
  const deep = mix(acc, NIGHT.tile, 0.5);
  const pal = {};
  Object.entries(ic.pal).forEach(([c, f]) => { const l = lum(rgb(f)); pal[c] = l < 0.3 ? acc : l < 0.72 ? deep : lite; });
  toned[id] = { pal, acc };
  return toned[id];
}
export const accentOf = (id) => (PIXEL_ICONS[id] ? nightPal(id).acc : ACCENTS[5]);

export function PixelIcon({ id, size = 32, original = false }) {
  const ic = PIXEL_ICONS[id];
  if (!ic) return null;
  const pal = original ? ic.pal : nightPal(id).pal;
  const rects = [];
  ic.map.forEach((row, y) => {
    for (let x = 0; x < 16; x++) {
      const c = row[x];
      const fill = c && pal[c];
      if (fill) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={fill} />);
    }
  });
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block', imageRendering: 'pixelated' }}>
      {rects}
    </svg>
  );
}
