/* ================= vorTechS WAVE • app.js (FULL) ================= */
const STORAGE_KEY = 'vortechs_wave_v10_state';
const FEED_STORAGE_KEY = 'vortechs_wave_v10_feed';
const WEATHER_STORAGE_KEY = 'vortechs_wave_v10_weather';
const OLLAMA_URL = 'http://localhost:11434/api/chat';
const OLLAMA_MODEL = 'qwen2.5:0.5b';
const BASE_TS = 1735689600000;

const FINN_PROMPT = [
  'You are Lifeguard Finn on vorTechS WAVE.',
  'Be direct, grounded, calm, and practical.',
  'Give 1 short reality check, 1 sharp question, and 1 concrete next step.'
].join(' ');

const CODA_QUOTES = [
  'Hold the line one hour at a time—clarity compounds.',
  'An urge is weather, not a command.',
  'Protect tomorrow morning before tonight negotiates.',
  'Small steady actions beat loud promises.'
];

const QUESTIONS_21 = [
  'What is the actual feeling underneath this urge right now?',
  'Who benefits if you stay clear tonight—and who pays if you fold?',
  'What is the 10-minute reset that lowers the volume first?',
  'Which environment cue triggered this?',
  'What would your morning self thank you for doing right now?'
];

const RISK_PIVOTS = {
  'after-work': { risk: 'After-work transition spike.', pivot: 'Change clothes, drink cold water, step outside for 5 minutes.' },
  'late-night': { risk: 'Late-night fatigue & bargaining.', pivot: 'Plug in the phone across the room and start a 4-7-8 breath cycle.' },
  'stress': { risk: 'Stress overload.', pivot: 'Drop the task to one small step and log the urge level.' },
  'boredom': { risk: 'Flat-water boredom.', pivot: 'Run a Bored Breaker round or clean one surface for 5 minutes.' }
};

const ORACLE_REPLIES = [
  'Step away from the screen for 3 minutes and let the swell pass.',
  'You already know the right move—do the smaller version of it.',
  'Not today. Keep the streak intact.'
];

const SIMON_TONES = {
  sky: 523.25,
  seafoam: 587.33,
  sun: 659.25,
  coral: 392.0,
  chime: 783.99
};

const ALLOWED_NOTE_SHAPES = ['rounded', 'rect', 'triangle', 'cut-corner', 'slant-tag', 'pill'];
const ALLOWED_NOTE_COLORS = ['#7dd3fc', '#fde68a', '#a7f3d0', '#fbcfe8', '#ddd6fe', '#fed7aa'];
const WAVE_POST_COLORS = ['#c4b5fd', '#fdba74', '#bef264', '#7dd3fc', '#fbcfe8'];

const BUILTIN_COLLAGE_LAYOUTS = [
  { key: 'grid', label: 'Grid' },
  { key: 'mosaic', label: 'Mosaic' },
  { key: 'split', label: 'Split' },
  { key: 'layered', label: 'Layered' },
  { key: 'star', label: 'Star' },
  { key: 'strip', label: 'Strip' },
  { key: 'cascade', label: 'Cascade' }
];

const LOCKER_CATALOG = [
  { id: 'driftwood', name: 'Driftwood Base', icon: '🪵', slot: 'reef', cost: 0 },
  { id: 'reef-fish', name: 'Reef Fish', icon: '🐠', slot: 'reef', cost: 0 },
  { id: 'kelp-fan', name: 'Kelp Fan', icon: '🌿', slot: 'reef', cost: 10 },
  { id: 'coral-arch', name: 'Coral Arch', icon: '🪸', slot: 'reef', cost: 20 },
  { id: 'sea-turtle', name: 'Sea Turtle', icon: '🐢', slot: 'reef', cost: 35 },
  { id: 'captain-cap', name: 'Captain Avatar', icon: '🧑‍✈️', slot: 'avatar', cost: 15 },
  { id: 'surfer-pro', name: 'Wave Surfer', icon: '🏄', slot: 'avatar', cost: 25 }
];

const CREW_ROSTER = [
  { name: 'C0DA', handle: '@c0da', role: 'Lead • vorTechS CREW', score: 24, scoreReachedAt: BASE_TS + 120000 },
  { name: 'Finn', handle: '@finn', role: 'Lifeguard • vorTechS CREW', score: 21, scoreReachedAt: BASE_TS + 180000 },
  { name: 'Nora', handle: '@nora', role: 'Scout • vorTechS CREW', score: 18, scoreReachedAt: BASE_TS + 240000 },
  { name: 'Kael', handle: '@kael', role: 'Deckhand • vorTechS CREW', score: 15, scoreReachedAt: BASE_TS + 300000 }
];

