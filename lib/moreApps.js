// Content for the "more apps" page (phone page 2 / desktop launchpad).
// Anything drafted from Claire's accounts stays behind SHOW_DRAFTS until she
// approves the exact text.
export const SHOW_DRAFTS = false;
// apps still waiting on her ok (hidden unless SHOW_DRAFTS)
export const DRAFTS = ['calendar'];

export const FILMS = {
  top: [
    { title: 'A Silent Voice', img: 'silent-voice', year: 2016, c: ['#7ec8ff', '#2f5bff'] },
    { title: 'Everything Everywhere All at Once', img: 'eeaao', year: 2022, c: ['#ffb3c7', '#7a3cff'] },
    { title: 'Spider-Man: Across the Spider-Verse', img: 'spider-verse', year: 2023, c: ['#ff6ec7', '#1b1630'] },
    { title: 'Resurrection', img: 'resurrection', year: 2025, by: 'Bi Gan', c: ['#ffd27a', '#8a2b2b'] },
  ],
  // from her profile: recent activity with her star ratings, and her ratings histogram (½★ → 5★)
  recent: [
    { title: 'The Odyssey', img: 'odyssey', stars: 4.5, c: ['#ff8a3d', '#2a0f08'] },
    { title: 'Disclosure Day', img: 'disclosure-day', stars: 2.5, c: ['#e8eef5', '#7d8aa0'] },
    { title: 'The Secret Life of Walter Mitty', img: 'walter-mitty', stars: 4.5, c: ['#9fd3ff', '#f6c27a'] },
    { title: 'Wake Up Dead Man', img: 'wake-up-dead-man', stars: 4, c: ['#5d6b5a', '#1b1f1a'] },
  ],
  histogram: [1, 1, 1, 1, 3, 12, 12, 16, 22, 21],
  // her honorable mentions, with the stars she gave them on letterboxd
  mentions: [
    { title: 'Sinners', year: 2025, stars: 5 }, { title: 'Challengers', year: 2024, stars: 5 },
    { title: 'Stalker', year: 1979, stars: 5 }, { title: 'Synecdoche, New York', year: 2008, stars: 5 },
    { title: 'The Dark Knight', year: 2008, stars: 5 }, { title: 'tick, tick... BOOM!', year: 2021, stars: 5 },
    { title: 'Pride & Prejudice', year: 2005, stars: 5 }, { title: 'The Brutalist', year: 2024, stars: 4.5 },
    { title: 'Paprika', year: 2006, stars: 4.5 }, { title: 'The Secret Life of Walter Mitty', year: 2013, stars: 4.5 },
    { title: 'Kinds of Kindness', year: 2024, stars: 4 }, { title: 'Weathering with You', year: 2019, stars: 4 },
  ],
};

export const BELI = {
  invite: 'https://beliapp.co/Fi3HUqgPrPb?utm_source=in__s',
  user: 'clairebookworm',
};

