// Content for the "more apps" page (phone page 2 / desktop launchpad).
// Anything drafted from Claire's accounts stays behind SHOW_DRAFTS until she
// approves the exact text.
export const SHOW_DRAFTS = false;
// apps still waiting on her ok (hidden unless SHOW_DRAFTS)
export const DRAFTS = ['calendar'];

// her letterboxd watchlist (public; letterboxd.com/clairebookworm/watchlist), newest first, dec 2026
export const WATCHLIST = [
  ["Twilight's Kiss", '2019'],
  ["All Shall Be Well", '2024'],
  ["The Invite", '2026'],
  ["Babylon", '2022'],
  ["In the Mood for Love", '2000'],
  ["Love Lies Bleeding", '2024'],
  ["Wayne's World", '1992'],
  ["The Moment", '2026'],
  ["Pitch Perfect", '2012'],
  ["Pillion", '2025'],
  ["The Grand Budapest Hotel", '2014'],
  ["Isle of Dogs", '2018'],
  ["Asteroid City", '2023'],
  ["Suspiria", '2018'],
  ["The Favourite", '2018'],
  ["The Lobster", '2015'],
  ["Chungking Express", '1994'],
  ["The Killer", '1989'],
  ["No Other Choice", '2025'],
  ["Sentimental Value", '2025'],
  ["One Battle After Another", '2025'],
  ["Marty Supreme", '2025'],
  ["One Flew Over the Cuckoo's Nest", '1975'],
  ["Whiplash", '2014'],
  ["Hamnet", '2025'],
  ["Frankenstein", '2025'],
  ["Badlands", '1973'],
  ["Scott Pilgrim vs. the World", '2010'],
  ["Taxi Driver", '1976'],
  ["Brokeback Mountain", '2005'],
  ["Pulp Fiction", '1994'],
  ["Kill Bill: Vol. 1", '2003'],
  ["The Truman Show", '1998'],
  ["The Perks of Being a Wallflower", '2012'],
  ["Dead Poets Society", '1989'],
  ["Eternal Sunshine of the Spotless Mind", '2004'],
  ["Parasite", '2019'],
  ["Billy Madison", '1995'],
  ["Mickey 17", '2025'],
  ["Materialists", '2025'],
  ["How to Train Your Dragon", '2025'],
  ["KPop Demon Hunters", '2025'],
  ["Superman", '2025'],
  ["Thunderbolts*", '2025'],
  ["Apocalypse Now", '1979'],
  ["Being John Malkovich", '1999'],
  ["Conclave", '2024'],
  ["A Real Pain", '2024'],
  ["The Velvet Underground", '2021'],
  ["What's Eating Gilbert Grape", '1993'],
  ["Die Hard", '1988'],
  ["Femme", '2023'],
  ["Lady Bird", '2017'],
  ["Aftersun", '2022'],
  ["Sing Sing", '2023'],
  ["The Substance", '2024'],
  ["Soul", '2020'],
  ["Anyone But You", '2023'],
  ["Past Lives", '2023'],
  ["Bottoms", '2023'],
];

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

// her lyft profile + recent places she was dropped off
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
  { name: 'housemates<3', group: true, members: 'malaika, mathew, jerry' }, { name: 'wangsterss', group: true, members: 'mom, dad, sarah' }, { name: 'the sweeter the sun', group: true, members: 'marie, semira' }, { name: 'kai & damian', group: true, members: 'kai, damian' },
  { name: 'ryan', emoji: '🎹', c: ['#e9ecf5', '#b9c1d9'] },
  { name: 'mit floorpi', gc: true, members: 'ishaana, fatema, maria, aiden, meg, liliana' }, // a group chat, just not pinned
  { name: 'devansh', emoji: '🐼', c: ['#eef1f4', '#c3ccd6'], url: 'https://devanshpanda.com/' },
  { name: 'neel', emoji: '🚗', c: ['#ffd9d6', '#ff9b93'], url: 'https://neelr.dev/' },
  { name: 'lexi', emoji: '🎵', c: ['#e6dcff', '#b49cff'], url: 'https://kognise.dev/' },
  { name: 'khalid', emoji: '🐻', c: ['#f6e3cf', '#dcb08a'], url: 'https://khalidkaime.com/' },
  { name: 'davy', emoji: '🧠', c: ['#ffe0ee', '#ffadcf'], url: 'https://davydeng1.github.io/' },
  { name: 'theo', emoji: '✈️', c: ['#d9efff', '#93ccff'], url: 'https://tmb.sh/' },
  { name: 'janet', emoji: '🇳🇿', c: ['#dff3e6', '#9fd9b3'], url: 'https://janetguo.nz/' },
  { name: 'nina', emoji: '🌸', c: ['#ffe5ef', '#ffb8d2'], url: 'https://ninakhera.com/' },
  { name: 'sarah', emoji: '🐈‍⬛', c: ['#fff1cc', '#ffd66b'] },
  { name: 'asher', emoji: '🦦', c: ['#ecdccb', '#c9a27f'] },
  { name: 'aidan', emoji: '🍄', c: ['#ffe1d6', '#ff9f80'], url: 'https://aidanjs.com/' },
  { name: 'xi', c: ['#e3f0ff', '#a9cbff'], url: 'https://xide.quest/' },
  { name: 'kenneth', c: ['#e6f6ef', '#a6dcc2'], url: 'https://sunken.fyi/' },
  { name: 'jay', c: ['#f3e6ff', '#cfa9f5'], url: 'https://abussaud.dev/' },
  { name: 'ellen', c: ['#fff0e0', '#ffc994'] },
  { name: 'yudhi', c: ['#e6f0ff', '#a9c6f5'], url: 'https://www.yudhister.me/' },
  { name: 'lucas', c: ['#fdeee0', '#f2c49a'] },
  { name: 'jack antonoff', c: ['#e8e8ee', '#b8b8c8'] },
];

export const LINKS_MORE = {
  substack: 'https://clairebookworm.substack.com',
  instagram: 'https://instagram.com/clairebookworm',
};