const CREW_REELS = [
  { title: 'Dawn Swell', c1: '#0c4a6e', waveAmp: 16, speed: 0.03 },
  { title: 'Kelp Drift', c1: '#115e59', waveAmp: 12, speed: 0.025 },
  { title: 'Night Watch', c1: '#1e1b4b', waveAmp: 14, speed: 0.02 }
];

const SEA_CREATURE_CAST = [
  { name: 'Reef Fish', icon: '🐠' },
  { name: 'Tide Worm', icon: '🪱' },
  { name: 'Shore Crab', icon: '🦀' },
  { name: 'Deep Octopus', icon: '🐙' },
  { name: 'Driftwood Perch', icon: '🪵' },
  { name: 'Lifeguard Finn', icon: '🛟' }
];

const DAILY_COMIC_STRIPS = [
  {
    title: 'WHY DON’T OCTOPI USE GROUP CHATS?',
    panels: [
      { castIdx: 3, prop: '💬', line: 'I just typed a 400-word essay on my feelings.', caption: 'Setup • Everyone sees “Octopus is typing...” for an hour.' },
      { castIdx: 2, prop: '⏳', line: 'Buddy, you have eight thumbs. Hit send.', caption: 'Escalation • Four bubbles still spinning.' },
      { castIdx: 3, prop: '🗑️', line: 'Delete. Now nobody knows I’m emotionally available.', caption: 'Punchline • Because they’re already attached.' }
    ]
  },
  {
    title: 'THE CRAB’S THERAPIST',
    panels: [
      { castIdx: 2, prop: '🛋️', line: 'Doc, every time I get close to someone, I snap.', caption: 'Setup • Shore Crab books an emergency session.' },
      { castIdx: 5, prop: '📋', line: 'Sounds like a classic defense mechanism.', caption: 'Escalation • Finn flips to page two.' },
      { castIdx: 2, prop: '🦀', line: 'No, I literally have two giant scissors. Chill.', caption: 'Punchline • Shellfish commitment issues.' }
    ]
  },
  {
    title: 'WHAT DID THE OCEAN SAY TO THE PIER?',
    panels: [
      { castIdx: 0, prop: '🌊', line: 'Hey Pier, want to hear my best pickup line?', caption: 'Setup • Reef Fish warms up the crowd.' },
      { castIdx: 4, prop: '🪵', line: 'Please don’t. I’m holding up a boardwalk.', caption: 'Escalation • Zero structural support left.' },
      { castIdx: 0, prop: '😉', line: 'Nothing. It just waved. Boom. Roasted.', caption: 'Punchline • Dad jokes hit harder at low tide.' }
    ]
  },
  {
    title: 'WORMWOOD DETECTIVE AGENCY',
    panels: [
      { castIdx: 1, prop: '🔍', line: 'Case closed: someone ate all the bait.', caption: 'Setup • Tide Worm inspects the hook.' },
      { castIdx: 2, prop: '❓', line: 'Any fingerprints? Any witnesses?', caption: 'Escalation • Silence on the pier.' },
      { castIdx: 1, prop: '🪝', line: 'I’m an inside job. I’m literally the evidence.', caption: 'Punchline • Worst undercover cop in the bay.' }
    ]
  },
  {
    title: 'LOGISTICS OF A DRIFTWOOD STARTUP',
    panels: [
      { castIdx: 4, prop: '📈', line: 'Pitch deck: we float. We do nothing. Series A.', caption: 'Setup • Driftwood Perch presents to the reef.' },
      { castIdx: 3, prop: '💼', line: 'What’s your churn rate?', caption: 'Escalation • Deep Octopus checks the numbers.' },
      { castIdx: 4, prop: '🏖️', line: 'Every winter we wash up somewhere new. Pivoting.', caption: 'Punchline • Pre-seed bark.' }
    ]
  },
  {
    title: 'LIFEGUARD FINN’S SWIM TEST',
    panels: [
      { castIdx: 5, prop: '⏱️', line: 'Fifty laps! Show me form, hustle, heart!', caption: 'Setup • Finn blows the whistle at 6 AM.' },
      { castIdx: 0, prop: '🐠', line: 'Sir, we live here. This is just Tuesday.', caption: 'Escalation • Nobody breaks a sweat.' },
      { castIdx: 5, prop: '📝', line: 'Fine. A-minus. Docked points for attitude.', caption: 'Punchline • Still failed the land-walking exam.' }
    ]
  },
  {
    title: 'THE SEAGULL’S TAX AUDIT',
    panels: [
      { castIdx: 2, prop: '🧾', line: 'You took 100% of my fries as “consulting.”', caption: 'Setup • Shore Crab files a dispute.' },
      { castIdx: 1, prop: '⚖️', line: 'Is there a treaty for boardwalk ketchup?', caption: 'Escalation • Tide Worm cites maritime law.' },
      { castIdx: 3, prop: '🐙', line: 'Congrats, you’re now in the 8-tentacle bracket.', caption: 'Punchline • Audit concluded with a splash.' }
    ]
  }
];

