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

export function PixelIcon({ id, size = 32 }) {
  const ic = PIXEL_ICONS[id];
  if (!ic) return null;
  const rects = [];
  ic.map.forEach((row, y) => {
    for (let x = 0; x < 16; x++) {
      const c = row[x];
      const fill = c && ic.pal[c];
      if (fill) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={fill} />);
    }
  });
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block', imageRendering: 'pixelated' }}>
      {rects}
    </svg>
  );
}