// Claire's top restaurants, best first; scores run 10.0 → 8.0 in her order
export const RESTAURANTS = [
  { name: 'Life Alive Organic Cafe', where: 'Kendall Square', city: 'boston', price: '$$', kind: 'Vegetarian, Vegan', area: "Area 2/MIT, Cambridge, MA", score: '10.0' },
  { name: 'Arsicault Bakery', where: 'Mission Bay', city: 'sf', price: '$$', kind: 'Bakery, French', area: "Mission Bay, San Francisco, CA", score: '9.9' },
  { name: 'Café International', where: 'Lower Haight', city: 'sf', price: '$', kind: 'Cafe', area: "Lower Haight, San Francisco, CA", score: '9.7' },
  { name: 'Garden Creamery', where: 'Mission', city: 'sf', price: '$', kind: 'Ice Cream', area: "Mission, San Francisco, CA", score: '9.6' },
  { name: 'Four Kings', where: 'Chinatown', city: 'sf', price: '$$', kind: 'Cantonese', area: "Chinatown, San Francisco, CA", score: '9.4' },
  { name: 'Soothr', where: 'East Village', city: 'nyc', price: '$$', kind: 'Thai', area: "East Village, New York, NY", score: '9.3' },
  { name: 'Mala Restaurant', where: 'Allston', city: 'boston', price: '$$', kind: 'Sichuan', area: "Allston, Boston, MA", score: '9.1' },
  { name: 'SUMIAO Hunan Kitchen', where: 'East Cambridge', city: 'boston', price: '$$', kind: 'Hunan', area: "East Cambridge, Cambridge, MA", score: '9.0' },
  { name: 'Mensho Tokyo', where: 'Lower Nob Hill', city: 'sf', price: '$$', kind: 'Ramen', area: "Lower Nob Hill, San Francisco, CA", score: '8.9' },
  { name: 'Veggie Galaxy', where: 'Cambridge', city: 'boston', price: '$$', kind: 'Vegetarian Diner', area: "Central Square, Cambridge, MA", score: '8.7' },
  { name: 'Lanner Noodles & Bar', where: 'Cambridge', city: 'boston', price: '$$', kind: 'Noodles', area: "Cambridge, MA", score: '8.6' },
  { name: 'Hedge Coffee', where: 'Mission', city: 'sf', price: '$', kind: 'Coffee', area: "Mission, San Francisco, CA", score: '8.4' },
  { name: 'The Bebop', where: 'Fenway', city: 'boston', price: '$$', kind: 'Bar', area: "Fenway, Boston, MA", score: '8.3' },
  { name: 'Acquerello', where: 'Nob Hill', city: 'sf', price: '$$$$', kind: 'Italian', area: "Nob Hill, San Francisco, CA", score: '8.1' },
  { name: 'Noor Indian Fusion', where: "Poets' Corner, Berkeley", city: 'sf', price: '$$', kind: 'Indian', area: "Poets' Corner, Berkeley, CA", score: '8.0' },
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

// real chats of hers (the neuro one is from her history, trimmed; the others
// are from her screenshots with the cut-off parts finished)
export const CLAUDE_CHATS = [
  {
    title: 'Automated neuro microscopy', when: '6d',
    q: 'can you search the internet and see if anyone has done anything with automated neuro research, ie like automated neuro lab (physical automation, not software)? and who has done actually interesting work w/ automated microscopes?',
    status: 'Searched the web',
    a: [
      { i: 'neuro automation is a set of single-step robots that nobody has wired into one lab, and the step people automate least is the one involving a live animal.' },
      { p: '**short answer:** yes, lots of people have built pieces. afaict nobody has a full physical loop for in vivo neuro (surgery → implant → training → recording → histology). the closest things are the Allen Institute and a startup stunt from five weeks ago.' },
      { h: 'the in vivo robotics lineage' },
      { p: 'Boyden + Forest started it, and Suhasa Kodandaramaiah kept going: the 2012 autopatcher, then "Craniobot", a hobbyist woodworking CNC mill that drills craniotomies. Forest\'s PatcherBot runs multi-hour patch experiments unattended.' },
      { h: 'microscopes: who did actually interesting work' },
      { li: ['**Royer & Keller, AutoPilot.** the scope keeps re-aligning the light sheet as the specimen develops.', '**Wei Ouyang, REEF farm.** a farm of Squid scopes plus robotic plate handling, all run by an agent.', '**Legant, smartLLSM.** switches imaging modes by itself and finds target cells far faster than a person.'] },
      { p: '**the actual gap:** imaging and in vitro work are basically solved problems of integration. the live animal isn\'t.' },
    ],
  },
  {
    title: 'How radar works', when: '1w',
    q: 'how does radar work',
    status: 'Deciding to answer directly, skipping the skill',
    a: [
      { i: 'radar is a stopwatch for echoes, except the "sound" is radio and the clock has to tick in nanoseconds.' },
      { p: 'you shout a short burst of radio waves, they hit something, a tiny bit bounces back, and you time how long that took. radio travels at the speed of light c, and the trip goes out and back, so' },
      { m: 'd = ct / 2' },
      { p: 'an echo that comes back after 1 µs means the thing is ~150 m away.' },
      { p: '**direction:** the antenna squeezes its energy into a narrow beam, like a flashlight. old radars spin a dish; newer "phased arrays" steer the beam electronically by delaying each tiny antenna\'s signal a little. nothing moves.' },
      { p: '**speed:** an echo off something moving toward you comes back at a slightly higher frequency (doppler):' },
      { m: 'Δf = 2vf / c' },
      { p: '**the actual hard part** is that the echo is absurdly weak. the pulse spreads out on the way there (1/R²) and the echo spreads out again on the way back (another 1/R²), so the power you get back falls as 1/R⁴. double the range, get 1/16th the echo.' },
    ],
  },
  {
    title: 'Elderflower drinks', when: '2w',
    q: 'Hey Claude, I have vodka, elderflower liqueur like Saint Germain, simple syrup, and Prosecco. Tell me some simple drinks I can make that are high alcohol content and don\'t taste terrible. Not that high alcohol content, maybe like',
    status: 'Picking low-alcohol drink ideas',
    a: [
      { i: 'st-germain is already sweet enough that you can basically leave the simple syrup out of all of these.' },
      { p: 'your message got cut off at "maybe like," so here\'s a range from mild to strong (abv estimates are rough):' },
      { li: ['**elderflower spritz** (~12%): 1 oz st-germain topped with 4 oz prosecco over ice. light and hard to mess up.', '**vodka elderflower fizz** (~17–18%): 1 oz vodka, ½ oz st-germain, shake with ice, strain, top with 3 oz prosecco. a lazy french 75, and probably the sweet spot: noticeably boozy, still tastes like a drink.', '**elderflower vodka martini** (~25–28%): 2 oz vodka, ½ oz st-germain, stirred with ice and strained. this one sneaks up on you.'] },
    ],
  },
  {
    title: 'Speakers for a bay window room', when: '3w',
    q: 'good speakers for a room thats ~250 sq ft and with a 9ft diameter bay window. what are some good speakers to get? maybe yu6 kanto monitors/ idk',
    status: 'Searched the web',
    a: [
      { i: 'the bay window matters more than the square footage.' },
      { p: '250 sq ft is easy for a 5.25" two-way; the yu6 will fill it fine. the new problem is the glass: a 9ft-diameter bay is a curved reflector, and concave glass focuses sound back toward a spot in the room instead of scattering it. so, whatever you buy:' },
      { li: ['don\'t put the speakers in the bay. no wall behind them to reinforce bass, and the glass throws the treble back at you smeared.', 'fire *away* from the bay or perpendicular to it, and hang heavy curtains you can draw while listening.'] },
      { p: 'that angle change probably beats a speaker upgrade [~70% conf: depends on your room]. if you want more low end later, add a small sub instead of bigger speakers.' },
    ],
  },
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

export const CITY = { SFO: 'San Francisco', AUS: 'Austin', SLC: 'Salt Lake City', IAH: 'Houston', BOS: 'Boston', OGG: 'Maui', KEF: 'Reykjavík', STN: 'London', EDI: 'Edinburgh', EWR: 'Newark', LAS: 'Las Vegas', SAN: 'San Diego', TPE: 'Taipei' };
// her all-time numbers, from her flight tracker
export const PASSPORT = { flights: 131, longHaul: 42, miles: '230,186', around: '9.2', time: '23d 3h', airports: 46, airlines: 16, delayHours: 56, delayAvg: '53m' };

// her lyft profile + favorite places to be dropped off
export const LYFT = {
  rides: 782, rating: '5.0', years: '8.7',
  badges: [
    { name: 'Top Tipper', sub: '80+ tips', icon: '★', c: ['#5f8dff', '#2a4fd0'], shape: 'shield' },
    { name: 'Lyftiversary', sub: '8 years', icon: '🧁', c: ['#8fb36a', '#4b6b2f'], shape: 'penta' },
    { name: 'Marathoner', sub: '1k+ miles', icon: '⏱', c: ['#f2c35a', '#c48a1c'], shape: 'house' },
    { name: 'Five-Star', sub: '150+', icon: '✦', c: ['#ffae5c', '#d9621a'], shape: 'hex' },
  ],
  places: [
    { name: 'Bernal Heights Park', sub: 'Bernal Heights', q: 'Bernal Heights Park San Francisco' },
    { name: 'Lands End', sub: 'Lands End Trail', q: 'Lands End San Francisco' },
    { name: 'South Park', sub: 'SoMa', q: 'South Park San Francisco' },
    { name: 'Café International', sub: 'Lower Haight', q: 'Cafe International Haight San Francisco' },
    { name: 'The Regency Ballroom', sub: 'Van Ness', q: 'Regency Ballroom San Francisco' },
  ],
};

// her fab people (names only for now)
export const PEOPLE = [
  { name: 'housemates<3', group: true }, { name: 'wangsterss', group: true }, { name: 'marie & semira', group: true },
  { name: 'neel' }, { name: 'lexi' }, { name: 'ryan' }, { name: 'sarah' }, { name: 'devansh' },
];

export const LINKS_MORE = {
  substack: 'https://clairebookworm.substack.com',
  instagram: 'https://instagram.com/clairebookworm',
};