const WMO_CODES = {
  0: ['Clear sky', '☀️'],
  1: ['Mainly clear', '🌤️'],
  2: ['Partly cloudy', '⛅'],
  3: ['Overcast', '☁️'],
  45: ['Fog', '🌫️'],
  48: ['Rime fog', '🌫️'],
  51: ['Light drizzle', '🌦️'],
  61: ['Light rain', '🌧️'],
  63: ['Moderate rain', '🌧️'],
  71: ['Light snow', '🌨️'],
  80: ['Rain showers', '🌦️'],
  95: ['Thunderstorm', '⛈️']
};

const DEFAULT_PROFILE_PHOTO = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect width="128" height="128" rx="64" fill="#07284a"/><text x="64" y="82" font-size="56" text-anchor="middle">🏄</text></svg>');
const DEFAULT_ID_CARD_PHOTO = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" rx="20" fill="#062547"/><text x="80" y="102" font-size="68" text-anchor="middle">⚓</text></svg>');

const state = {
  userName: 'C0DA',
  startDate: '',
  startTime: '00:00',
  streakDays: 1,
  lastCheckInDate: null,
  shells: 0,
  extraLives: 3,
  monthlyLifeTracker: { monthKey: '', relapsesThisMonth: 0, subscriptionRequired: false },
  sobrietyAnchor: { statement: 'Hold the line and stay clear-headed.', pillars: ['Clear mind & steady mood', 'Self-respect & integrity'], lastConfirmedDate: null },
  dailyPledge: { lastPledgeDate: null, lastPledgeNote: '', lastDebriefDate: null, lastDebriefNote: '' },
  deckSavings: { dailyMoney: 0, dailyHours: 0 },
  codaQuoteIndex: 0,
  proverbIndex: 0,
  pinCode: '',
  profilePhotoUrl: '',
  idCardPhotoUrl: '',
  ceilingColor: '#07284a',
  stickyBoardColor: '#062547',
  reefColor: '#062b52',
  boardBackdrop: 'default',
  ollamaModel: OLLAMA_MODEL,
  pinnedOnlyFilter: false,
  collageLayoutIndex: 0,
  collageCaptions: {},
  customCollages: [],
  customCrewSlides: [],
  dailyLogoCycleLimit: 7,
  reelCyclePace: 'normal',
  lastChimedHourKey: '',
  crewScores: { c0da: { score: 24, scoreReachedAt: BASE_TS + 120000 } },
  weeklyWinnerName: '',
  weeklyWinnerReason: '',
  notes: [],
  chopLogs: [],
  ownedItems: ['driftwood', 'reef-fish'],
  equippedItems: ['driftwood', 'reef-fish']
};

let feedPosts = [];
let editingNoteId = null;
let draggedNoteId = null;
let touchDraggingNoteId = null;
let touchHoverNoteId = null;
let appInitialized = false;
let audioOn = false;
let audioCtx = null;
let oceanNodes = null;
let coolOffEnd = null;
let coolOffLabel = 'Urge pause';
let breathRunning = false;
let breathStart = 0;
let breathRaf = null;
let q21Index = 0;
let finnMessages = [];
let finnBusy = false;
let finnOllamaStatus = 'Ollama: Ready';
let activeColorSlot = null;
let crewSlideIdx = 0;
let crewSlideAuto = true;
let crewSlideTimer = null;
let sundayPreviewOverride = false;
let crewMediaIdx = 0;
let crewReelPlaying = true;
let crewReelPhase = 0;
let crewReelCycleAccum = 0;
let savedCrewVideos = [];
let bubbleTimer = null;
let bubbleRunning = false;
let bubbleScore = 0;
let bubblesList = [];
let click5Timer = null;
let click5Running = false;
let click5Count = 0;
let click5EndAt = 0;
let memCards = [];
let memOpen = [];
let memMatched = 0;
let guessTarget = 5;
let guessTries = 0;
let guessSolved = false;
let guessedNums = [];
let weatherUnit = 'C';
let weatherLat = 44.71;
let weatherLon = -75.52;
let weatherLabel = 'Edwardsburgh/Cardinal, ON';
let weatherLastData = null;
let weatherLoadedOnce = false;
let comicDayOffset = 0;

