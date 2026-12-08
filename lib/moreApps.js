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
    title: 'Skull noise in ultrasound imaging', when: 'now',
    turns: [
      {
        q: 'what are the ways the skull causes noise in ultrasound imaging, and what are the physics behind it / how well can we easily correct for it with a good model of the skull? i know there\'s reverberation echos, phase aberrations, attenuation... diploe structure does something?',
        status: 'Ranking which skull effects most damage imaging quality',
        a: [
          { i: 'Of everything the skull does to an ultrasound beam, the phase error is the only part you get back; the energy lost to reflection and diploë scattering is gone, and in pulse-echo you pay for it twice.' },
          { p: '**Phase aberration and refraction.** Bone is roughly twice as fast as brain (~2,300–3,000 m/s against ~1,540), so each mm of skull advances the wavefront by ~0.3 µs. Thickness varies by several mm across an aperture, which gives a delay spread of ~1 µs: a full cycle at 1 MHz, two at 2 MHz. That defocuses, shifts, and raises sidelobes. The same speed contrast puts the longitudinal critical angle near 25–30°. Past it, only mode-converted shear waves get through; their speed is close to water\'s, so they are less aberrated but more heavily attenuated.' },
          { p: '**Reflection and reverberation.** Cortical bone is ~6–7 MRayl against 1.5 for tissue, so about a third of the intensity reflects at each interface at normal incidence. The skull has three layers (outer table, diploë, inner table), so there are several interfaces. Energy rattles between them and back to the probe, producing a ringing tail that sits on top of the first centimetre or so of cortex. The plate also has thickness resonances, so transmission is frequency-selective and varies across the skull.' },
          { p: '**Diploë.** It is trabecular bone with marrow-filled pores of ~0.1–1 mm, which is near the wavelength at 1–2 MHz, so it scatters strongly. This causes three things:' },
          { li: ['Most of the skull\'s "attenuation" is this scattering plus reflection and mode conversion, with true absorption a minority share [fairly confident; Pinton\'s 2012 simulations put absorption at roughly a fifth of the total at 1 MHz].', 'Loss rises steeply with frequency, so the pulse\'s centre frequency shifts down and it lengthens, costing axial resolution.', 'The scattered energy comes back as an incoherent coda, i.e. clutter, and the wavefront picks up a random component on top of the smooth thickness-driven aberration.'] },
          { p: 'Temporal windows work because the bone there is thin with almost no diploë.' },
          { h: 'How correctable each is with a CT-derived model:' },
          { table: { head: ['Effect', 'Correctable?', 'Notes'], rows: [
            ['Phase aberration, refraction', 'Mostly', 'Per-element delays from ray tracing or full-wave simulation restore roughly 80–90% of the focal pressure of hydrophone-based correction at ≤1 MHz [from memory of the MRgFUS literature; medium confidence on exact figures]'],
            ['Attenuation', 'No', 'You can equalise amplitudes across elements, but SNR only comes from lower frequency, coded excitation, averaging, or microbubbles'],
            ['Reverberation', 'Partly', 'It is stationary while blood moves, so SVD clutter filtering removes it for Doppler, fUS, and ULM; for static B-mode it largely stays, though harmonic imaging helps'],
            ['Diploë scattering', 'No', 'Trabeculae are below clinical CT resolution, so models treat it as a homogenised lossy layer; the random phase and coda are unmodelled'],
          ] } },
          { p: 'The model\'s limits are mostly practical. The Hounsfield-to-sound-speed mapping is empirical and depends on scanner and reconstruction kernel, and a few percent error in speed matters more as frequency rises. Probe-to-skull registration needs to be sub-mm, because 1 mm of slip against a sloped skull is a tenth of a microsecond or more. For imaging, a correction is also only valid over a small patch of the field, so you need a different one per region.' },
          { p: 'Above ~2 MHz I would expect data-driven correction (microbubble guide stars, speckle coherence, SVD beamforming) to beat a CT model alone [inference from the error scaling, not a benchmark I can cite], with the model as the initial guess.' },
          { p: 'Are you imaging or focusing, and at what frequency? Below ~1 MHz a CT model does most of the work; above it, attenuation and model error take over.' },
        ],
      },
      {
        q: 'how well do hounsfield units predict some of this?',
        status: 'Comparing HU-to-velocity slopes across CT scanner settings',
        a: [
          { i: 'A Hounsfield unit tells you how much mineral is in a voxel, which pins down sound speed reasonably well, and says nothing about how that mineral is arranged, which is what sets scattering.' },
          { p: 'So the prediction quality splits along that line.' },
          { p: '**Geometry and delay: good.** CT gives skull thickness and shape at sub-mm accuracy, and thickness is most of the phase aberration. The delay through a path is an integral, so voxel-level speed errors partly average out. This is why CT-derived phase correction works as well as it does.' },
          { p: '**Sound speed: moderate.** The standard mappings treat HU as a porosity (φ ≈ 1 − HU/1000) and interpolate speed linearly between water and cortical bone. The trend is real, but:' },
          { li: ['The scatter around it is large, on the order of ±100–200 m/s per voxel [my recollection of the ex vivo fragment measurements; medium confidence].', 'The fit itself moves with kVp, reconstruction kernel, and scanner. Webb et al. (2018) measured this directly, and a calibration from one protocol applied to another gives a systematic speed bias, which is worse than noise because it doesn\'t average out.', 'Bone kernels overshoot at edges and partial-voluming blurs the table/diploë boundary, which inflates or deflates apparent density exactly where the layers change.'] },
          { p: '**Attenuation: poor.** Published HU-to-attenuation maps disagree with each other by factors of several, and some measurements find the relationship weak or even non-monotonic [fairly confident on the disagreement; less on the specifics of each paper]. The reason is physical: two diploë voxels with the same bone fraction but different pore sizes have the same HU and very different scattering at a given frequency. In practice people tune attenuation as a free parameter per skull or per frequency to match measured transmission.' },
          { p: 'The clinical proxy tells the same story. Skull density ratio (mean diploë HU over cortical HU) is used to screen focused ultrasound patients, and it correlates with heating efficiency only loosely [R² of roughly 0.2–0.4 in the series I remember]; people with identical SDR differ severalfold.' },
          { p: 'What improves it, in rough order of payoff: calibrating the HU-to-speed fit on your own scanner and protocol, using a consistent kernel, and measuring one transmission or pulse-echo quantity per subject to fix the attenuation scale. Dual-energy or photon-counting CT helps separate mineral from marrow, but still doesn\'t resolve trabeculae, so I\'d expect modest gains on attenuation [inference, not data].' },
        ],
      },
    ],
  },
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
    turns: [
      {
        q: 'good speakers for a room thats ~250 sq ft and with a 9ft diameter bay window. what are some good speakers to get? maybe yu6 kanto monitors/ idk',
        status: 'Searched the web',
        a: [
          { i: 'the bay window matters more than the square footage.' },
          { p: '250 sq ft is easy for a 5.25" two-way; the yu6 will fill it fine. the new problem is the glass: a 9ft-diameter bay is a curved reflector, and concave glass focuses sound back toward a spot in the room instead of scattering it. so, whatever you buy:' },
          { li: ['don\'t put the speakers in the bay. no wall behind them to reinforce bass, and the glass throws the treble back at you smeared.', 'fire *away* from the bay or perpendicular to it, and hang heavy curtains you can draw while listening.'] },
          { p: 'that angle change probably beats a speaker upgrade [~70% conf: depends on your room]. if you want more low end later, add a small sub instead of bigger speakers.' },
        ],
      },
      {
        q: 'edifier m90s vs. kanto ren',
        status: 'Searched the web',
        a: [
          { i: 'the Edifier is smaller and $130 cheaper; the Kanto moves more air.' },
          { p: 'Edifier M90: $370, 4″ woofer, about 5×8×9 inches. HDMI, optical, USB-C, bluetooth, remote, app with EQ, sub output. reviews are good — around 8.5/10, praised for connections and balanced sound.' },
          { p: 'Kanto Ren: $500, 5.25″ woofer, about 7×11×8.5 inches. same list of connections.' },
          { p: 'the difference that matters for your room: the Edifier is built as a desk speaker that can also do TV duty. yours is a 250 sq ft room. a 4″ driver will do it, but it’ll be working harder and you’ll want a subwoofer sooner. the Kanto’s bigger driver has more headroom.' },
          { p: 'one thing to check: I found the **M90**. you wrote **M90S** — if that’s a newer version I don’t have data on it, so confirm the model before buying.' },
          { p: 'if the room is where you sit and listen: Kanto. if these are going on a desk or a console under a tv: Edifier, save the $130.' },
        ],
      },
      {
        q: 'what about Klipsch RP-6000F II Floorstanding Speaker (Each) by Klipsch',
        status: 'Searched the web',
        a: [
          { i: 'no — these are the wrong direction on every axis you’ve named.' },
          { li: ['**each** means $490 × 2 = ~$980, plus an amp. that’s double the ren system.', '40″ tall, 49 lbs each, dual 6.5″ woofers. that’s a speaker for a 400+ sq ft room. in 250 sq ft with a glass bay, the bass will be boomy and you’ll never turn them past a quarter.', 'horn tweeter. Klipsch’s whole design is a horn, which *narrows* the treble on purpose to throw sound down the room. that’s the opposite of your off-axis requirement — Klipsch is famously sweet-spot-dependent and bright off to the side.', 'passive. still needs the amp.'] },
          { p: 'if you love the Klipsch sound it’s a real thing, forward and exciting, great for movies. but it’s a taste that fights everything else you’ve asked for.' },
          { p: 'you’ve now looked at six speakers over two days. the rens are $500, arrive Wednesday, and are good. buy them.' },
        ],
      },
      {
        q: 'ok i got the aiyima t9 pro amp + triangle borea br03',
        status: 'Searched the web',
        a: [
          { i: 'good pairing — the amp’s tubes soften treble, and the Triangles are on the bright side, so they cancel out.' },
          { p: 'three things to know before it arrives:' },
          { p: '**the power supply.** yours comes with a 24-volt brick. that’s the weak version. a 32-volt brick (~$25) roughly doubles the power. your speakers aren’t hard to drive and you’re in a small room, so the stock one is fine — but if it ever sounds strained when you turn it up, that’s the $25 fix, not a new amp.' },
          { p: '**stands, revised.** the Triangles are 15 inches tall and about 14 lbs each — much bigger and heavier than the Kantos I was sizing stands for. so:' },
          { li: ['height: 20–22 inches, not 28. the tweeter is near the top of the cabinet already.', 'top plate: at least 7 inches wide, ideally 8.', 'weight rating: the 22 lb ones I named still work, but check the top plate size before ordering.'] },
          { p: '**they’re ported at the back.** there’s a hole in the rear of each cabinet. keep them at least 8–12 inches off the wall or the bass gets boomy. and still keep them out of the bay window.' },
          { p: '**buy speaker wire.** 14-gauge, 50 feet, about $15. nothing comes with wire.' },
          { p: 'that’s it. good system for the money.' },
        ],
      },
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
  { name: 'housemates<3', group: true }, { name: 'wangsterss', group: true }, { name: 'marie & semira', group: true }, { name: 'kai & damian', group: true },
  { name: 'ryan', emoji: '🎹', c: ['#e9ecf5', '#b9c1d9'] },
  { name: 'mit floorpi', gc: true }, // a group chat, just not pinned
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
  { name: 'jack antonoff', c: ['#e8e8ee', '#b8b8c8'] },
];

export const LINKS_MORE = {
  substack: 'https://clairebookworm.substack.com',
  instagram: 'https://instagram.com/clairebookworm',
};
