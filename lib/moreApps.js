// Content for the "more apps" page (phone page 2 / desktop launchpad).
// Anything drafted from Claire's accounts stays behind SHOW_DRAFTS until she
// approves the exact text.
export const SHOW_DRAFTS = false;

export const FILMS = {
  top: [
    { title: 'A Silent Voice', year: 2016, c: ['#7ec8ff', '#2f5bff'] },
    { title: 'Everything Everywhere All at Once', year: 2022, c: ['#ffb3c7', '#7a3cff'] },
    { title: 'Spider-Man: Across the Spider-Verse', year: 2023, c: ['#ff6ec7', '#1b1630'] },
    { title: 'Resurrection', year: 2025, by: 'Bi Gan', c: ['#ffd27a', '#8a2b2b'] },
  ],
  mentions: [
    'Paprika', 'The Secret Life of Walter Mitty', 'Sinners', 'The Brutalist', 'Stalker',
    'Kinds of Kindness', 'Challengers', 'Synecdoche, New York', 'The Dark Knight',
    'tick, tick... BOOM!', 'Weathering with You', 'Pride & Prejudice (2005)',
  ],
};

export const BELI = {
  invite: 'https://beliapp.co/Fi3HUqgPrPb?utm_source=in__s',
  user: 'clairebookworm',
};

// Claire's top restaurants, best first; scores run 10.0 → 8.0 in her order
export const RESTAURANTS = [
  { name: 'Life Alive Organic Cafe', where: 'Kendall Square', city: 'boston', score: '10.0' },
  { name: 'Arsicault Bakery', where: 'Mission Bay', city: 'sf', score: '9.9' },
  { name: 'Café International', where: 'Lower Haight', city: 'sf', score: '9.7' },
  { name: 'Garden Creamery', where: 'Mission', city: 'sf', score: '9.6' },
  { name: 'Four Kings', where: 'Chinatown', city: 'sf', score: '9.4' },
  { name: 'Soothr', where: 'East Village', city: 'nyc', score: '9.3' },
  { name: 'Mala Restaurant', where: 'Allston', city: 'boston', score: '9.1' },
  { name: 'SUMIAO Hunan Kitchen', where: 'East Cambridge', city: 'boston', score: '9.0' },
  { name: 'Mensho Tokyo', where: 'Lower Nob Hill', city: 'sf', score: '8.9' },
  { name: 'Veggie Galaxy', where: 'Cambridge', city: 'boston', score: '8.7' },
  { name: 'Lanner Noodles & Bar', where: 'Cambridge', city: 'boston', score: '8.6' },
  { name: 'Hedge Coffee', where: 'Mission', city: 'sf', score: '8.4' },
  { name: 'The Bebop', where: 'Fenway', city: 'boston', score: '8.3' },
  { name: 'Acquerello', where: 'Nob Hill', city: 'sf', score: '8.1' },
  { name: 'Noor Indian Fusion', where: "Poets' Corner, Berkeley", city: 'sf', score: '8.0' },
];

// ---- drafts (hidden until approved) ----
export const CALENDAR = {
  label: 'last week',
  days: [
    { d: 'mon', items: [{ t: 'all day', what: '🎂 remind self: birthday text (andover era)', c: '#ffd23f' }] },
    { d: 'tue', items: [{ t: '6:30p', what: 'dinner party in the mission', c: '#ff8a3d' }] },
    { d: 'wed', items: [{ t: 'all day', what: '[HOLD] hackathon w/ a friend', c: '#40d39c' }, { t: '2p', what: '1:1 (no agenda, no notes, vibes)', c: '#b9a6ff' }] },
    { d: 'thu', items: [{ t: 'all day', what: '[HOLD] hackathon, day 2', c: '#40d39c' }, { t: '7:30p', what: 'tycho dj set', c: '#ff6ec7' }] },
    { d: 'fri', items: [{ t: 'all day', what: '[HOLD] hackathon, day 3', c: '#40d39c' }, { t: '10a', what: 'neurotech seminar: “neurotechnology the proper way”', c: '#4fb3ff' }] },
    { d: 'sat', items: [{ t: '4p', what: 'reminder to accept beans luma registrants (recurring since 2024. who is beans)', c: '#c9c4d6' }] },
    { d: 'sun', items: [{ t: '11:30a', what: 'writing session w/ my old lab', c: '#4fb3ff' }] },
  ],
};

export const CLAUDE_QS = [
  { q: 'summarize dune part one and two', a: 'boy with prophetic dreams moves to a desert planet, survives a coup, joins the fremen, and slowly becomes the thing he was afraid of.' },
  { q: 'explain this ultrasound physics paper', a: 'sound converges on a spot deep in the brain. the skull bends and blurs the focus, so most of the paper is about correcting for the skull.' },
  { q: 'help me answer these texts', a: 'ok. starting with the one from nine days ago.' },
  { q: 'critique these neuro-ai safety proposals', a: 'the strongest one names a result you could get in year one that would prove it wrong. the rest need one.' },
  { q: 'mapo tofu recipe', a: 'soft tofu, ground pork, doubanjiang, fermented black beans, chili oil, a lot of sichuan peppercorn. the peppercorn is not optional.' },
];

// route + month only; no airlines, seats or confirmation codes
export const AIRPORTS = {
  SFO: [-122.38, 37.62], AUS: [-97.67, 30.19], SLC: [-111.98, 40.79], IAH: [-95.34, 29.98],
  BOS: [-71.0, 42.36], OGG: [-156.43, 20.9], KEF: [-22.6, 63.99], STN: [0.24, 51.88],
  EDI: [-3.37, 55.95], EWR: [-74.17, 40.69], LAS: [-115.15, 36.08], SAN: [-117.19, 32.73],
  TPE: [121.23, 25.08],
};
// each trip is a path of airports flown in order
export const TRIPS = [
  { path: ['SFO', 'AUS', 'SFO'], when: 'oct 2026', what: 'austin' },
  { path: ['SFO', 'OGG'], when: 'may 2026', what: 'maui' },
  { path: ['SLC', 'IAH', 'AUS'], when: 'may 2026', what: 'utah → austin' },
  { path: ['BOS', 'KEF', 'BOS'], when: 'mar 2026', what: 'iceland' },
  { path: ['SFO', 'TPE', 'SFO'], when: 'jan 2026', what: 'taiwan' },
  { path: ['STN', 'EDI'], when: 'aug 2025', what: 'edinburgh' },
  { path: ['EWR', 'LAS', 'SAN'], when: 'jun 2025', what: 'new jersey → san diego' },
  { path: ['BOS', 'SFO'], when: 'feb 2023', what: 'boston → sf' },
];

export const LINKS_MORE = {
  substack: 'https://clairebookworm.substack.com',
  instagram: null, // waiting on the handle
};