function sanitizeImageDataUrl(url) {
  const s = String(url || '').trim();
  if (!s) return '';
  if (s.startsWith('data:image/')) return s;
  if (/^https?:\/\//i.test(s)) return s;
  return '';
}

function sanitizeNoteColor(hex) {
  const s = String(hex || '').trim().toLowerCase();
  return /^#[0-9a-f]{6}$/.test(s) ? s : '#7dd3fc';
}

function normalizeWavePostColor(hex) {
  const s = String(hex || '').trim().toLowerCase();
  return /^#[0-9a-f]{6}$/.test(s) ? s : '#c4b5fd';
}

function normalizeNoteShape(shape) {
  const s = String(shape || 'rounded').trim().toLowerCase();
  return ALLOWED_NOTE_SHAPES.includes(s) ? s : 'rounded';
}

function normalizeHex6(hex, fallback) {
  const s = String(hex || '').trim().toLowerCase();
  return /^#[0-9a-f]{6}$/.test(s) ? s : fallback;
}

function normalizeBoardBackdrop(val) {
  const allowed = ['default', 'glass', 'sand', 'kelp'];
  const v = String(val || 'default').toLowerCase();
  return allowed.includes(v) ? v : 'default';
}

function normalizeDailyCycleLimit(val) {
  const n = Number(val);
  return Number.isFinite(n) && n >= 1 ? Math.min(30, Math.floor(n)) : 7;
}

function normalizeReelPace(val) {
  return ['slow', 'normal', 'fast'].includes(String(val)) ? String(val) : 'normal';
}

function getReelPaceMultiplier() {
  if (state.reelCyclePace === 'slow') return 0.6;
  if (state.reelCyclePace === 'fast') return 1.5;
  return 1;
}

function hashPinSync(raw) {
  const s = String(raw || '');
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `h_${(h >>> 0).toString(16)}`;
}

function makeCrewSvgDataUri(title, sub, c1, c2, icon) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="220"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="480" height="220" rx="18" fill="#041324"/><rect x="8" y="8" width="464" height="204" rx="14" fill="url(#g)" opacity="0.22"/><text x="240" y="96" font-size="56" text-anchor="middle">${icon}</text><text x="240" y="152" font-size="24" font-weight="900" fill="#f8fcff" text-anchor="middle" font-family="system-ui,sans-serif">${title}</text><text x="240" y="182" font-size="14" fill="#bae6fd" text-anchor="middle" font-family="system-ui,sans-serif">${sub}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function readCompressedImageFile(file, maxDim = 640, quality = 0.8) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round((img.width || 1) * scale));
        canvas.height = Math.max(1, Math.round((img.height || 1) * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(sanitizeImageDataUrl(dataUrl));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(sanitizeImageDataUrl(dataUrl));
      img.src = dataUrl;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

function enforceDailyLogoCycleLimit() {
  const limit = normalizeDailyCycleLimit(state.dailyLogoCycleLimit);
  if (Array.isArray(state.customCrewSlides) && state.customCrewSlides.length > limit) {
    state.customCrewSlides = state.customCrewSlides.slice(-limit);
  }
}

function appendCustomCrewSlide(slideObj, statusMsg = '') {
  if (!Array.isArray(state.customCrewSlides)) state.customCrewSlides = [];
  state.customCrewSlides.push(slideObj);
  enforceDailyLogoCycleLimit();
  saveState();
  const statusEl = document.getElementById('weeklyDrawStatus');
  if (statusEl && statusMsg) statusEl.textContent = statusMsg;
}

function getAllCrewSlides() {
  return Array.isArray(state.customCrewSlides) ? state.customCrewSlides : [];
}

function isSundaySpotlightActive() {
  return sundayPreviewOverride || new Date().getDay() === 0;
}

function getCurrentWeeklyWinnerSlideInfo() {
  const slides = getAllCrewSlides();
  for (let i = slides.length - 1; i >= 0; i -= 1) {
    if (slides[i] && slides[i].isWeeklyWinner) return { index: i, slide: slides[i] };
  }
  return null;
}

function getAllCrewMediaItems() {
  const reelItems = CREW_REELS.map((r, i) => ({ kind: 'reel', id: `reel-${i}`, title: r.title, reel: r }));
  const vidItems = (savedCrewVideos || []).map((v) => ({ kind: 'video', id: v.id, title: v.name || 'Crew Clip', url: v.url }));
  return [...vidItems, ...reelItems];
}

function syncCrewReelDisplay(autoPlayVid = false) {
  const items = getAllCrewMediaItems();
  const current = items[crewMediaIdx] || items[0];
  const canvas = document.getElementById('crewReelCanvas');
  const vid = document.getElementById('crewCustomVideo');
  const titleEl = document.getElementById('crewReelTitle');
  const counterEl = document.getElementById('crewReelCounter');
  const playBtn = document.getElementById('crewReelPlayBtn');

  if (counterEl) counterEl.textContent = `${(crewMediaIdx % Math.max(1, items.length)) + 1} / ${Math.max(1, items.length)}`;
  if (current && current.kind === 'video' && vid && current.url) {
    if (canvas) canvas.classList.add('hidden');
    vid.classList.remove('hidden');
    if (vid.getAttribute('data-src') !== current.url) {
      vid.setAttribute('data-src', current.url);
      vid.src = current.url;
    }
    if (titleEl) titleEl.textContent = current.title;
    if (autoPlayVid || crewReelPlaying) {
      vid.play().catch(() => { });
      if (playBtn) playBtn.textContent = 'Pause';
    }
  } else {
    if (vid) {
      vid.pause();
      vid.classList.add('hidden');
    }
    if (canvas) canvas.classList.remove('hidden');
    if (titleEl) titleEl.textContent = current ? `Reel • ${current.title}` : 'Reel';
    if (playBtn) playBtn.textContent = crewReelPlaying ? 'Pause' : 'Play';
  }
}

function openCrewVideoDb() {
  return new Promise((resolve) => {
    if (!('indexedDB' in window)) return resolve(null);
    const req = indexedDB.open('vortechs_wave_media', 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('videos')) db.createObjectStore('videos', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('logos')) db.createObjectStore('logos', { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
  });
}

async function loadSavedCrewVideos() {
  const db = await openCrewVideoDb();
  if (!db) return;
  try {
    const tx = db.transaction('videos', 'readonly');
    const store = tx.objectStore('videos');
    const req = store.getAll();
    req.onsuccess = () => {
      const rows = Array.isArray(req.result) ? req.result : [];
      savedCrewVideos = rows.map((r) => ({ id: r.id, name: r.name, url: URL.createObjectURL(r.blob) }));
      syncCrewReelDisplay();
    };
  } catch (_) { }
}

async function saveCrewVideoRecord(file) {
  const db = await openCrewVideoDb();
  const id = `vid-${Date.now()}`;
  const url = URL.createObjectURL(file);
  savedCrewVideos.unshift({ id, name: file.name, url });
  crewMediaIdx = 0;
  crewReelPlaying = true;
  if (db) {
    try {
      const tx = db.transaction('videos', 'readwrite');
      tx.objectStore('videos').put({ id, name: file.name, blob: file });
    } catch (_) { }
  }
  syncCrewReelDisplay(true);
}

async function persistLogosToDb(logos) {
  const db = await openCrewVideoDb();
  if (!db) return;
  try {
    const tx = db.transaction('logos', 'readwrite');
    tx.objectStore('logos').put({ id: 'current', list: logos || [] });
  } catch (_) { }
}

function writeStorageWithQuotaGuard() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch (_) {
    return { ok: false };
  }
}

function initColorWheelListeners() {
  const wheel = document.getElementById('colorWheelCanvas');
  const slider = document.getElementById('colorValSlider');
  if (!wheel) return;
  const ctx = wheel.getContext('2d');
  if (!ctx) return;
  const r = wheel.width / 2;
  for (let y = 0; y < wheel.height; y += 1) {
    for (let x = 0; x < wheel.width; x += 1) {
      const dx = x - r;
      const dy = y - r;
      const dist = Math.hypot(dx, dy);
      if (dist <= r) {
        const angle = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
        const sat = Math.round((dist / r) * 100);
        ctx.fillStyle = `hsl(${angle}, ${sat}%, 50%)`;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  const applyFromPoint = (ev) => {
    if (!activeColorSlot) return;
    const rect = wheel.getBoundingClientRect();
    const x = (ev.clientX - rect.left) * (wheel.width / rect.width) - r;
    const y = (ev.clie
