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
    title: 'WIFI AT THE REEF',
    panels: [
      { castIdx: 2, prop: '📶', line: 'Signal is at one bar. What is the password?', caption: 'Panel 1 • Shore Crab tries to connect.' },
      { castIdx: 0, prop: '🪸', line: 'Twelve clams. No, actual clams. Pay up.', caption: 'Panel 2 • Reef Fish charges roaming.' },
      { castIdx: 3, prop: '🐙', line: 'I have eight arms and still can’t type it.', caption: 'Panel 3 • Deep Octopus gives up.' }
    ]
  },
  {
    title: 'HORRIBLE LIFEGUARD ADVICE',
    panels: [
      { castIdx: 5, prop: '📣', line: 'If you see a shark, out-swim your friend!', caption: 'Panel 1 • Finn fails safety orientation.' },
      { castIdx: 1, prop: '🪱', line: 'Bold of you to assume I have legs.', caption: 'Panel 2 • Tide Worm checks the math.' },
      { castIdx: 4, prop: '🪵', line: 'I’m literally a log. I’m already winning.', caption: 'Panel 3 • Driftwood Perch stays smug.' }
    ]
  },
  {
    title: 'THE WORLD’S WORST FORECAST',
    panels: [
      { castIdx: 0, prop: '☀️', line: 'Forecast says sunny! Should I pack sunglasses?', caption: 'Panel 1 • Reef Fish trusts the app.' },
      { castIdx: 2, prop: '⛈️', line: 'It’s hailing sideways and a gull stole my lunch.', caption: 'Panel 2 • Shore Crab three seconds later.' },
      { castIdx: 3, prop: '☂️', line: '“Mostly clear” is just meteorologist for liar.', caption: 'Panel 3 • Deep Octopus files a complaint.' }
    ]
  },
  {
    title: 'GROUP CHAT AT 3 AM',
    panels: [
      { castIdx: 1, prop: '📱', line: 'U up? I found a shiny rock.', caption: 'Panel 1 • Tide Worm wakes the trench.' },
      { castIdx: 4, prop: '💤', line: 'I am a piece of wood. Please mute me.', caption: 'Panel 2 • Driftwood Perch is done.' },
      { castIdx: 5, prop: '🚨', line: 'Put the rock down and go to sleep.', caption: 'Panel 3 • Finn pulls rank.' }
    ]
  },
  {
    title: 'OCTOPUS SELF-CHECKOUT',
    panels: [
      { castIdx: 3, prop: '🛒', line: 'Unexpected item in the bagging area.', caption: 'Panel 1 • Deep Octopus triggers the alarm.' },
      { castIdx: 2, prop: '🦀', line: 'You scanned your own elbow four times.', caption: 'Panel 2 • Shore Crab reads the receipt.' },
      { castIdx: 0, prop: '🐠', line: 'Just call the human. Oh wait—bubbles.', caption: 'Panel 3 • Reef Fish remembers where they are.' }
    ]
  },
  {
    title: 'PARKING AT THE BEACH',
    panels: [
      { castIdx: 5, prop: '🅿️', line: 'Spot open right by the boardwalk!', caption: 'Panel 1 • Finn spots a miracle.' },
      { castIdx: 1, prop: '📐', line: 'That’s a bicycle rack. And a mailbox.', caption: 'Panel 2 • Tide Worm measures twice.' },
      { castIdx: 4, prop: '🚗', line: 'If I fits, I sits. Hazard lights on.', caption: 'Panel 3 • Driftwood Perch commits.' }
    ]
  },
  {
    title: 'SUNDAY DINNER NEGOTIATIONS',
    panels: [
      { castIdx: 2, prop: '🍽️', line: 'Who ordered the kelp salad with zero croutons?', caption: 'Panel 1 • Shore Crab holds the ticket.' },
      { castIdx: 3, prop: '🦑', line: 'I said “no croutons,” not “no personality.”', caption: 'Panel 2 • Deep Octopus objects.' },
      { castIdx: 0, prop: '💳', line: 'Split it evenly? Great, I’m paying in vibes.', caption: 'Panel 3 • Reef Fish vanishes.' }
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
    const y = (ev.clientY - rect.top) * (wheel.height / rect.height) - r;
    const dist = Math.min(r, Math.hypot(x, y));
    const angle = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
    const sat = Math.round((dist / r) * 100);
    const val = slider ? Number(slider.value) || 50 : 50;
    const hex = hslToHex(angle, sat, val);
    if (activeColorSlot === 'ceiling') state.ceilingColor = hex;
    else if (activeColorSlot === 'board') state.stickyBoardColor = hex;
    else if (activeColorSlot === 'reef') state.reefColor = hex;
    const cursor = document.getElementById('colorWheelCursor');
    if (cursor) {
      cursor.style.left = `${(r + x) / wheel.width * 100}%`;
      cursor.style.top = `${(r + y) / wheel.height * 100}%`;
    }
    const strip = document.getElementById('colorPreviewStrip');
    if (strip) {
      strip.style.background = hex;
      strip.textContent = hex.toUpperCase();
    }
    saveState();
  };
  let dragging = false;
  wheel.addEventListener('pointerdown', (e) => { dragging = true; applyFromPoint(e); });
  window.addEventListener('pointermove', (e) => { if (dragging) applyFromPoint(e); });
  window.addEventListener('pointerup', () => { dragging = false; });
}

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (x) => Math.round(x * 255).toString(16).padStart(2, '0');
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function openColorWheel(slot) {
  activeColorSlot = slot;
  document.getElementById('colorWheelPopover')?.classList.remove('hidden');
  render();
}

function closeColorWheel() {
  activeColorSlot = null;
  document.getElementById('colorWheelPopover')?.classList.add('hidden');
  render();
}

function getDisplayedNotes() {
  const ordered = getOrderedNotes();
  if (!state.pinnedOnlyFilter) return ordered;
  return ordered.filter((n) => Boolean(n.pinned));
}

function buildCollageSummaryText() {
  const allLayouts = getAllCollageLayouts();
  const collage = getCollageLayout();
  ensureCollageCaptions();
  const caption = state.collageCaptions[collage.key] || `${collage.label} Collage`;
  const ordered = getOrderedNotes();
  const pinned = ordered.filter((n) => Boolean(n.pinned));
  const lines = [
    `${state.userName || 'C0DA'}'s Board — ${collage.label} (${caption})`,
    `Layout: ${collage.label} (${collage.idx + 1}/${allLayouts.length}) • Notes: ${ordered.length} (${pinned.length} pinned)`
  ];
  if (pinned.length) {
    lines.push('Pinned:');
    pinned.forEach((n, idx) => {
      lines.push(`${idx + 1}. [${n.recipient || '@Myself'}] ${String(n.text || '').replace(/\s+/g, ' ').trim()}`);
    });
  }
  return lines.join('\n');
}

async function copyCollageSummary() {
  const summary = buildCollageSummaryText();
  const statusEl = document.getElementById('collageSummaryStatus');
  let copied = false;

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(summary);
      copied = true;
    } catch (_) { }
  }

  if (!copied) {
    try {
      const ta = document.createElement('textarea');
      ta.value = summary;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (_) { }
  }

  if (statusEl) {
    statusEl.textContent = copied
      ? 'Copied collage summary to clipboard.'
      : `Summary ready: ${summary.replace(/\n+/g, ' • ')}`;
  }
}

function exportBackupJson() {
  const payload = {
    app: 'vorTechS WAVE • v10',
    exportedAt: new Date().toISOString(),
    state,
    feedPosts
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `vortechs-wave-backup-${todayIso()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  const statusEl = document.getElementById('backupStatusText');
  if (statusEl) {
    statusEl.textContent = `Exported JSON backup (${todayIso()}) with ${(state.notes || []).length} notes, ${(state.customCollages || []).length} custom collages, and ${feedPosts.length} wave posts.`;
  }
}

function importBackupJson(input) {
  const file = input?.files && input.files[0];
  if (!file) return;
  const statusEl = document.getElementById('backupStatusText');
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      const nextState = parsed && typeof parsed.state === 'object' ? parsed.state : parsed;
      if (!nextState || typeof nextState !== 'object') {
        throw new Error('Invalid backup structure');
      }
      Object.assign(state, nextState);
      state.profilePhotoUrl = sanitizeImageDataUrl(state.profilePhotoUrl);
      state.idCardPhotoUrl = sanitizeImageDataUrl(state.idCardPhotoUrl);
      if (state.pinCode) state.pinCode = hashPinSync(state.pinCode);
      if (Array.isArray(state.notes)) {
        state.notes = state.notes.map((n) => ({
          ...n,
          color: sanitizeNoteColor(n.color),
          imageUrl: sanitizeImageDataUrl(n.imageUrl)
        }));
      }
      if (Array.isArray(state.customCrewSlides)) {
        state.customCrewSlides = state.customCrewSlides
          .map((s) => ({ ...s, img: sanitizeImageDataUrl(s.img) }))
          .filter((s) => Boolean(s.img));
      }
      if (Array.isArray(parsed.feedPosts)) {
        feedPosts = parsed.feedPosts.map((p, idx) => ({
          ...p,
          color: normalizeWavePostColor(p.color || WAVE_POST_COLORS[idx % WAVE_POST_COLORS.length])
        }));
        saveFeed();
      }
      editingNoteId = null;
      saveState();
      renderCrewSlideshow();
      syncCrewReelDisplay();
      tickClocks();
      renderSwimmerSearch();
      if (statusEl) {
        statusEl.textContent = `Restored backup from "${file.name}" (${(state.notes || []).length} notes, ${(state.customCollages || []).length} custom collages, ${feedPosts.length} wave posts).`;
      }
    } catch (_) {
      if (statusEl) {
        statusEl.textContent = 'Import failed: select a valid vorTechS WAVE JSON backup file.';
      }
    } finally {
      if (input) input.value = '';
    }
  };
  reader.readAsText(file);
}

/* ================= 7 BUILT-IN + UNIQUE CUSTOM COLLAGE SYSTEM ================= */
function computeCollageSignature(arrangement, cols, gap, tilt) {
  const cleanArr = String(arrangement || 'even-grid').trim();
  const isFlexArr = cleanArr === 'fan-deck';
  const isSingleColArr = cleanArr === 'vertical-stack' || cleanArr === 'horizontal-ribbon';
  const normCols = isFlexArr ? 'flex' : (isSingleColArr ? '1' : String(Math.max(1, Math.min(4, Number(cols) || 2))));
  const normGap = String(Math.max(0, Number(gap) || 12));
  const normTilt = String(tilt || 'none').trim();
  return `${cleanArr}|${normCols}|${normGap}|${normTilt}`;
}

function getAllCollageLayouts() {
  const customList = Array.isArray(state.customCollages) ? state.customCollages : [];
  const mappedCustom = customList.map((c) => ({
    key: c.key,
    label: c.label,
    arrangement: c.arrangement || 'even-grid',
    cols: Math.max(1, Math.min(4, Number(c.cols) || 2)),
    gap: Math.max(0, Number(c.gap) || 14),
    tilt: c.tilt || 'none',
    signature: c.signature || computeCollageSignature(c.arrangement, c.cols, c.gap, c.tilt),
    isCustom: true
  }));
  return [...BUILTIN_COLLAGE_LAYOUTS, ...mappedCustom];
}

function getCollageLayout() {
  const all = getAllCollageLayouts();
  const idx = ((Number(state.collageLayoutIndex) || 0) % all.length + all.length) % all.length;
  state.collageLayoutIndex = idx;
  return { idx, total: all.length, ...all[idx] };
}

function toggleCustomCollageBuilder() {
  const box = document.getElementById('customCollageBuilderBox');
  if (!box) return;
  box.classList.toggle('hidden');
  if (!box.classList.contains('hidden')) {
    document.getElementById('newCollageNameInput')?.focus();
  }
}

function addCustomCollage() {
  const nameInput = document.getElementById('newCollageNameInput');
  const arrSel = document.getElementById('newCollageArrangementSelect');
  const colsSel = document.getElementById('newCollageColsSelect');
  const gapSel = document.getElementById('newCollageGapSelect');
  const tiltSel = document.getElementById('newCollageTiltSelect');
  const statusEl = document.getElementById('collageSummaryStatus');

  const rawName = String(nameInput?.value || '').trim();
  if (!rawName) {
    if (statusEl) statusEl.textContent = 'Enter a unique name for your custom collage first.';
    return;
  }

  const allLayouts = getAllCollageLayouts();
  const duplicateName = allLayouts.find((item) => item.label.trim().toLowerCase() === rawName.toLowerCase());
  if (duplicateName) {
    if (statusEl) {
      statusEl.textContent = `Name "${rawName}" is already used by "${duplicateName.label}". Choose a different name.`;
    }
    return;
  }

  const arrangement = String(arrSel?.value || 'even-grid');
  const cols = Math.max(1, Math.min(4, Number(colsSel?.value) || 2));
  const gap = Math.max(0, Math.min(40, Number(gapSel?.value) || 14));
  const tilt = String(tiltSel?.value || 'none');
  const signature = computeCollageSignature(arrangement, cols, gap, tilt);

  const duplicateLayout = allLayouts.find((item) => item.signature === signature);
  if (duplicateLayout) {
    if (statusEl) {
      statusEl.textContent = `That exact layout matches "${duplicateLayout.label}". Change arrangement, columns, gap, or tilt to add a different layout.`;
    }
    return;
  }

  if (!Array.isArray(state.customCollages)) state.customCollages = [];
  const key = `custom-${Date.now()}`;
  state.customCollages.push({
    key,
    label: rawName,
    arrangement,
    cols,
    gap,
    tilt,
    signature
  });
  ensureCollageCaptions();
  state.collageCaptions[key] = `${rawName} Collage`;
  state.collageLayoutIndex = getAllCollageLayouts().length - 1;

  if (nameInput) nameInput.value = '';
  document.getElementById('customCollageBuilderBox')?.classList.add('hidden');
  saveState();
  if (statusEl) {
    statusEl.textContent = `Added custom collage "${rawName}" (${getAllCollageLayouts().length} total collages).`;
  }
}

function deleteCurrentCustomCollage() {
  const current = getCollageLayout();
  const statusEl = document.getElementById('collageSummaryStatus');
  if (!current.isCustom) return;

  state.customCollages = (state.customCollages || []).filter((c) => c.key !== current.key);
  if (state.collageCaptions && Object.prototype.hasOwnProperty.call(state.collageCaptions, current.key)) {
    delete state.collageCaptions[current.key];
  }
  state.collageLayoutIndex = Math.max(0, current.idx - 1);
  saveState();
  if (statusEl) {
    statusEl.textContent = `Removed custom collage "${current.label}".`;
  }
}

function ensureCollageCaptions() {
  if (!state.collageCaptions || typeof state.collageCaptions !== 'object') {
    state.collageCaptions = {};
  }
  getAllCollageLayouts().forEach((layout) => {
    if (typeof state.collageCaptions[layout.key] !== 'string' || !state.collageCaptions[layout.key].trim()) {
      state.collageCaptions[layout.key] = `${layout.label} Collage`;
    }
  });
}

function saveCollageCaption() {
  ensureCollageCaptions();
  const layout = getCollageLayout();
  const input = document.getElementById('collageCaptionInput');
  const val = String(input?.value || '').trim();
  state.collageCaptions[layout.key] = val || `${layout.label} Collage`;
  saveState();
}

function resetCollageCaption() {
  ensureCollageCaptions();
  const layout = getCollageLayout();
  state.collageCaptions[layout.key] = `${layout.label} Collage`;
  const input = document.getElementById('collageCaptionInput');
  if (input) input.value = state.collageCaptions[layout.key];
  saveState();
}

function cycleCollageLayout() {
  const all = getAllCollageLayouts();
  state.collageLayoutIndex = ((Number(state.collageLayoutIndex) || 0) + 1) % all.length;
  saveState();
}

function getOrderedNotes() {
  return Array.isArray(state.notes) ? [...state.notes] : [];
}

function reorderNotesById(fromId, toId) {
  if (!fromId || !toId || String(fromId) === String(toId)) return;
  const list = Array.isArray(state.notes) ? [...state.notes] : [];
  const fromIdx = list.findIndex((n) => String(n.id) === String(fromId));
  const toIdx = list.findIndex((n) => String(n.id) === String(toId));
  if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) return;
  const [moved] = list.splice(fromIdx, 1);
  list.splice(toIdx, 0, moved);
  state.notes = list;
  saveState();
  const statusEl = document.getElementById('collageSummaryStatus');
  if (statusEl) {
    statusEl.textContent = 'Updated note order for your custom collage.';
  }
}

function moveNoteStep(id, delta) {
  const list = Array.isArray(state.notes) ? [...state.notes] : [];
  const idx = list.findIndex((n) => String(n.id) === String(id));
  if (idx < 0) return;
  const nextIdx = idx + delta;
  if (nextIdx < 0 || nextIdx >= list.length) return;
  const [moved] = list.splice(idx, 1);
  list.splice(nextIdx, 0, moved);
  state.notes = list;
  saveState();
}

function clearNoteDragClasses() {
  document.querySelectorAll('#cleanNotesGrid .note-tile').forEach((card) => {
    card.classList.remove('is-dragging', 'is-drag-over');
  });
}

function setupNoteDragAndDrop() {
  const grid = document.getElementById('cleanNotesGrid');
  if (!grid) return;

  grid.querySelectorAll('.note-tile[data-note-id]').forEach((tile) => {
    const noteId = tile.getAttribute('data-note-id');
    if (!noteId || String(editingNoteId) === String(noteId)) return;

    tile.addEventListener('dragstart', (ev) => {
      if (ev.target && ev.target.closest('button, input, select, textarea')) {
        ev.preventDefault();
        return;
      }
      draggedNoteId = noteId;
      tile.classList.add('is-dragging');
      if (ev.dataTransfer) {
        ev.dataTransfer.effectAllowed = 'move';
        ev.dataTransfer.setData('text/plain', noteId);
      }
    });

    tile.addEventListener('dragover', (ev) => {
      if (!draggedNoteId || draggedNoteId === noteId) return;
      ev.preventDefault();
      if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'move';
      tile.classList.add('is-drag-over');
    });

    tile.addEventListener('dragleave', () => {
      tile.classList.remove('is-drag-over');
    });

    tile.addEventListener('drop', (ev) => {
      ev.preventDefault();
      const sourceId = draggedNoteId || (ev.dataTransfer ? ev.dataTransfer.getData('text/plain') : '');
      clearNoteDragClasses();
      draggedNoteId = null;
      if (sourceId && sourceId !== noteId) {
        reorderNotesById(sourceId, noteId);
      }
    });

    tile.addEventListener('dragend', () => {
      draggedNoteId = null;
      clearNoteDragClasses();
    });

    const grip = tile.querySelector('.note-drag-grip');
    if (grip) {
      grip.addEventListener('touchstart', () => {
        touchDraggingNoteId = noteId;
        touchHoverNoteId = null;
        tile.classList.add('is-dragging');
      }, { passive: true });

      grip.addEventListener('touchmove', (ev) => {
        if (!touchDraggingNoteId) return;
        if (ev.cancelable) ev.preventDefault();
        const touch = ev.touches && ev.touches[0];
        if (!touch) return;
        const under = document.elementFromPoint(touch.clientX, touch.clientY);
        const overTile = under ? under.closest('#cleanNotesGrid .note-tile[data-note-id]') : null;
        const overId = overTile ? overTile.getAttribute('data-note-id') : null;
        grid.querySelectorAll('.note-tile').forEach((el) => el.classList.remove('is-drag-over'));
        if (overTile && overId && overId !== touchDraggingNoteId) {
          overTile.classList.add('is-drag-over');
          touchHoverNoteId = overId;
        } else {
          touchHoverNoteId = null;
        }
      }, { passive: false });

      const finishTouchDrag = () => {
        if (!touchDraggingNoteId) return;
        const fromId = touchDraggingNoteId;
        const toId = touchHoverNoteId;
        touchDraggingNoteId = null;
        touchHoverNoteId = null;
        clearNoteDragClasses();
        if (fromId && toId && fromId !== toId) {
          reorderNotesById(fromId, toId);
        }
      };

      grip.addEventListener('touchend', finishTouchDrag);
      grip.addEventListener('touchcancel', finishTouchDrag);
    }
  });
}

function togglePinNote(id) {
  const list = Array.isArray(state.notes) ? [...state.notes] : [];
  const idx = list.findIndex((n) => String(n.id) === String(id));
  if (idx < 0) return;
  const target = list[idx];
  target.pinned = !Boolean(target.pinned);
  if (target.pinned && idx > 0) {
    list.splice(idx, 1);
    list.unshift(target);
    state.notes = list;
  }
  saveState();
}

function startEditNote(id) {
  const target = (state.notes || []).find((n) => String(n.id) === String(id));
  if (!target) return;
  editingNoteId = String(id);
  render();
  const ta = document.getElementById(`editNoteText-${escapeHtml(id)}`);
  if (ta) ta.focus();
}

function cancelEditNote() {
  editingNoteId = null;
  render();
}

function saveEditNote(id) {
  const target = (state.notes || []).find((n) => String(n.id) === String(id));
  if (!target) return;
  const ta = document.getElementById(`editNoteText-${escapeHtml(id)}`);
  const shapeSel = document.getElementById(`editNoteShape-${escapeHtml(id)}`);
  const fontSel = document.getElementById(`editNoteFont-${escapeHtml(id)}`);
  const colorSel = document.getElementById(`editNoteColor-${escapeHtml(id)}`);
  const nextText = String(ta?.value || '').trim();
  if (nextText) target.text = nextText;
  if (shapeSel) target.shape = normalizeNoteShape(shapeSel.value);
  if (fontSel) target.font = normalizeNoteFont(fontSel.value);
  if (colorSel && colorSel.value) target.color = sanitizeNoteColor(colorSel.value);
  target.editedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  editingNoteId = null;
  saveState();
}

function isElementVisibleForLightbox(el) {
  if (!(el instanceof Element)) return false;
  if (el.closest('.hidden')) return false;
  let cur = el;
  while (cur && cur !== document.body) {
    const style = window.getComputedStyle(cur);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    cur = cur.parentElement;
  }
  return true;
}

function openImageLightbox(src, caption = 'Expanded Photo', sourceImgEl = null) {
  const cleanSrc = sanitizeImageDataUrl(src);
  if (!cleanSrc) return;
  if (sourceImgEl instanceof Element) {
    if (!isElementVisibleForLightbox(sourceImgEl)) return;
    const isDataSvg = cleanSrc.startsWith('data:image/svg+xml');
    if (!isDataSvg && sourceImgEl.complete && sourceImgEl.naturalWidth === 0) return;
  }
  const modal = document.getElementById('imageLightboxModal');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (img) {
    img.src = cleanSrc;
    img.alt = caption;
  }
  if (cap) cap.textContent = caption;
  if (modal) modal.classList.remove('hidden');
}

function closeImageLightbox() {
  const modal = document.getElementById('imageLightboxModal');
  const img = document.getElementById('lightboxImg');
  if (modal) modal.classList.add('hidden');
  if (img) img.src = '';
}

function handleHeaderAvatarClick(chipEl) {
  const safeProfileUrl = sanitizeImageDataUrl(state.profilePhotoUrl);
  const equippedAvatar = LOCKER_CATALOG.find(
    (item) => item.slot === 'avatar' && state.equippedItems.includes(item.id)
  );
  if (safeProfileUrl) {
    const imgEl = chipEl ? chipEl.querySelector('img') : null;
    openImageLightbox(safeProfileUrl, `${state.userName || 'C0DA'} • Profile Picture`, imgEl || chipEl);
    return;
  }
  const fallbackAvatarSvg = makeCrewSvgDataUri(
    state.userName || 'C0DA',
    'PROFILE PICTURE',
    '#38bdf8',
    '#2dd4bf',
    equippedAvatar ? equippedAvatar.icon : '🏄'
  );
  openImageLightbox(fallbackAvatarSvg, `${state.userName || 'C0DA'} • Profile Picture`, chipEl);
}

function openProfilePhotoPicker() {
  switchView('harbor');
  switchHarborTab('settings');
  const input = document.getElementById('profilePhotoInput');
  if (input) {
    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      try { input.click(); } catch (_) { }
    }, 150);
  }
}

async function uploadProfilePhoto(input) {
  const file = input?.files && input.files[0];
  if (!file) return;
  const cleanUrl = await readCompressedImageFile(file, 480, 0.84);
  if (cleanUrl) {
    state.profilePhotoUrl = cleanUrl;
    saveState();
  }
  if (input) input.value = '';
}

async function uploadIdCardPhoto(input) {
  const file = input?.files && input.files[0];
  if (!file) return;
  const cleanUrl = await readCompressedImageFile(file, 640, 0.84);
  if (cleanUrl) {
    state.idCardPhotoUrl = cleanUrl;
    saveState();
  }
  if (input) input.value = '';
}

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function yesterdayIso() {
  const d = new Date(Date.now() - 86400000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function currentMonthKey() {
  return todayIso().slice(0, 7);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatShuffledText(str) {
  const raw = String(str || '');
  const fonts = [
    'Georgia, serif',
    '"Courier New", monospace',
    'Impact, sans-serif',
    '"Comic Sans MS", cursive',
    'system-ui, sans-serif'
  ];
  return raw.split('').map((ch, idx) => {
    if (ch === '\n') return '<br>';
    if (ch === ' ') return ' ';
    const f = fonts[(idx * 7 + raw.length) % fonts.length];
    const rot = ((idx % 5) - 2) * 2.2;
    return `<span style="display:inline-block; font-family:${f};transform:rotate(${rot}deg);">${escapeHtml(ch)}</span>`;
  }).join('');
}

function normalizeNoteFont(font) {
  const allowed = ['default', 'shuffle', 'typewriter', 'stencil', 'serif'];
  const key = String(font || 'default').toLowerCase();
  return allowed.includes(key) ? key : 'default';
}

function getNoteFontCss(fontKey) {
  const map = {
    default: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    shuffle: '"Comic Sans MS", "Trebuchet MS", Georgia, sans-serif',
    typewriter: '"Courier New", Courier, monospace',
    stencil: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
    serif: 'Georgia, Cambria, "Times New Roman", Times, serif'
  };
  return map[normalizeNoteFont(fontKey)] || map.default;
}

function getStreakShellReward(streak) {
  return Math.max(1, Math.min(15, Number(streak) || 1));
}

function syncMonthlyLives() {
  const mk = currentMonthKey();
  if (!state.monthlyLifeTracker || typeof state.monthlyLifeTracker !== 'object') {
    state.monthlyLifeTracker = { monthKey: mk, relapsesThisMonth: 0, subscriptionRequired: false };
  }
  if (state.monthlyLifeTracker.monthKey !== mk) {
    state.monthlyLifeTracker.monthKey = mk;
    state.monthlyLifeTracker.relapsesThisMonth = 0;
    if (!state.monthlyLifeTracker.subscriptionRequired) state.extraLives = 3;
  }
  const used = Math.max(0, Math.min(3, Number(state.monthlyLifeTracker.relapsesThisMonth) || 0));
  state.monthlyLifeTracker.relapsesThisMonth = used;
  state.monthlyLifeTracker.subscriptionRequired = Boolean(state.monthlyLifeTracker.subscriptionRequired) || used >= 3;
  state.extraLives = state.monthlyLifeTracker.subscriptionRequired ? 0 : Math.max(0, 3 - used);
}

function loadFeed() {
  try {
    const raw = localStorage.getItem(FEED_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        feedPosts = parsed.map((p, idx) => ({
          ...p,
          color: normalizeWavePostColor(p.color || WAVE_POST_COLORS[idx % WAVE_POST_COLORS.length])
        }));
        return;
      }
    }
  } catch (_) { }
  feedPosts = [
    {
      id: 'seed-1',
      author: 'Harbor Keeper',
      day: 'Day 14',
      tag: '#Milestone',
      color: '#c4b5fd',
      text: 'Steady morning check-in: protected my sleep, kept my streak intact, and passed on old habits.',
      cheers: 4
    },
    {
      id: 'seed-2',
      author: 'Tide Runner',
      day: 'Day 5',
      tag: '#UrgePassed',
      color: '#fdba74',
      text: 'Had a heavy urge around 7pm, ran a 4-7-8 breath cycle instead, and held the line.',
      cheers: 3
    },
    {
      id: 'seed-3',
      author: 'vorTechS CREW',
      day: 'Crew Watch',
      tag: '#CrewShoutout',
      color: '#bef264',
      text: 'Welcome to the Community Wave Board — everyone here is vorTechS CREW backing each other to stay sober.',
      cheers: 7
    }
  ];
}

function saveFeed() {
  try {
    localStorage.setItem(FEED_STORAGE_KEY, JSON.stringify(feedPosts));
  } catch (_) { }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        Object.assign(state, parsed);
      }
    }
  } catch (_) { }
  if (!state.startDate) state.startDate = todayIso();
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(String(state.startTime || ''))) state.startTime = '00:00';
  if (!state.streakDays || Number(state.streakDays) < 1) state.streakDays = 1;
  if (typeof state.codaQuoteIndex !== 'number') {
    state.codaQuoteIndex = Number(state.proverbIndex) || 0;
  }
  if (state.pinCode) state.pinCode = hashPinSync(state.pinCode);
  state.profilePhotoUrl = sanitizeImageDataUrl(state.profilePhotoUrl);
  state.idCardPhotoUrl = sanitizeImageDataUrl(state.idCardPhotoUrl);
  state.ceilingColor = normalizeHex6(state.ceilingColor, '#07284a');
  state.stickyBoardColor = normalizeHex6(state.stickyBoardColor, '#062547');
  state.reefColor = normalizeHex6(state.reefColor, '#062b52');
  state.boardBackdrop = normalizeBoardBackdrop(state.boardBackdrop);
  state.ollamaModel = String(state.ollamaModel || OLLAMA_MODEL).trim() || OLLAMA_MODEL;
  state.pinnedOnlyFilter = Boolean(state.pinnedOnlyFilter);
  if (!Array.isArray(state.customCollages)) state.customCollages = [];
  if (!Array.isArray(state.customCrewSlides)) state.customCrewSlides = [];
  state.customCrewSlides = state.customCrewSlides
    .map((s) => ({ ...s, img: sanitizeImageDataUrl(s.img) }))
    .filter((s) => Boolean(s.img));
  state.dailyLogoCycleLimit = normalizeDailyCycleLimit(state.dailyLogoCycleLimit);
  state.reelCyclePace = normalizeReelPace(state.reelCyclePace);
  enforceDailyLogoCycleLimit();
  if (typeof state.lastChimedHourKey !== 'string') state.lastChimedHourKey = '';
  if (!state.crewScores || typeof state.crewScores !== 'object') {
    state.crewScores = { c0da: { score: 24, scoreReachedAt: BASE_TS + 120000 } };
  }
  if (!Array.isArray(state.notes)) state.notes = [];
  state.notes = state.notes.map((n) => ({
    ...n,
    color: sanitizeNoteColor(n.color),
    imageUrl: sanitizeImageDataUrl(n.imageUrl)
  }));
  if (!Array.isArray(state.chopLogs)) state.chopLogs = [];
  if (!Array.isArray(state.ownedItems)) state.ownedItems = ['driftwood', 'reef-fish'];
  if (!Array.isArray(state.equippedItems)) state.equippedItems = ['driftwood', 'reef-fish'];
  if (!state.sobrietyAnchor || typeof state.sobrietyAnchor !== 'object') {
    state.sobrietyAnchor = { statement: '', pillars: [], lastConfirmedDate: null };
  }
  if (!Array.isArray(state.sobrietyAnchor.pillars)) {
    state.sobrietyAnchor.pillars = ['Clear mind & steady mood', 'Self-respect & integrity'];
  }
  if (!state.deckSavings || typeof state.deckSavings !== 'object') {
    state.deckSavings = { dailyMoney: 0, dailyHours: 0 };
  }
  getCollageLayout();
  ensureCollageCaptions();
  syncMonthlyLives();
  loadFeed();
}

function saveState() {
  ensureCollageCaptions();
  syncMonthlyLives();
  enforceDailyLogoCycleLimit();
  state.reelCyclePace = normalizeReelPace(state.reelCyclePace);
  state.ollamaModel = String(state.ollamaModel || OLLAMA_MODEL).trim() || OLLAMA_MODEL;
  state.proverbIndex = Number(state.codaQuoteIndex) || 0;
  const storageResult = writeStorageWithQuotaGuard();
  persistLogosToDb(state.customCrewSlides);
  render();
  return storageResult;
}

function syncHeaderHeight() {
  const bar = document.getElementById('topBar');
  if (!bar) return;
  const h = Math.ceil(bar.getBoundingClientRect().height);
  if (h > 0) document.documentElement.style.setProperty('--header-h', `${h}px`);
}

function stopBubbleLoop(clearArena = true) {
  if (bubbleTimer) {
    clearInterval(bubbleTimer);
    bubbleTimer = null;
  }
  bubbleRunning = false;
  if (clearArena) bubblesList = [];
  const btn = document.getElementById('bubbleToggleBtn');
  if (btn) btn.textContent = 'Start Round';
  renderBubbles();
}

function stopClick5Loop() {
  if (click5Timer) {
    clearInterval(click5Timer);
    click5Timer = null;
  }
  click5Running = false;
  const padBtn = document.getElementById('click5PadBtn');
  const startBtn = document.getElementById('click5StartBtn');
  if (padBtn) padBtn.disabled = true;
  if (startBtn) startBtn.disabled = false;
}

function switchView(tab) {
  if (tab !== 'harbor') {
    stopBubbleLoop(true);
    stopClick5Loop();
  }
  ['today', 'steady', 'board', 'harbor', 'weather'].forEach((name) => {
    const el = document.getElementById(`view-${name}`);
    if (el) el.classList.toggle('hidden', name !== tab);
  });
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-tab') === tab);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (tab === 'weather') {
    renderDailySeaComic();
    if (!weatherLoadedOnce) {
      initWeatherTab();
    }
  }
}

function jumpToSteadySOS() {
  switchView('steady');
  const box = document.getElementById('sosDrawerBox');
  if (box) box.classList.remove('hidden');
}

function toggleSosDrawer() {
  const box = document.getElementById('sosDrawerBox');
  if (box) box.classList.toggle('hidden');
}

function switchBoardSub(sub) {
  const isPersonal = sub === 'personal';
  document.getElementById('boardPersonalPane')?.classList.toggle('hidden', !isPersonal);
  document.getElementById('boardFeedPane')?.classList.toggle('hidden', isPersonal);
  document.getElementById('subPersonalBtn')?.classList.toggle('is-active', isPersonal);
  document.getElementById('subFeedBtn')?.classList.toggle('is-active', !isPersonal);
  if (!isPersonal) {
    renderCrewSlideshow();
    syncCrewReelDisplay();
    renderTop3CrewDraw();
    renderSwimmerSearch();
  }
}

function switchHarborTab(tab) {
  if (tab !== 'games') {
    stopBubbleLoop(true);
    stopClick5Loop();
  }
  if (tab !== 'settings') {
    activeColorSlot = null;
    document.getElementById('colorWheelPopover')?.classList.add('hidden');
  }
  document.getElementById('harborReefPane')?.classList.toggle('hidden', tab !== 'reef');
  document.getElementById('harborGamesPane')?.classList.toggle('hidden', tab !== 'games');
  document.getElementById('harborSettingsPane')?.classList.toggle('hidden', tab !== 'settings');
  document.getElementById('harborReefBtn')?.classList.toggle('is-active', tab === 'reef');
  document.getElementById('harborGamesBtn')?.classList.toggle('is-active', tab === 'games');
  document.getElementById('harborSettingsBtn')?.classList.toggle('is-active', tab === 'settings');
}

/* ================= vorTechS CREW DIRECTORY & WEEKLY TOP-3 DRAW ================= */
function getAllCrewMembers() {
  const map = new Map();
  const currentName = state.userName || 'C0DA';
  const userKey = currentName.toLowerCase();
  const userScoreEntry = state.crewScores?.[userKey] || state.crewScores?.c0da || { score: 24, scoreReachedAt: BASE_TS + 120000 };

  map.set(userKey, {
    name: currentName,
    handle: `@${userKey.replace(/[^a-z0-9_]/g, '') || 'crew'}`,
    role: 'You • vorTechS CREW',
    score: Number(userScoreEntry.score) || 0,
    scoreReachedAt: Number(userScoreEntry.scoreReachedAt) || BASE_TS + 120000
  });

  CREW_ROSTER.forEach((s) => {
    const key = s.name.toLowerCase();
    if (!map.has(key)) {
      const saved = state.crewScores?.[key];
      map.set(key, {
        ...s,
        score: saved ? Number(saved.score) : s.score,
        scoreReachedAt: saved ? Number(saved.scoreReachedAt) : s.scoreReachedAt
      });
    }
  });

  (feedPosts || []).forEach((p, idx) => {
    const author = String(p.author || '').trim();
    if (!author) return;
    const key = author.toLowerCase();
    if (!map.has(key)) {
      map.set(key, {
        name: author,
        handle: `@${key.replace(/[^a-z0-9_]/g, '') || 'crew'}`,
        role: `${p.day || 'CREW'} • vorTechS CREW`,
        score: 10 + (Number(p.cheers) || 0),
        scoreReachedAt: BASE_TS + 360000 + idx * 1000
      });
    }
  });

  return Array.from(map.values());
}

function getSortedCrewStandings() {
  return getAllCrewMembers().sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.scoreReachedAt - b.scoreReachedAt;
  });
}

function boostMyCrewScore() {
  const currentName = state.userName || 'C0DA';
  const userKey = currentName.toLowerCase();
  if (!state.crewScores || typeof state.crewScores !== 'object') state.crewScores = {};
  const prev = state.crewScores[userKey] || state.crewScores.c0da || { score: 24, scoreReachedAt: BASE_TS + 120000 };
  const nextScore = (Number(prev.score) || 0) + 1;
  const nowTs = Date.now();
  state.crewScores[userKey] = { score: nextScore, scoreReachedAt: nowTs };
  if (userKey !== 'c0da') delete state.crewScores.c0da;
  const statusEl = document.getElementById('weeklyDrawStatus');
  if (statusEl) {
    statusEl.textContent = `${currentName} hit ${nextScore} pts at ${new Date(nowTs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} (timestamp locked for tie-breaks).`;
  }
  saveState();
}

function runWeeklyLogoDraw() {
  const top3 = getSortedCrewStandings().slice(0, 3);
  if (!top3.length) return;
  const picked = top3[Math.floor(Math.random() * top3.length)];
  const sameScoreTies = getAllCrewMembers().filter((m) => m.score === picked.score);
  const tieNote = sameScoreTies.length > 1
    ? ` (won ${picked.score}-pt tie-breaker by reaching it first at ${new Date(picked.scoreReachedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`
    : '';
  state.weeklyWinnerName = picked.name;
  state.weeklyWinnerReason = `${picked.name} (${picked.score} pts)${tieNote}`;
  saveState();
}

async function submitWinnerCrewLogo(input) {
  const file = input?.files && input.files[0];
  if (!file) return;
  const winnerName = state.weeklyWinnerName || getSortedCrewStandings()[0]?.name || (state.userName || 'C0DA');
  const cleanUrl = await readCompressedImageFile(file, 520, 0.72);
  if (cleanUrl) {
    appendCustomCrewSlide(
      {
        title: `vorTechS CREW • Sunday Spotlight (${winnerName})`,
        sub: `Weekly Top-3 Winner • ${file.name.replace(/\.[^/.]+$/, '').slice(0, 22)}`,
        img: cleanUrl,
        isWeeklyWinner: true,
        winnerName,
        addedDate: todayIso()
      },
      `Saved ${winnerName}'s winning vorTechS logo — it stays locked on screen for all of Sunday!`
    );
  }
  if (input) input.value = '';
}

function renderTop3CrewDraw() {
  const standings = getSortedCrewStandings();
  const top3 = standings.slice(0, 3);
  const grid = document.getElementById('top3LadderGrid');
  const badge = document.getElementById('weeklyWinnerBadge');
  const statusEl = document.getElementById('weeklyDrawStatus');

  if (badge) {
    badge.textContent = state.weeklyWinnerName
      ? `Winner: ${state.weeklyWinnerName}`
      : `Top 3 Pool (${top3.length})`;
  }

  if (grid) {
    grid.innerHTML = top3.map((m, idx) => {
      const isWinner = state.weeklyWinnerName && state.weeklyWinnerName.toLowerCase() === m.name.toLowerCase();
      const reachedStr = new Date(m.scoreReachedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      return `
            <div class="top3-card ${isWinner ? 'is-winner' : ''}">
              <div style="display:flex; justify-content:space-between; align-items:center; font-weight:800;">
                <span>#${idx + 1} ${escapeHtml(m.name)}</span>
                <span class="badge ${isWinner ? 'is-gold' : ''}">${m.score} pts</span>
              </div>
              <span style="color:var(--text-secondary); font-size:0.74rem;">Reached ${reachedStr} • ${escapeHtml(m.role)}</span>
            </div>
          `;
    }).join('');
  }

  if (statusEl && state.weeklyWinnerReason && !statusEl.textContent) {
    statusEl.textContent = `Selected for Sunday Spotlight: ${state.weeklyWinnerReason}.`;
  }
}

function selectSwimmerQuery(text) {
  const input = document.getElementById('swimmerSearchInput');
  if (input) input.value = text;
  renderSwimmerSearch();
}

function clearSwimmerSearch() {
  const input = document.getElementById('swimmerSearchInput');
  if (input) input.value = '';
  renderSwimmerSearch();
}

function renderSwimmerSearch() {
  const query = String(document.getElementById('swimmerSearchInput')?.value || '').trim().toLowerCase();
  const chipsEl = document.getElementById('swimmerDirectoryChips');
  const countBadge = document.getElementById('swimmerMatchCount');

  const members = getAllCrewMembers().filter((s) => {
    if (!query) return true;
    return (
      s.name.toLowerCase().includes(query) ||
      s.handle.toLowerCase().includes(query) ||
      s.role.toLowerCase().includes(query)
    );
  });

  if (chipsEl) {
    chipsEl.innerHTML = members.length
      ? members.map((s) => `
            <button type="button" class="swimmer-chip" onclick="selectSwimmerQuery('${escapeHtml(s.name)}')">
              <span>⚓ ${escapeHtml(s.name)}</span>
              <span style="opacity:0.78;">${escapeHtml(s.handle)} • ${s.score}p</span>
            </button>
          `).join('')
      : '<span class="card-sub" style="margin:0;">No matching vorTechS CREW members found.</span>';
  }

  const filteredPosts = renderFeed(query);
  if (countBadge) {
    countBadge.textContent = query
      ? `${members.length} CREW • ${filteredPosts.length} post${filteredPosts.length === 1 ? '' : 's'}`
      : `${members.length} CREW members • ${filteredPosts.length} posts`;
  }
}

/* ================= CREW SLIDESHOW & VIDEO SNIPPETS ================= */
function renderCrewSlideshow() {
  const slides = getAllCrewSlides();
  const card = document.getElementById('crewSlideshowCard');
  const pillRow = document.getElementById('crewSlidePillRow');
  const img = document.getElementById('crewSlideImg');
  const emptyState = document.getElementById('crewSlideEmptyState');
  const title = document.getElementById('crewSlideTitle');
  const sub = document.getElementById('crewSlideSub');
  const counter = document.getElementById('crewSlideCounter');
  const dots = document.getElementById('crewSlideDots');
  const autoBtn = document.getElementById('crewSlideAutoBtn');
  const previewBtn = document.getElementById('sundayPreviewToggleBtn');
  const cycleSelect = document.getElementById('dailyLogoCycleSelect');

  if (cycleSelect) cycleSelect.value = String(normalizeDailyCycleLimit(state.dailyLogoCycleLimit));
  if (previewBtn) {
    previewBtn.textContent = sundayPreviewOverride ? 'Exit Sunday Preview' : 'Preview Sunday Lock';
    previewBtn.classList.toggle('btn-primary', sundayPreviewOverride);
    previewBtn.classList.toggle('btn-secondary', !sundayPreviewOverride);
  }

  if (!slides.length) {
    crewSlideIdx = 0;
    if (card) card.classList.remove('is-sunday-winner');
    if (pillRow) {
      pillRow.innerHTML = '';
      pillRow.classList.add('hidden');
    }
    if (img) {
      img.removeAttribute('src');
      img.classList.add('hidden');
    }
    if (emptyState) emptyState.classList.remove('hidden');
    if (title) title.classList.add('hidden');
    if (sub) sub.classList.add('hidden');
    if (counter) {
      counter.textContent = '0 Logos';
      counter.classList.remove('is-gold');
    }
    if (autoBtn) {
      autoBtn.textContent = crewSlideAuto ? 'Pause' : 'Auto';
      autoBtn.disabled = true;
    }
    if (dots) dots.innerHTML = '';
    return;
  }

  const sundayLocked = isSundaySpotlightActive();
  const winnerInfo = getCurrentWeeklyWinnerSlideInfo();

  if (sundayLocked && winnerInfo) {
    crewSlideIdx = winnerInfo.index;
  } else {
    crewSlideIdx = ((crewSlideIdx % slides.length) + slides.length) % slides.length;
  }

  const slide = slides[crewSlideIdx];
  const isNewToday = Boolean(slide.addedDate && slide.addedDate === todayIso());
  const isWinnerSlide = Boolean(slide.isWeeklyWinner);

  if (card) card.classList.toggle('is-sunday-winner', sundayLocked);
  if (emptyState) emptyState.classList.add('hidden');
  if (img) {
    img.src = slide.img;
    img.classList.remove('hidden');
  }
  if (title) {
    title.textContent = slide.title;
    title.classList.remove('hidden');
  }
  if (sub) {
    sub.textContent = slide.sub;
    sub.classList.remove('hidden');
  }

  if (pillRow) {
    const tags = [];
    if (sundayLocked) {
      tags.push('<span class="crew-mini-tag is-gold">🏆 Sunday Winner Lock • All Day</span>');
    } else if (isWinnerSlide) {
      tags.push('<span class="crew-mini-tag is-gold">🏆 Weekly Winner Logo</span>');
    }
    if (isNewToday) {
      tags.push('<span class="crew-mini-tag">✨ New Daily Drop</span>');
    }
    pillRow.innerHTML = tags.join('');
    pillRow.classList.toggle('hidden', tags.length === 0);
  }

  if (counter) {
    counter.textContent = sundayLocked
      ? 'SUN LOCK'
      : `${crewSlideIdx + 1} / ${slides.length}`;
    counter.classList.toggle('is-gold', sundayLocked || isWinnerSlide);
  }
  if (autoBtn) {
    autoBtn.textContent = sundayLocked ? 'Sunday Lock' : (crewSlideAuto ? 'Pause' : 'Auto');
    autoBtn.disabled = sundayLocked;
  }
  if (dots) {
    dots.innerHTML = slides.map((_, i) => `
          <button type="button" class="crew-dot ${i === crewSlideIdx ? 'is-active' : ''}" onclick="goToCrewSlide(${i})" aria-label="Slide ${i + 1}"></button>
        `).join('');
  }
}

function expandCurrentCrewLogo() {
  const slides = getAllCrewSlides();
  if (!slides.length) return;
  const idx = ((crewSlideIdx % slides.length) + slides.length) % slides.length;
  const slide = slides[idx];
  const imgEl = document.getElementById('crewSlideImg');
  if (!slide || !slide.img) return;
  openImageLightbox(slide.img, slide.title || 'vorTechS CREW Logo', imgEl);
}

function stepCrewSlide(dir) {
  if (isSundaySpotlightActive()) {
    sundayPreviewOverride = false;
  }
  const slides = getAllCrewSlides();
  if (!slides.length) return;
  crewSlideIdx = (crewSlideIdx + dir + slides.length) % slides.length;
  renderCrewSlideshow();
}

function goToCrewSlide(i) {
  if (isSundaySpotlightActive()) {
    sundayPreviewOverride = false;
  }
  const slides = getAllCrewSlides();
  if (!slides.length) return;
  crewSlideIdx = i;
  renderCrewSlideshow();
}

function startCrewSlideTimer() {
  if (crewSlideTimer) clearInterval(crewSlideTimer);
  if (!crewSlideAuto) return;
  crewSlideTimer = setInterval(() => {
    if (document.visibilityState === 'visible') {
      if (isSundaySpotlightActive()) {
        renderCrewSlideshow();
      } else if (getAllCrewSlides().length > 1) {
        stepCrewSlide(1);
      }
    }
  }, 3400);
}

function toggleCrewSlideAuto() {
  if (isSundaySpotlightActive() || !getAllCrewSlides().length) return;
  crewSlideAuto = !crewSlideAuto;
  const btn = document.getElementById('crewSlideAutoBtn');
  if (btn) btn.textContent = crewSlideAuto ? 'Pause' : 'Auto';
  startCrewSlideTimer();
}

async function uploadCrewLogo(input) {
  const file = input?.files && input.files[0];
  if (!file) return;
  const cleanUrl = await readCompressedImageFile(file, 520, 0.72);
  if (cleanUrl) {
    sundayPreviewOverride = false;
    appendCustomCrewSlide({
      title: `vorTechS CREW • ${file.name.replace(/\.[^/.]+$/, '').slice(0, 22)}`,
      sub: `Uploaded Logo • ${todayIso()}`,
      img: cleanUrl,
      addedDate: todayIso()
    });
  }
  if (input) input.value = '';
}

function switchCrewReel(dir) {
  const items = getAllCrewMediaItems();
  if (!items.length) return;
  crewMediaIdx = (crewMediaIdx + dir + items.length) % items.length;
  crewReelCycleAccum = 0;
  syncCrewReelDisplay(true);
}

function toggleCrewReelPlay() {
  const items = getAllCrewMediaItems();
  const current = items[crewMediaIdx];
  const btn = document.getElementById('crewReelPlayBtn');
  const vid = document.getElementById('crewCustomVideo');
  if (current && current.kind === 'video' && vid) {
    if (vid.paused) {
      crewReelPlaying = true;
      vid.play().catch(() => { });
      if (btn) btn.textContent = 'Pause';
    } else {
      crewReelPlaying = false;
      vid.pause();
      if (btn) btn.textContent = 'Play';
    }
    syncCrewReelDisplay();
    return;
  }
  crewReelPlaying = !crewReelPlaying;
  syncCrewReelDisplay();
}

async function uploadCrewVideo(input) {
  const file = input?.files && input.files[0];
  if (!file) return;
  await saveCrewVideoRecord(file);
  if (input) input.value = '';
}

function isCrewReelActive() {
  if (document.visibilityState !== 'visible') return false;
  const feedPane = document.getElementById('boardFeedPane');
  const boardView = document.getElementById('view-board');
  if (!feedPane || !boardView) return false;
  return !feedPane.classList.contains('hidden') && !boardView.classList.contains('hidden');
}

function animateCrewReel() {
  const canvas = document.getElementById('crewReelCanvas');
  const items = getAllCrewMediaItems();
  const current = items[crewMediaIdx];
  if (canvas && (!current || current.kind === 'reel') && isCrewReelActive()) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const w = canvas.width;
      const h = canvas.height;
      const reel = (current && current.reel) || CREW_REELS[0];
      const pace = getReelPaceMultiplier();
      if (crewReelPlaying) {
        crewReelPhase += reel.speed;
        crewReelCycleAccum += Math.abs(reel.speed) * pace;
        if (crewReelCycleAccum >= Math.PI * 2 && items.length > 1) {
          crewReelCycleAccum = 0;
          switchCrewReel(1);
          requestAnimationFrame(animateCrewReel);
          return;
        }
      }

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#031122');
      grad.addColorStop(1, reel.c1);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let layer = 0; layer < 3; layer += 1) {
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 12) {
          const y = h * (0.52 + layer * 0.12) + Math.sin(x * 0.02 + crewReelPhase + layer * 1.4) * (reel.waveAmp - layer * 3);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = layer === 2 ? 'rgba(45, 212, 191, 0.35)' : 'rgba(56, 189, 248, 0.22)';
        ctx.fill();
      }

      ctx.fillStyle = '#f8fcff';
      ctx.font = '800 18px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('vorTechS CREW', w / 2, 54);
      ctx.fillStyle = '#bae6fd';
      ctx.font = '700 11px system-ui, sans-serif';
      ctx.fillText('HOLD THE LINE • RIDE THE WAVE', w / 2, 74);
    }
  }
  requestAnimationFrame(animateCrewReel);
}

/* ================= LOCKER & BORED BREAKERS ================= */
function buyOrToggleItem(itemId) {
  const item = LOCKER_CATALOG.find((x) => x.id === itemId);
  if (!item) return;

  if (!state.ownedItems.includes(itemId)) {
    const cost = Number(item.cost) || 0;
    if ((Number(state.shells) || 0) < cost) return;
    state.shells = (Number(state.shells) || 0) - cost;
    state.ownedItems.push(itemId);
    if (!state.equippedItems.includes(itemId)) state.equippedItems.push(itemId);
    saveState();
    return;
  }

  if (state.equippedItems.includes(itemId)) {
    state.equippedItems = state.equippedItems.filter((id) => id !== itemId);
  } else {
    state.equippedItems.push(itemId);
  }
  saveState();
}

function selectGame(g) {
  if (g !== 'bubbles') stopBubbleLoop(true);
  if (g !== 'click5') stopClick5Loop();
  const panels = {
    bubbles: 'gamePanelBubbles',
    click5: 'gamePanelClick5',
    memory: 'gamePanelMemory',
    oracle: 'gamePanelOracle',
    guess10: 'gamePanelGuess10'
  };
  const buttons = {
    bubbles: 'gameBubblesBtn',
    click5: 'gameClick5Btn',
    memory: 'gameMemoryBtn',
    oracle: 'gameOracleBtn',
    guess10: 'gameGuessBtn'
  };

  Object.keys(panels).forEach((key) => {
    const pEl = document.getElementById(panels[key]);
    if (pEl) pEl.classList.toggle('hidden', key !== g);
  });
  Object.keys(buttons).forEach((key) => {
    const bEl = document.getElementById(buttons[key]);
    if (bEl) {
      bEl.classList.toggle('btn-primary', key === g);
      bEl.classList.toggle('btn-secondary', key !== g);
    }
  });
}

function endBubbleGame(reason = 'Game over.') {
  if (bubbleTimer) {
    clearInterval(bubbleTimer);
    bubbleTimer = null;
  }
  bubbleRunning = false;
  const btn = document.getElementById('bubbleToggleBtn');
  const statusEl = document.getElementById('bubbleStatusText');
  if (btn) btn.textContent = 'Start Round';
  if (statusEl) statusEl.textContent = `${reason} Final score: ${bubbleScore}. Tap "Start Round" to try again.`;
  renderBubbles();
}

function renderBubbles() {
  const arena = document.getElementById('bubbleArena');
  const badge = document.getElementById('bubbleScoreBadge');
  if (badge) badge.textContent = `Score: ${bubbleScore}`;
  if (!arena) return;
  arena.innerHTML = bubblesList.map((b) => `
        <button type="button" class="bubble-target" style="left:${b.x}%;top:${b.y}%;" ${bubbleRunning ? '' : 'disabled'} onclick="popBubble('${b.id}')">POP</button>
      `).join('');
}

function popBubble(id) {
  if (!bubbleRunning) return;
  bubblesList = bubblesList.filter((b) => b.id !== id);
  bubbleScore += 1;
  playSimonTone('sky', 0.12);
  renderBubbles();
}

function toggleBubbleGame() {
  const statusEl = document.getElementById('bubbleStatusText');
  if (bubbleRunning) {
    stopBubbleLoop(true);
    if (statusEl) statusEl.textContent = 'Round stopped. Tap "Start Round" when ready.';
    return;
  }

  const btn = document.getElementById('bubbleToggleBtn');
  bubbleRunning = true;
  bubbleScore = 0;
  bubblesList = [
    { id: `b-${Date.now()}-1`, x: 24, y: 74 },
    { id: `b-${Date.now()}-2`, x: 64, y: 80 }
  ];
  if (btn) btn.textContent = 'Stop Round';
  if (statusEl) statusEl.textContent = 'Active: pop every bubble before it hits the top line!';

  bubbleTimer = setInterval(() => {
    let hitTop = false;
    const nextBubbles = bubblesList.map((b) => {
      const nextY = b.y - 12;
      if (nextY <= 0) hitTop = true;
      return { ...b, y: Math.max(0, nextY) };
    });

    if (hitTop) {
      bubblesList = nextBubbles;
      playSimonTone('coral', 0.25);
      endBubbleGame('Game Over — a bubble reached the top!');
      return;
    }

    if (nextBubbles.length < 4) {
      nextBubbles.push({
        id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        x: Math.floor(10 + Math.random() * 74),
        y: 78
      });
    }
    bubblesList = nextBubbles;
    renderBubbles();
  }, 420);

  renderBubbles();
}

function startClick5Game() {
  stopClick5Loop();
  click5Running = true;
  click5Count = 0;
  click5EndAt = Date.now() + 5000;

  const timeBadge = document.getElementById('click5TimeBadge');
  const countBadge = document.getElementById('click5CountBadge');
  const padBtn = document.getElementById('click5PadBtn');
  const startBtn = document.getElementById('click5StartBtn');
  const resultEl = document.getElementById('click5ResultText');

  if (timeBadge) timeBadge.textContent = 'Time: 5.0s';
  if (countBadge) countBadge.textContent = 'Clicks: 0';
  if (padBtn) {
    padBtn.disabled = false;
    padBtn.textContent = 'CLICK NOW!';
  }
  if (startBtn) startBtn.disabled = true;
  if (resultEl) resultEl.textContent = 'Sprint live — click as fast as you can!';

  click5Timer = setInterval(() => {
    const remMs = Math.max(0, click5EndAt - Date.now());
    if (timeBadge) timeBadge.textContent = `Time: ${(remMs / 1000).toFixed(1)}s`;
    if (remMs <= 0) {
      stopClick5Loop();
      if (timeBadge) timeBadge.textContent = 'Time: 0.0s';
      if (padBtn) padBtn.textContent = `DONE: ${click5Count} CLICKS`;
      const cps = (click5Count / 5).toFixed(1);
      if (resultEl) {
        resultEl.textContent = `Time's up! You got ${click5Count} clicks in 5.0s (${cps} clicks/sec).`;
      }
    }
  }, 50);
}

function registerClick5Hit() {
  if (!click5Running) return;
  click5Count += 1;
  const countBadge = document.getElementById('click5CountBadge');
  if (countBadge) countBadge.textContent = `Clicks: ${click5Count}`;
  playSimonTone(click5Count % 2 === 0 ? 'seafoam' : 'sky', 0.06);
}

function initMemoryGame() {
  const icons = ['🌊', '⚓', '🐚', '🦀', '🐠', '🐙'];
  const deck = [...icons, ...icons]
    .sort(() => Math.random() - 0.5)
    .map((icon, idx) => ({ idx, icon, open: false, matched: false }));
  memCards = deck;
  memOpen = [];
  memMatched = 0;
  renderMemoryGame();
}

function renderMemoryGame() {
  const grid = document.getElementById('memoryGrid');
  const badge = document.getElementById('memStatusBadge');
  if (badge) badge.textContent = `Pairs: ${memMatched} / 6`;
  if (!grid) return;
  grid.innerHTML = memCards.map((c) => `
        <button type="button" class="mem-card ${c.open || c.matched ? 'is-open' : ''}" onclick="flipMemoryCard(${c.idx})">${c.open || c.matched ? c.icon : '🌊'}</button>
      `).join('');
}

function flipMemoryCard(idx) {
  const card = memCards[idx];
  if (!card || card.open || card.matched || memOpen.length >= 2) return;
  card.open = true;
  memOpen.push(idx);
  playSimonTone('sun', 0.11);
  renderMemoryGame();

  if (memOpen.length === 2) {
    const [a, b] = memOpen;
    if (memCards[a].icon === memCards[b].icon) {
      memCards[a].matched = true;
      memCards[b].matched = true;
      memMatched += 1;
      memOpen = [];
      playSimonTone('chime', 0.16);
      renderMemoryGame();
    } else {
      setTimeout(() => {
        if (memCards[a]) memCards[a].open = false;
        if (memCards[b]) memCards[b].open = false;
        memOpen = [];
        renderMemoryGame();
      }, 550);
    }
  }
}

function askTideOracle() {
  const input = document.getElementById('oracleQuestionInput');
  const box = document.getElementById('oracleAnswerBox');
  const q = String(input?.value || '').trim();
  const pick = ORACLE_REPLIES[Math.floor(Math.random() * ORACLE_REPLIES.length)];
  playSimonTone('chime', 0.14);
  if (box) {
    box.textContent = q ? `"${q}" → ${pick}` : `${pick}`;
  }
}

function initGuess10Game() {
  guessTarget = Math.floor(Math.random() * 10) + 1;
  guessTries = 0;
  guessSolved = false;
  guessedNums = [];
  const box = document.getElementById('guessFeedbackBox');
  if (box) box.textContent = 'New tide number hidden (1–10). Make your first guess!';
  renderGuess10Game();
}

function renderGuess10Game() {
  const triesBadge = document.getElementById('guessTriesBadge');
  const grid = document.getElementById('guessPadGrid');
  if (triesBadge) triesBadge.textContent = `Tries: ${guessTries}`;
  if (!grid) return;
  grid.innerHTML = Array.from({ length: 10 }, (_, i) => i + 1).map((n) => {
    const isHit = guessSolved && n === guessTarget;
    const isTried = guessedNums.includes(n);
    const cls = isHit ? 'num-pad-btn is-hit' : 'num-pad-btn';
    const dis = guessSolved || isTried ? 'disabled' : '';
    return `<button type="button" class="${cls}" ${dis} onclick="submitGuess10(${n})">${n}</button>`;
  }).join('');
}

function submitGuess10(n) {
  if (guessSolved || guessedNums.includes(n)) return;
  guessedNums.push(n);
  guessTries += 1;
  const box = document.getElementById('guessFeedbackBox');
  if (n === guessTarget) {
    guessSolved = true;
    playSimonTone('chime', 0.22);
    if (box) box.textContent = `Spot on! The tide number was ${guessTarget} (${guessTries} ${guessTries === 1 ? 'try' : 'tries'}).`;
  } else if (n < guessTarget) {
    playSimonTone('sky', 0.11);
    if (box) box.textContent = `${n} is too low — aim higher between 1 and 10.`;
  } else {
    playSimonTone('coral', 0.11);
    if (box) box.textContent = `${n} is too high — aim lower between 1 and 10.`;
  }
  renderGuess10Game();
}

/* ================= TODAY CHECK-IN, SAVED RATES & C0DA QUOTES ================= */
function confirmAnchorToday() {
  const today = todayIso();
  if (state.sobrietyAnchor.lastConfirmedDate === today) return;

  const editVal = String(document.getElementById('anchorEditInput')?.value || '').trim();
  if (editVal) state.sobrietyAnchor.statement = editVal;

  if (state.lastCheckInDate === today) {
    state.streakDays = Math.max(1, Number(state.streakDays) || 1);
  } else if (state.lastCheckInDate === yesterdayIso()) {
    state.streakDays = (Number(state.streakDays) || 0) + 1;
  } else if (!state.lastCheckInDate) {
    state.streakDays = Math.max(1, Number(state.streakDays) || 1);
  } else {
    state.streakDays = 1;
  }
  state.lastCheckInDate = today;
  state.sobrietyAnchor.lastConfirmedDate = today;

  const reward = getStreakShellReward(state.streakDays);
  state.shells = (Number(state.shells) || 0) + reward;
  saveState();
}

function addAnchorTag() {
  const input = document.getElementById('newTagInput');
  const val = String(input?.value || '').trim();
  if (!val) return;
  if (!state.sobrietyAnchor.pillars.includes(val)) {
    state.sobrietyAnchor.pillars.push(val);
  }
  if (input) input.value = '';
  saveState();
}

function removeAnchorTag(idx) {
  state.sobrietyAnchor.pillars.splice(idx, 1);
  saveState();
}

function saveDailyFocus() {
  const val = String(document.getElementById('focusInput')?.value || '').trim();
  if (!val) return;
  state.dailyPledge.lastPledgeDate = todayIso();
  state.dailyPledge.lastPledgeNote = val;
  saveState();
}

function saveEveningDebrief() {
  const val = String(document.getElementById('debriefInput')?.value || '').trim();
  if (!val) return;
  state.dailyPledge.lastDebriefDate = todayIso();
  state.dailyPledge.lastDebriefNote = val;
  saveState();
}

function saveSavingsRates() {
  const m = Math.max(0, Number(document.getElementById('dailyMoneyInput')?.value) || 0);
  const h = Math.max(0, Number(document.getElementById('dailyHoursInput')?.value) || 0);
  state.deckSavings = { dailyMoney: m, dailyHours: h };
  saveState();
}

function nextCodaQuote() {
  state.codaQuoteIndex = ((Number(state.codaQuoteIndex) || 0) + 1) % CODA_QUOTES.length;
  saveState();
}

/* ================= START DATE & EXTRA LIVES ================= */
function updateStartDate(val) {
  if (!val) return;
  state.startDate = val;
  saveState();
}

function updateStartTime(val) {
  const clean = String(val || '').trim();
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(clean)) return;
  state.startTime = clean;
  saveState();
  tickClocks();
}

function triggerBounceBack(resetStreak) {
  syncMonthlyLives();
  if (state.monthlyLifeTracker.subscriptionRequired || state.extraLives <= 0) {
    state.monthlyLifeTracker.subscriptionRequired = true;
    saveState();
    return;
  }

  state.monthlyLifeTracker.relapsesThisMonth += 1;
  state.extraLives = Math.max(0, 3 - state.monthlyLifeTracker.relapsesThisMonth);
  if (state.monthlyLifeTracker.relapsesThisMonth >= 3) {
    state.monthlyLifeTracker.subscriptionRequired = true;
  }

  const nowReset = new Date();
  state.startDate = todayIso();
  state.startTime = `${String(nowReset.getHours()).padStart(2, '0')}:${String(nowReset.getMinutes()).padStart(2, '0')}`;
  if (resetStreak) state.streakDays = 1;
  saveState();
}

function restoreMonthlyLives() {
  state.monthlyLifeTracker = {
    monthKey: currentMonthKey(),
    relapsesThisMonth: 0,
    subscriptionRequired: false
  };
  state.extraLives = 3;
  saveState();
}

/* ================= STEADY TOOLS & LOCAL OLLAMA (qwen2.5:0.5b) ================= */
function toggleBreathPacer() {
  const btn = document.getElementById('breathStartBtn');
  if (breathRunning) {
    breathRunning = false;
    if (breathRaf) cancelAnimationFrame(breathRaf);
    const circle = document.getElementById('breathCircle');
    const title = document.getElementById('breathStepTitle');
    if (circle) circle.style.transform = 'scale(1)';
    if (title) title.textContent = 'Ready • 4s Inhale / 7s Hold / 8s Exhale';
    if (btn) btn.textContent = 'Start Pacer';
    return;
  }

  breathRunning = true;
  breathStart = performance.now();
  if (btn) btn.textContent = 'Stop Pacer';

  const stepFrame = (now) => {
    if (!breathRunning) return;
    const cycleSec = ((now - breathStart) / 1000) % 19;
    const circle = document.getElementById('breathCircle');
    const title = document.getElementById('breathStepTitle');

    if (cycleSec < 4) {
      const p = cycleSec / 4;
      if (circle) circle.style.transform = `scale(${(1 + p * 0.45).toFixed(3)})`;
      if (title) title.textContent = `Inhale • ${Math.ceil(4 - cycleSec)}s`;
    } else if (cycleSec < 11) {
      const rem = cycleSec - 4;
      if (circle) circle.style.transform = 'scale(1.45)';
      if (title) title.textContent = `Hold Gently • ${Math.ceil(7 - rem)}s`;
    } else {
      const rem = cycleSec - 11;
      const p = rem / 8;
      if (circle) circle.style.transform = `scale(${(1.45 - p * 0.45).toFixed(3)})`;
      if (title) title.textContent = `Exhale Slowly • ${Math.ceil(8 - rem)}s`;
    }
    breathRaf = requestAnimationFrame(stepFrame);
  };
  breathRaf = requestAnimationFrame(stepFrame);
}

function render21Question() {
  const box = document.getElementById('q21PromptBox');
  const badge = document.getElementById('q21CounterBadge');
  const total = QUESTIONS_21.length;
  q21Index = ((q21Index % total) + total) % total;
  if (box) box.textContent = QUESTIONS_21[q21Index];
  if (badge) badge.textContent = `Q ${q21Index + 1} / ${total}`;
}

function next21Question() {
  q21Index = (q21Index + 1) % QUESTIONS_21.length;
  render21Question();
}

function reset21Questions() {
  q21Index = 0;
  render21Question();
}

function startCoolOff() {
  const mins = Number(document.getElementById('coolOffMinsSelect')?.value) || 10;
  coolOffLabel = String(document.getElementById('coolOffLabelInput')?.value || '').trim() || 'Urge pause';
  coolOffEnd = Date.now() + mins * 60000;
  tickClocks();
}

function renderRiskPivot() {
  const key = document.getElementById('riskSelect')?.value || 'after-work';
  const item = RISK_PIVOTS[key] || RISK_PIVOTS['after-work'];
  const el = document.getElementById('riskPivotText');
  if (el) el.textContent = `${item.risk} Move: ${item.pivot}`;
}

function logRiskPivot() {
  const key = document.getElementById('riskSelect')?.value || 'after-work';
  const item = RISK_PIVOTS[key] || RISK_PIVOTS['after-work'];
  state.chopLogs.unshift({
    id: Date.now(),
    trigger: key,
    level: 6,
    action: item.pivot,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });
  state.chopLogs = state.chopLogs.slice(0, 8);
  saveState();
}

function quickLogUrge() {
  const trigger = String(document.getElementById('urgeTriggerInput')?.value || '').trim() || 'Urge';
  const level = Math.max(1, Math.min(10, Number(document.getElementById('urgeLevelInput')?.value) || 5));
  const action = String(document.getElementById('urgeActionInput')?.value || '').trim() || 'Held the line';

  state.chopLogs.unshift({
    id: Date.now(),
    trigger,
    level,
    action,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });
  state.chopLogs = state.chopLogs.slice(0, 8);

  const tEl = document.getElementById('urgeTriggerInput');
  const aEl = document.getElementById('urgeActionInput');
  if (tEl) tEl.value = '';
  if (aEl) aEl.value = '';
  saveState();
}

function getActiveOllamaModel() {
  return String(state.ollamaModel || document.getElementById('finnModelInput')?.value || OLLAMA_MODEL).trim() || OLLAMA_MODEL;
}

function updateOllamaModel(val) {
  state.ollamaModel = String(val || '').trim() || OLLAMA_MODEL;
  saveState();
  checkOllamaHealth();
}

function setFinnStatusBadge(label, mode = 'neutral') {
  finnOllamaStatus = label;
  const badge = document.getElementById('finnStatusBadge');
  if (!badge) return;
  badge.textContent = label;
  badge.classList.remove('is-done', 'is-coral', 'is-gold');
  if (mode === 'ok') badge.classList.add('is-done');
  else if (mode === 'offline') badge.classList.add('is-coral');
  else if (mode === 'warn') badge.classList.add('is-gold');
}

async function checkOllamaHealth() {
  const modelName = getActiveOllamaModel();
  setFinnStatusBadge(`Ollama: Pinging ${modelName}...`, 'warn');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch('http://localhost:11434/api/tags', { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) {
      setFinnStatusBadge(`Ollama: HTTP ${res.status}`, 'offline');
      return false;
    }
    const data = await res.json().catch(() => ({}));
    const models = Array.isArray(data.models) ? data.models.map((m) => String(m.name || '')) : [];
    const hasModel = models.some((n) => n === modelName || n.startsWith(`${modelName}:`));
    if (hasModel) {
      setFinnStatusBadge(`Ollama: Ready (${modelName})`, 'ok');
    } else if (models.length) {
      setFinnStatusBadge(`Ollama: Up (${models[0]})`, 'warn');
    } else {
      setFinnStatusBadge(`Ollama: Up (pull ${modelName})`, 'warn');
    }
    return true;
  } catch (_) {
    clearTimeout(timer);
    setFinnStatusBadge('Ollama: Offline (Fallback)', 'offline');
    return false;
  }
}

function buildOfflineFinnFallback(text) {
  const lower = String(text || '').toLowerCase();
  const match = lower.match(/ ([1-9]|10) /);
  const rating = match ? Number(match[1]) : null;
  const anchor = state.sobrietyAnchor?.statement || 'stay clear-headed and protect tomorrow morning.';

  if (rating !== null && rating >= 7) {
    return [
      `A ${rating}/10 urge is real pressure, not a command. Don't negotiate with it while your pulse is running high.`,
      `What's the main excuse your head is pitching right now, and what happens to your streak and morning if you buy it?`,
      `Next step (right now): step out of the room, drink cold water, run one 4-7-8 breath cycle, and set a 15-minute pause. Anchor: ${anchor}`
    ].join('\n\n');
  }

  if (lower.includes('bored') || lower.includes('restless')) {
    return [
      `Boredom is flat water—your brain looks for quick stimulation when nothing is anchored.`,
      `A fast hit gives a few minutes of noise and leaves you right back where you started.`,
      `Next step: pick one 10-minute physical or room task and run a 10-minute pause before deciding anything.`
    ].join('\n\n');
  }

  return [
    `Urges peak and fade if you don't feed them. You're on Day ${getDaysOnTide()} with a ${state.streakDays}d streak—don't trade that for a temporary shortcut.`,
    `What is actually triggering this right now, and what is the real cost if you give in?`,
    `Next step: name the trigger in one sentence, do one 4-7-8 breath round, and take one concrete action that keeps you clear.`
  ].join('\n\n');
}

async function askFinn() {
  if (finnBusy) return;
  const input = document.getElementById('finnInput');
  const sendBtn = document.getElementById('finnSendBtn');
  const text = String(input?.value || '').trim();
  if (!text) return;

  finnMessages.push({ role: 'user', text });
  if (input) input.value = '';
  finnBusy = true;
  if (sendBtn) sendBtn.disabled = true;
  renderFinn();

  let reply = '';
  try {
    const modelName = getActiveOllamaModel();
    const res = await fetch(OLLAMA_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: modelName,
        stream: false,
        messages: [
          { role: 'system', content: FINN_PROMPT },
          ...finnMessages.slice(-8).map((m) => ({
            role: m.role === 'finn' ? 'assistant' : 'user',
            content: m.text
          }))
        ]
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    reply = String(data?.message?.content || '').trim();
    if (!reply) throw new Error('Empty Ollama response');
    setFinnStatusBadge(`Ollama: Ready (${modelName})`, 'ok');
  } catch (_) {
    reply = buildOfflineFinnFallback(text);
    setFinnStatusBadge('Ollama: Offline (Fallback)', 'offline');
  }

  finnMessages.push({ role: 'finn', text: reply });
  finnBusy = false;
  if (sendBtn) sendBtn.disabled = false;
  renderFinn();
}

function resetFinn() {
  finnMessages = [];
  renderFinn();
}

function renderFinn() {
  const box = document.getElementById('finnThreadBox');
  if (!box) return;
  if (!finnMessages.length && !finnBusy) {
    box.classList.add('hidden');
    box.innerHTML = '';
    return;
  }
  box.classList.remove('hidden');
  const items = finnMessages.map((m) => `
        <div class="finn-msg ${m.role === 'finn' ? 'is-finn' : 'is-user'}">
          <div class="finn-msg-label">${m.role === 'finn' ? 'Lifeguard Finn' : escapeHtml(state.userName || 'You')}</div>
          <div>${escapeHtml(m.text)}</div>
        </div>
      `);
  if (finnBusy) {
    items.push(`
          <div class="finn-msg is-finn">
            <div class="finn-msg-label">Lifeguard Finn</div>
            <div>Thinking through your next move...</div>
          </div>
        `);
  }
  box.innerHTML = items.join('');
  box.scrollTop = box.scrollHeight;
}

/* ================= PERSONAL NOTES & COMMUNITY WAVE BOARD ================= */
async function addCleanNote() {
  const input = document.getElementById('quickNoteInput');
  const fileInput = document.getElementById('quickNotePhoto');
  const recipient = document.getElementById('quickNoteRecipient')?.value || '@Myself';
  const shape = normalizeNoteShape(document.getElementById('quickNoteShape')?.value || 'rounded');
  const font = normalizeNoteFont(document.getElementById('quickNoteFont')?.value || 'default');
  const color = sanitizeNoteColor(document.getElementById('quickNoteColor')?.value || '#7dd3fc');
  const pinOnCreate = Boolean(document.getElementById('quickNotePinOnCreate')?.checked);
  const text = String(input?.value || '').trim();
  const file = fileInput?.files && fileInput.files[0];

  if (!text && !file) return;

  let imageUrl = '';
  if (file) {
    imageUrl = await readCompressedImageFile(file, 720, 0.78);
  }

  const newNote = {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    text: text || (file ? file.name : ''),
    recipient,
    shape,
    font,
    color,
    imageUrl,
    pinned: pinOnCreate,
    createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  if (pinOnCreate) {
    state.notes.unshift(newNote);
  } else {
    state.notes.push(newNote);
  }

  if (input) input.value = '';
  if (fileInput) fileInput.value = '';
  saveState();
}

function deleteCleanNote(id) {
  const target = (state.notes || []).find((n) => String(n.id) === String(id));
  if (target && target.locked) {
    alert('This note is locked. Unlock it first to delete.');
    return;
  }
  pushBoardUndoSnapshot();
  selectedNoteIds.delete(String(id));
  if (String(editingNoteId) === String(id)) editingNoteId = null;
  state.notes = state.notes.filter((n) => String(n.id) !== String(id));
  saveState();
  updateBoardControlButtons();
}

/* ================= FULL BOARD CONTROLS (LOCK, DUPLICATE, SELECT, BULK DELETE, UNDO/REDO, CLEAR, CONTEXT MENU, KEYS) ================= */
let boardSelectMode = false;
const selectedNoteIds = new Set();
const boardUndoStack = [];
const boardRedoStack = [];
const BOARD_HISTORY_LIMIT = 30;
let boardContextNoteId = null;

function cloneNotesSnapshot() {
  return JSON.parse(JSON.stringify(Array.isArray(state.notes) ? state.notes : []));
}

function pushBoardUndoSnapshot() {
  boardUndoStack.push(cloneNotesSnapshot());
  if (boardUndoStack.length > BOARD_HISTORY_LIMIT) boardUndoStack.shift();
  boardRedoStack.length = 0;
  updateBoardControlButtons();
}

function updateBoardControlButtons() {
  const selectModeBtn = document.getElementById('boardSelectModeBtn');
  const selectAllBtn = document.getElementById('boardSelectAllBtn');
  const delSelBtn = document.getElementById('boardDeleteSelectedBtn');
  const undoBtn = document.getElementById('boardUndoBtn');
  const redoBtn = document.getElementById('boardRedoBtn');
  const clearBtn = document.getElementById('boardClearAllBtn');

  if (selectModeBtn) {
    selectModeBtn.textContent = boardSelectMode ? 'Done Selecting' : 'Select';
    selectModeBtn.classList.toggle('btn-primary', boardSelectMode);
    selectModeBtn.classList.toggle('btn-secondary', !boardSelectMode);
  }
  if (selectAllBtn) {
    selectAllBtn.classList.toggle('hidden', !boardSelectMode);
  }
  if (delSelBtn) {
    const count = selectedNoteIds.size;
    delSelBtn.textContent = `Delete Selected (${count})`;
    delSelBtn.classList.toggle('hidden', !boardSelectMode && count === 0);
    delSelBtn.disabled = count === 0;
  }
  if (undoBtn) undoBtn.disabled = boardUndoStack.length === 0;
  if (redoBtn) redoBtn.disabled = boardRedoStack.length === 0;
  if (clearBtn) clearBtn.disabled = !Array.isArray(state.notes) || state.notes.length === 0;
}

function undoBoardChange() {
  if (!boardUndoStack.length) return;
  boardRedoStack.push(cloneNotesSnapshot());
  state.notes = boardUndoStack.pop();
  selectedNoteIds.clear();
  editingNoteId = null;
  saveState();
  updateBoardControlButtons();
}

function redoBoardChange() {
  if (!boardRedoStack.length) return;
  boardUndoStack.push(cloneNotesSnapshot());
  state.notes = boardRedoStack.pop();
  selectedNoteIds.clear();
  editingNoteId = null;
  saveState();
  updateBoardControlButtons();
}

function toggleBoardSelectMode() {
  boardSelectMode = !boardSelectMode;
  if (!boardSelectMode) selectedNoteIds.clear();
  updateBoardControlButtons();
  render();
}

function toggleNoteSelection(id) {
  const key = String(id);
  if (selectedNoteIds.has(key)) selectedNoteIds.delete(key);
  else selectedNoteIds.add(key);
  updateBoardControlButtons();
  render();
}

function selectAllVisibleNotes() {
  const visible = typeof getDisplayedNotes === 'function' ? getDisplayedNotes() : (state.notes || []);
  const allSelected = visible.length > 0 && visible.every((n) => selectedNoteIds.has(String(n.id)));
  if (allSelected) {
    visible.forEach((n) => selectedNoteIds.delete(String(n.id)));
  } else {
    visible.forEach((n) => selectedNoteIds.add(String(n.id)));
  }
  updateBoardControlButtons();
  render();
}

function deleteSelectedNotes() {
  if (!selectedNoteIds.size) return;
  const lockedCount = (state.notes || []).filter((n) => selectedNoteIds.has(String(n.id)) && n.locked).length;
  const toDelete = (state.notes || []).filter((n) => selectedNoteIds.has(String(n.id)) && !n.locked);
  if (!toDelete.length) {
    if (lockedCount > 0) alert('Selected notes are locked. Unlock them before deleting.');
    return;
  }
  const msg = lockedCount > 0
    ? `Delete ${toDelete.length} unlocked note(s)? (${lockedCount} locked note(s) will be kept.)`
    : `Delete ${toDelete.length} selected note(s)? You can Undo this action.`;
  if (!confirm(msg)) return;
  pushBoardUndoSnapshot();
  const deleteIds = new Set(toDelete.map((n) => String(n.id)));
  state.notes = (state.notes || []).filter((n) => !deleteIds.has(String(n.id)));
  deleteIds.forEach((id) => selectedNoteIds.delete(id));
  if (editingNoteId && deleteIds.has(String(editingNoteId))) editingNoteId = null;
  saveState();
  updateBoardControlButtons();
}

function clearEntireBoard() {
  const notes = Array.isArray(state.notes) ? state.notes : [];
  if (!notes.length) return;
  const lockedCount = notes.filter((n) => n.locked).length;
  const msg = lockedCount > 0
    ? `Clear all ${notes.length - lockedCount} unlocked note(s) from the board? (${lockedCount} locked note(s) will stay. You can Undo.)`
    : `Clear all ${notes.length} note(s) from the board? You can Undo this action.`;
  if (!confirm(msg)) return;
  pushBoardUndoSnapshot();
  state.notes = notes.filter((n) => n.locked);
  selectedNoteIds.clear();
  editingNoteId = null;
  saveState();
  updateBoardControlButtons();
}

function toggleLockNote(id) {
  const target = (state.notes || []).find((n) => String(n.id) === String(id));
  if (!target) return;
  pushBoardUndoSnapshot();
  target.locked = !target.locked;
  if (target.locked && String(editingNoteId) === String(id)) editingNoteId = null;
  saveState();
  updateBoardControlButtons();
}

function duplicateCleanNote(id) {
  const list = Array.isArray(state.notes) ? state.notes : [];
  const idx = list.findIndex((n) => String(n.id) === String(id));
  if (idx === -1) return;
  pushBoardUndoSnapshot();
  const orig = list[idx];
  const copy = {
    ...JSON.parse(JSON.stringify(orig)),
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    locked: false,
    createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
  list.splice(idx + 1, 0, copy);
  state.notes = list;
  saveState();
  updateBoardControlButtons();
}

function hideBoardContextMenu() {
  const menu = document.getElementById('boardContextMenu');
  if (menu) menu.classList.add('hidden');
  boardContextNoteId = null;
}

function openBoardContextMenu(x, y, noteId) {
  const menu = document.getElementById('boardContextMenu');
  if (!menu) return;
  boardContextNoteId = String(noteId);
  menu.classList.remove('hidden');
  const maxX = Math.max(8, window.innerWidth - 196);
  const maxY = Math.max(8, window.innerHeight - 240);
  menu.style.left = `${Math.min(Math.max(8, x), maxX)}px`;
  menu.style.top = `${Math.min(Math.max(8, y), maxY)}px`;
}

document.addEventListener('click', (ev) => {
  const menu = document.getElementById('boardContextMenu');
  if (!menu || menu.classList.contains('hidden')) return;
  const item = ev.target.closest('.board-ctx-item[data-ctx-action]');
  if (item && boardContextNoteId) {
    const action = item.getAttribute('data-ctx-action');
    const id = boardContextNoteId;
    hideBoardContextMenu();
    if (action === 'edit') {
      const target = (state.notes || []).find((n) => String(n.id) === String(id));
      if (target && target.locked) { alert('Unlock this note first to edit it.'); return; }
      startEditNote(id);
    } else if (action === 'pin') {
      togglePinNote(id);
    } else if (action === 'lock') {
      toggleLockNote(id);
    } else if (action === 'duplicate') {
      duplicateCleanNote(id);
    } else if (action === 'select') {
      boardSelectMode = true;
      toggleNoteSelection(id);
    } else if (action === 'delete') {
      deleteCleanNote(id);
    }
    return;
  }
  if (!ev.target.closest('#boardContextMenu')) hideBoardContextMenu();
});

document.addEventListener('contextmenu', (ev) => {
  const tile = ev.target.closest('#cleanNotesGrid .note-tile[data-note-id]');
  if (!tile) return;
  ev.preventDefault();
  const noteId = tile.getAttribute('data-note-id');
  if (noteId) openBoardContextMenu(ev.clientX, ev.clientY, noteId);
});

document.addEventListener('keydown', (ev) => {
  const viewBoard = document.getElementById('view-board');
  if (!viewBoard || viewBoard.classList.contains('hidden')) return;
  const tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : '';
  const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || (ev.target && ev.target.isContentEditable);

  if (ev.key === 'Escape') {
    hideBoardContextMenu();
    if (boardSelectMode) {
      boardSelectMode = false;
      selectedNoteIds.clear();
      updateBoardControlButtons();
      render();
    }
    return;
  }
  if (isTyping) return;

  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z' && !ev.shiftKey) {
    if (boardUndoStack.length) {
      ev.preventDefault();
      undoBoardChange();
    }
    return;
  }
  if ((ev.ctrlKey || ev.metaKey) && (ev.key.toLowerCase() === 'y' || (ev.key.toLowerCase() === 'z' && ev.shiftKey))) {
    if (boardRedoStack.length) {
      ev.preventDefault();
      redoBoardChange();
    }
    return;
  }
  if ((ev.key === 'Delete' || ev.key === 'Backspace') && selectedNoteIds.size > 0) {
    ev.preventDefault();
    deleteSelectedNotes();
  }
});

function publishWavePost() {
  const input = document.getElementById('feedPostInput');
  const tag = document.getElementById('feedTagSelect')?.value || '#CheckIn';
  const color = normalizeWavePostColor(document.getElementById('feedColorSelect')?.value || WAVE_POST_COLORS[0]);
  const text = String(input?.value || '').trim();
  if (!text) return;

  feedPosts.unshift({
    id: `post-${Date.now()}`,
    author: state.userName || 'C0DA',
    day: `Day ${getDaysOnTide()}`,
    tag,
    color,
    text,
    cheers: 0
  });
  feedPosts = feedPosts.slice(0, 30);
  if (input) input.value = '';
  saveFeed();
  renderSwimmerSearch();
}

function cheerWavePost(id) {
  const target = feedPosts.find((p) => String(p.id) === String(id));
  if (!target) return;
  target.cheers = (Number(target.cheers) || 0) + 1;
  saveFeed();
  renderFeed(document.getElementById('swimmerSearchInput')?.value || '');
  renderSwimmerSearch();
}

function deleteWavePost(id) {
  const before = feedPosts.length;
  feedPosts = feedPosts.filter((p) => String(p.id) !== String(id));
  if (feedPosts.length === before) return;
  saveFeed();
  renderFeed(document.getElementById('swimmerSearchInput')?.value || '');
  renderSwimmerSearch();
}

function resetCommunityBoard() {
  feedPosts = [];
  try {
    localStorage.removeItem(FEED_STORAGE_KEY);
  } catch (_) {}
  saveFeed();
  renderFeed(document.getElementById('swimmerSearchInput')?.value || '');
  renderSwimmerSearch();
}

function renderFeed(query = '') {
  const list = document.getElementById('waveFeedList');
  const q = String(query || '').trim().toLowerCase();
  const visiblePosts = q
    ? feedPosts.filter((p) => (
      String(p.author || '').toLowerCase().includes(q) ||
      String(p.tag || '').toLowerCase().includes(q) ||
      String(p.text || '').toLowerCase().includes(q) ||
      String(p.day || '').toLowerCase().includes(q)
    ))
    : feedPosts;

  if (!list) return visiblePosts;
  if (!visiblePosts.length) {
    list.innerHTML = `<div class="card-sub">No Community Wave posts match "${escapeHtml(query)}".</div>`;
    return visiblePosts;
  }

  list.innerHTML = visiblePosts.map((p, idx) => {
    const cardBg = normalizeWavePostColor(p.color || WAVE_POST_COLORS[idx % WAVE_POST_COLORS.length]);
    return `
          <div class="feed-card" style="background:${cardBg};">
            <div class="feed-head">
              <div><strong>${escapeHtml(p.author)}</strong> • <span>${escapeHtml(p.day || 'Crew')}</span></div>
              <span class="badge">${escapeHtml(p.tag || '#CheckIn')}</span>
            </div>
            <div class="feed-body">${escapeHtml(p.text)}</div>
            <div class="feed-actions">
              <button type="button" class="feed-cheer-btn" onclick="cheerWavePost('${escapeHtml(p.id)}')">🌊 Ride With (${Number(p.cheers) || 0})</button>
              <button type="button" class="feed-delete-btn" onclick="deleteWavePost('${escapeHtml(p.id)}')">Delete</button>
            </div>
          </div>
        `;
  }).join('');
  return visiblePosts;
}

/* ================= SETTINGS & SCREEN LOCK ================= */
function updateProfileName(val) {
  const clean = String(val || '').trim();
  if (!clean) return;
  const prevName = String(state.userName || 'C0DA');
  const prevKey = prevName.toLowerCase();
  const nextKey = clean.toLowerCase();
  if (state.crewScores && state.crewScores[prevKey] && prevKey !== nextKey) {
    state.crewScores[nextKey] = { ...state.crewScores[prevKey] };
    delete state.crewScores[prevKey];
  }
  state.userName = clean;
  saveState();
}

function savePinCode() {
  const input = document.getElementById('newPinInput');
  const rawPin = String(input?.value || '').trim();
  state.pinCode = rawPin ? hashPinSync(rawPin) : '';
  if (input) input.value = '';
  saveState();
}

function lockNow() {
  if (!state.pinCode) {
    const input = document.getElementById('newPinInput');
    if (input) input.focus();
    return;
  }
  const err = document.getElementById('unlockErrorMsg');
  const pinInput = document.getElementById('unlockPinInput');
  if (err) err.textContent = '';
  if (pinInput) pinInput.value = '';
  document.getElementById('lockScreenModal')?.classList.remove('hidden');
  setTimeout(() => pinInput?.focus(), 50);
}

function unlockScreen() {
  const pinInput = document.getElementById('unlockPinInput');
  const err = document.getElementById('unlockErrorMsg');
  const enteredHash = hashPinSync(String(pinInput?.value || '').trim());
  if (!state.pinCode || enteredHash === state.pinCode) {
    document.getElementById('lockScreenModal')?.classList.add('hidden');
    if (err) err.textContent = '';
    if (pinInput) pinInput.value = '';
  } else if (err) {
    err.textContent = 'Incorrect passcode.';
  }
}

/* ================= OCEAN AUDIO & HOURLY CHIME ================= */
function playSimonTone(toneKey, durationSec = 0.16) {
  const freq = SIMON_TONES[toneKey];
  if (!freq) return;
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    const ctx = audioCtx || new AudioCtor();
    if (!audioCtx) audioCtx = ctx;
    if (ctx.state === 'suspended') ctx.resume().catch(() => { });

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    const peak = audioOn ? 0.08 : 0.045;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(peak, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationSec + 0.02);
  } catch (_) { }
}

function playHourlyChime() {
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    const ctx = audioCtx || new AudioCtor();
    if (!audioCtx) audioCtx = ctx;
    if (ctx.state === 'suspended') ctx.resume().catch(() => { });

    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startAt = ctx.currentTime + idx * 0.14;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startAt);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(0.05, startAt + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + 0.48);
    });
  } catch (_) { }
}

function checkHourlyChime(now = new Date()) {
  if (!appInitialized) return;
  const hourKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}-${now.getHours()}`;
  if (state.lastChimedHourKey === hourKey) return;
  state.lastChimedHourKey = hourKey;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) { }
  playHourlyChime();
}

function toggleOceanAudio() {
  const btn = document.getElementById('audioBtn');
  if (!audioOn) {
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      audioCtx = audioCtx || new AudioCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const bufferSize = audioCtx.sampleRate * 2;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i += 1) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.4;
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;

      const gain = audioCtx.createGain();
      gain.gain.value = 0.14;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start();

      oceanNodes = { noise, gain };
      audioOn = true;
      if (btn) {
        btn.classList.add('is-on');
        btn.textContent = 'Audio On';
      }
    } catch (_) { }
  } else {
    try {
      if (oceanNodes?.noise) oceanNodes.noise.stop();
    } catch (_) { }
    oceanNodes = null;
    audioOn = false;
    if (btn) {
      btn.classList.remove('is-on');
      btn.textContent = 'Audio';
    }
  }
}

/* ================= LIVE CLOCKS, DAYS ON TIDE & MIDNIGHT RESET ================= */
function getStartTimestampMs() {
  const parts = String(state.startDate || '').split('-').map(Number);
  const tParts = String(state.startTime || '00:00').split(':').map(Number);
  const hr = tParts.length >= 2 && !Number.isNaN(tParts[0]) ? tParts[0] : 0;
  const min = tParts.length >= 2 && !Number.isNaN(tParts[1]) ? tParts[1] : 0;
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    const d = new Date(parts[0], parts[1] - 1, parts[2], hr, min, 0, 0);
    if (!Number.isNaN(d.getTime())) return d.getTime();
  }
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), hr, min, 0, 0).getTime();
}

function getDaysOnTide() {
  const elapsedMs = Math.max(0, Date.now() - getStartTimestampMs());
  return Math.max(1, Math.floor(elapsedMs / 86400000) + 1);
}

function formatHms(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function tickClocks() {
  const now = new Date();
  checkHourlyChime(now);
  const hr = now.getHours();
  const phase = hr < 12 ? 'Dawn Tide' : hr < 18 ? 'Midday Swell' : 'Evening Calm';
  const tideEl = document.getElementById('tidePhaseText');
  if (tideEl) tideEl.textContent = `vorTechS CREW • ${phase}`;

  const startMs = getStartTimestampMs();
  const elapsedSec = Math.max(0, Math.floor((Date.now() - startMs) / 1000));
  const hms = formatHms(elapsedSec);

  const headerClock = document.getElementById('headerSobrietyClock');
  const heroClock = document.getElementById('heroSobrietyClock');
  const heroHoursSub = document.getElementById('heroHoursSub');
  if (headerClock) headerClock.textContent = hms;
  if (heroClock) heroClock.textContent = hms;
  if (heroHoursSub) heroHoursSub.textContent = `${(elapsedSec / 3600).toFixed(1)} hrs clear`;

  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
  const toMidnightSec = Math.max(0, Math.floor((nextMidnight.getTime() - now.getTime()) / 1000));
  const nowStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const headerLocalClock = document.getElementById('headerLocalClock');
  if (headerLocalClock) headerLocalClock.textContent = nowStr;
  const localClockSub = document.getElementById('localClockSub');
  if (localClockSub) {
    localClockSub.textContent = `Local ${nowStr} • Midnight reset in ${formatHms(toMidnightSec)}`;
  }

  const days = getDaysOnTide();
  const daysEl = document.getElementById('daysCount');
  const waveIdDaysBadge = document.getElementById('waveIdDaysBadge');
  if (daysEl) daysEl.textContent = String(days);
  if (waveIdDaysBadge) waveIdDaysBadge.textContent = `Day ${days} on Tide`;

  const pct = Math.min(100, Math.max(3, Math.round((days / 30) * 100)));
  const pctEl = document.getElementById('horizonPct');
  const barEl = document.getElementById('horizonBar');
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (barEl) barEl.style.width = `${pct}%`;

  renderSavingsBreakdown();

  const coolReadout = document.getElementById('coolOffReadout');
  if (coolReadout) {
    if (coolOffEnd && coolOffEnd > Date.now()) {
      const remSec = Math.ceil((coolOffEnd - Date.now()) / 1000);
      const mm = String(Math.floor(remSec / 60)).padStart(2, '0');
      const ss = String(remSec % 60).padStart(2, '0');
      coolReadout.textContent = `${coolOffLabel}: ${mm}:${ss} remaining — ride the wave out.`;
    } else {
      coolOffEnd = null;
      coolReadout.textContent = 'No active pause timer.';
    }
  }
}

/* ================= WEATHER TAB (OPEN-METEO) ================= */
function formatTemp(cVal) {
  if (typeof cVal !== 'number' || Number.isNaN(cVal)) return '--°';
  if (weatherUnit === 'F') return `${Math.round((cVal * 9) / 5 + 32)}°F`;
  return `${Math.round(cVal)}°C`;
}

function formatWind(kmhVal) {
  if (typeof kmhVal !== 'number' || Number.isNaN(kmhVal)) return '--';
  if (weatherUnit === 'F') return `${Math.round(kmhVal * 0.621371)} mph`;
  return `${Math.round(kmhVal)} km/h`;
}

function getWmoInfo(code) {
  const num = Number(code);
  return WMO_CODES[num] || ['Clear / Varied', '🌊'];
}

function saveWeatherPrefs() {
  try {
    localStorage.setItem(WEATHER_STORAGE_KEY, JSON.stringify({
      unit: weatherUnit,
      lat: weatherLat,
      lon: weatherLon,
      label: weatherLabel
    }));
  } catch (_) { }
}

function loadWeatherPrefs() {
  try {
    const raw = localStorage.getItem(WEATHER_STORAGE_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (p && typeof p === 'object') {
      if (p.unit === 'F' || p.unit === 'C') weatherUnit = p.unit;
      if (typeof p.lat === 'number' && !Number.isNaN(p.lat)) weatherLat = p.lat;
      if (typeof p.lon === 'number' && !Number.isNaN(p.lon)) weatherLon = p.lon;
      if (typeof p.label === 'string' && p.label.trim()) weatherLabel = p.label.trim();
    }
  } catch (_) { }
}

function renderWeatherData() {
  const titleEl = document.getElementById('weatherLocationTitle');
  const unitBtn = document.getElementById('weatherUnitBtn');
  const unitBadge = document.getElementById('weatherUnitBadge');
  if (titleEl) titleEl.textContent = weatherLabel;
  if (unitBtn) unitBtn.textContent = weatherUnit === 'C' ? 'Switch to °F' : 'Switch to °C';
  if (unitBadge) unitBadge.textContent = weatherUnit === 'C' ? '°C • km/h' : '°F • mph';

  if (!weatherLastData || !weatherLastData.current) return;
  const cur = weatherLastData.current;
  const daily = weatherLastData.daily || {};
  const [condLabel, condIcon] = getWmoInfo(cur.weather_code);

  const condEl = document.getElementById('weatherConditionLabel');
  const tempEl = document.getElementById('weatherTempDisplay');
  const feelsEl = document.getElementById('weatherFeelsSub');
  const humEl = document.getElementById('weatherHumidity');
  const windEl = document.getElementById('weatherWind');
  const hiloEl = document.getElementById('weatherHiLo');
  const precipEl = document.getElementById('weatherPrecip');
  const updEl = document.getElementById('weatherUpdatedSub');

  if (condEl) condEl.textContent = `${condIcon} ${condLabel}`;
  if (tempEl) tempEl.textContent = formatTemp(cur.temperature_2m);
  if (feelsEl) feelsEl.textContent = `Feels like ${formatTemp(cur.apparent_temperature)}`;
  if (humEl) humEl.textContent = typeof cur.relative_humidity_2m === 'number' ? `${Math.round(cur.relative_humidity_2m)}%` : '--%';
  if (windEl) windEl.textContent = formatWind(cur.wind_speed_10m);

  const hi0 = Array.isArray(daily.temperature_2m_max) ? daily.temperature_2m_max[0] : null;
  const lo0 = Array.isArray(daily.temperature_2m_min) ? daily.temperature_2m_min[0] : null;
  const pr0 = Array.isArray(daily.precipitation_probability_max) ? daily.precipitation_probability_max[0] : null;

  if (hiloEl) hiloEl.textContent = `${formatTemp(hi0)} / ${formatTemp(lo0)}`;
  if (precipEl) precipEl.textContent = typeof pr0 === 'number' ? `${Math.round(pr0)}%` : '--%';
  if (updEl) updEl.textContent = `Updated ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • ${weatherLat.toFixed(2)}, ${weatherLon.toFixed(2)}`;

  const grid = document.getElementById('weatherForecastGrid');
  if (grid && Array.isArray(daily.time)) {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    grid.innerHTML = daily.time.slice(0, 7).map((iso, idx) => {
      const parts = String(iso).split('-').map(Number);
      const dObj = parts.length === 3 ? new Date(parts[0], parts[1] - 1, parts[2]) : new Date();
      const dayName = idx === 0 ? 'Today' : (dayNames[dObj.getDay()] || iso);
      const [, dIcon] = getWmoInfo(Array.isArray(daily.weather_code) ? daily.weather_code[idx] : 0);
      const dMax = Array.isArray(daily.temperature_2m_max) ? daily.temperature_2m_max[idx] : null;
      const dMin = Array.isArray(daily.temperature_2m_min) ? daily.temperature_2m_min[idx] : null;
      const dRain = Array.isArray(daily.precipitation_probability_max) ? daily.precipitation_probability_max[idx] : null;
      return `
            <div class="weather-day-tile">
              <strong>${escapeHtml(dayName)}</strong>
              <span class="w-icon">${dIcon}</span>
              <span class="w-temps">${formatTemp(dMax)} / ${formatTemp(dMin)}</span>
              <span class="w-sub">${typeof dRain === 'number' ? `${Math.round(dRain)}% rain` : 'Dry'}</span>
            </div>
          `;
    }).join('');
  }
}

async function fetchWeatherForCoords(lat, lon, label) {
  weatherLat = Number(lat);
  weatherLon = Number(lon);
  if (label) weatherLabel = label;
  weatherLoadedOnce = true;
  saveWeatherPrefs();

  const statusEl = document.getElementById('weatherStatusText');
  if (statusEl) statusEl.textContent = `Loading forecast for ${weatherLabel}...`;

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(weatherLat)}&longitude=${encodeURIComponent(weatherLon)}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    weatherLastData = data;
    renderWeatherData();
    if (statusEl) statusEl.textContent = `Live Open-Meteo data for ${weatherLabel}.`;
  } catch (_) {
    if (statusEl) statusEl.textContent = 'Could not reach Open-Meteo right now. Check connection and try Refresh.';
  }
}

async function searchWeatherCity() {
  const input = document.getElementById('weatherCityInput');
  const statusEl = document.getElementById('weatherStatusText');
  const query = String(input?.value || '').trim();
  if (!query) return;
  if (statusEl) statusEl.textContent = `Searching for "${query}"...`;

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`;
    const res = await fetch(geoUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const hit = data && Array.isArray(data.results) && data.results[0];
    if (!hit) {
      if (statusEl) statusEl.textContent = `No location found for "${query}".`;
      return;
    }
    const niceLabel = [hit.name, hit.admin1, hit.country_code].filter(Boolean).join(', ');
    await fetchWeatherForCoords(hit.latitude, hit.longitude, niceLabel);
  } catch (_) {
    if (statusEl) statusEl.textContent = 'City lookup failed right now.';
  }
}

function useMyWeatherLocation() {
  const statusEl = document.getElementById('weatherStatusText');
  if (!navigator.geolocation) {
    if (statusEl) statusEl.textContent = 'Geolocation is not supported in this browser.';
    return;
  }
  if (statusEl) statusEl.textContent = 'Requesting GPS location...';
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      fetchWeatherForCoords(pos.coords.latitude, pos.coords.longitude, 'Current GPS Location');
    },
    () => {
      if (statusEl) statusEl.textContent = 'GPS permission denied or unavailable; using saved/city location.';
    },
    { timeout: 8000 }
  );
}

function toggleWeatherUnit() {
  weatherUnit = weatherUnit === 'C' ? 'F' : 'C';
  saveWeatherPrefs();
  renderWeatherData();
}

function refreshWeather() {
  fetchWeatherForCoords(weatherLat, weatherLon, weatherLabel);
}

function initWeatherTab() {
  loadWeatherPrefs();
  renderWeatherData();
  renderDailySeaComic();
  fetchWeatherForCoords(weatherLat, weatherLon, weatherLabel);
}

/* ================= DAILY SEA CREATURE COMIC STRIP ================= */
function getActiveComicDateObj() {
  const d = new Date();
  d.setDate(d.getDate() + (Number(comicDayOffset) || 0));
  return d;
}

function getDayOfYear(dateObj) {
  const start = new Date(dateObj.getFullYear(), 0, 0);
  const diff = (dateObj - start) + ((start.getTimezoneOffset() - dateObj.getTimezoneOffset()) * 60000);
  return Math.floor(diff / 86400000);
}

function stepComicDay(delta) {
  comicDayOffset = (Number(comicDayOffset) || 0) + delta;
  renderDailySeaComic();
}

function resetComicToToday() {
  comicDayOffset = 0;
  renderDailySeaComic();
}

function renderDailySeaComic() {
  const grid = document.getElementById('comicPanelsGrid');
  const titleEl = document.getElementById('comicStripTitle');
  const metaEl = document.getElementById('comicStripMeta');
  const subEl = document.getElementById('comicStripSub');
  const todayBtn = document.getElementById('comicTodayBtn');
  if (!grid) return;

  const dateObj = getActiveComicDateObj();
  const dayNum = getDayOfYear(dateObj);
  const stripIdx = ((dayNum - 1) % DAILY_COMIC_STRIPS.length + DAILY_COMIC_STRIPS.length) % DAILY_COMIC_STRIPS.length;
  const strip = DAILY_COMIC_STRIPS[stripIdx];

  const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayLabel = comicDayOffset === 0
    ? `Today • ${weekdayNames[dateObj.getDay()]}`
    : `${weekdayNames[dateObj.getDay()]} (${comicDayOffset > 0 ? `+${comicDayOffset}d` : `${comicDayOffset}d`})`;

  if (titleEl) titleEl.textContent = strip.title;
  if (metaEl) metaEl.textContent = `Issue #${dayNum} • ${dayLabel}`;
  if (subEl) {
    subEl.textContent = comicDayOffset === 0
      ? 'Fresh 3-panel reef comedy for today—step through other days anytime.'
      : `Previewing ${weekdayNames[dateObj.getDay()]}'s strip • Issue #${dayNum}.`;
  }
  if (todayBtn) todayBtn.disabled = comicDayOffset === 0;

  grid.innerHTML = strip.panels.map((panel, pIdx) => {
    const actor = SEA_CREATURE_CAST[panel.castIdx % SEA_CREATURE_CAST.length] || SEA_CREATURE_CAST[0];
    return `
          <article class="comic-panel">
            <div class="comic-panel-top">
              <span>Panel ${pIdx + 1} of 3</span>
              <span>${escapeHtml(actor.name)}</span>
            </div>
            <div class="comic-stage">
              <span class="comic-actor" aria-hidden="true">${actor.icon}</span>
              <span class="comic-actor" style="font-size:1.35rem;" aria-hidden="true">${panel.prop}</span>
            </div>
            <div class="comic-bubble">${escapeHtml(panel.line)}</div>
            <div class="comic-caption-box">${escapeHtml(panel.caption)}</div>
          </article>
        `;
  }).join('');
}

function renderSavingsBreakdown() {
  const days = getDaysOnTide();
  const dailyMoney = Math.max(0, Number(state.deckSavings?.dailyMoney) || 0);
  const dailyHours = Math.max(0, Number(state.deckSavings?.dailyHours) || 0);

  const periods = [
    { label: 'Today', mult: 1 },
    { label: 'Week', mult: 7 },
    { label: 'Month', mult: 30 },
    { label: 'Year', mult: 365 }
  ];

  const totalMoneySaved = dailyMoney * days;
  const totalHoursSaved = dailyHours * days;
  const summaryEl = document.getElementById('savingsSummaryShort');
  if (summaryEl) {
    summaryEl.textContent = `$${totalMoneySaved.toFixed(2)} saved • ${totalHoursSaved.toFixed(1)} hrs`;
  }

  const gridEl = document.getElementById('savingsBreakdownGrid');
  if (gridEl) {
    gridEl.innerHTML = periods.map((p) => {
      const mVal = (dailyMoney * p.mult).toFixed(2);
      const hVal = (dailyHours * p.mult).toFixed(1);
      return `
            <div class="savings-period-box">
              <span class="savings-period-label">${p.label}</span>
              <span class="savings-period-money">$${mVal}</span>
              <span class="savings-period-hours">${hVal} hrs</span>
            </div>
          `;
    }).join('');
  }
}

/* ================= RENDER ================= */
function render() {
  syncMonthlyLives();
  document.documentElement.style.setProperty('--ceiling-bg', state.ceilingColor || '#07284a');
  document.documentElement.style.setProperty('--board-bg', state.stickyBoardColor || '#062547');
  document.documentElement.style.setProperty('--reef-bg', state.reefColor || '#062b52');
  syncHeaderHeight();

  const name = state.userName || 'C0DA';
  const days = getDaysOnTide();
  const today = todayIso();
  const checkedInToday = state.sobrietyAnchor.lastConfirmedDate === today;

  const safeProfileUrl = sanitizeImageDataUrl(state.profilePhotoUrl);
  const equippedAvatar = LOCKER_CATALOG.find(
    (item) => item.slot === 'avatar' && state.equippedItems.includes(item.id)
  );
  const avatarChip = document.getElementById('headerAvatarChip');
  if (avatarChip) {
    if (safeProfileUrl) {
      avatarChip.innerHTML = `<img src="${escapeHtml(safeProfileUrl)}" alt="${escapeHtml(name)} profile photo">`;
    } else {
      avatarChip.textContent = equippedAvatar ? equippedAvatar.icon : '🏄';
    }
  }
  const settingsThumb = document.getElementById('settingsProfileThumb');
  if (settingsThumb) {
    settingsThumb.src = safeProfileUrl || DEFAULT_PROFILE_PHOTO;
  }

  const idPhotoImg = document.getElementById('swimmerIdPhotoImg');
  const idNameEl = document.getElementById('swimmerIdCardName');
  const idHandleSub = document.getElementById('waveIdHandleSub');
  const idStreakBadge = document.getElementById('waveIdStreakBadge');
  const idShellsBadge = document.getElementById('waveIdShellsBadge');
  const safeIdPhoto = sanitizeImageDataUrl(state.idCardPhotoUrl);
  if (idPhotoImg) {
    idPhotoImg.src = safeIdPhoto || safeProfileUrl || DEFAULT_ID_CARD_PHOTO;
    idPhotoImg.onclick = () => openImageLightbox(idPhotoImg.src, `${name} • Wave ID Pass`, idPhotoImg);
  }
  if (idNameEl) idNameEl.textContent = `${name} • vorTechS CREW Member Pass`;
  const cleanHandle = `@${name.toLowerCase().replace(/[^a-z0-9_]/g, '') || 'crew'}`;
  if (idHandleSub) idHandleSub.textContent = `${cleanHandle} • Holding the Line on vorTechS WAVE`;
  if (idStreakBadge) idStreakBadge.textContent = `Streak ${state.streakDays}d`;
  if (idShellsBadge) idShellsBadge.textContent = `${state.shells} Shells`;

  const welcomeEl = document.getElementById('welcomeHeading');
  const boardHeadingEl = document.getElementById('boardHeading');
  const settingsNameEl = document.getElementById('settingsNameInput');
  if (welcomeEl) welcomeEl.textContent = `Welcome back, ${name}`;
  if (boardHeadingEl) boardHeadingEl.textContent = `${name}'s Board`;
  if (settingsNameEl && document.activeElement !== settingsNameEl) settingsNameEl.value = name;

  const streakBadge = document.getElementById('streakDaysBadge');
  const streakCount = document.getElementById('streakCount');
  const shellsCount = document.getElementById('shellsCount');
  const livesCount = document.getElementById('livesCount');
  const harborShellsBadge = document.getElementById('harborShellsBadge');
  const harborLivesBadge = document.getElementById('harborLivesBadge');

  if (streakBadge) streakBadge.textContent = `Streak ${state.streakDays}d`;
  if (streakCount) streakCount.textContent = `${state.streakDays}d`;
  if (shellsCount) shellsCount.textContent = String(state.shells);
  if (livesCount) livesCount.textContent = `${state.extraLives}/3`;
  if (harborShellsBadge) harborShellsBadge.textContent = `🐚 Shells: ${state.shells}`;
  if (harborLivesBadge) harborLivesBadge.textContent = `❤️ Extra Lives: ${state.extraLives}/3`;

  const startInput = document.getElementById('startDateInput');
  const startTimeInput = document.getElementById('startTimeInput');
  const startLabel = document.getElementById('startDateLabel');
  const bounceNote = document.getElementById('bounceBackNote');
  const activeStartTime = /^([01]\d|2[0-3]):[0-5]\d$/.test(String(state.startTime || '')) ? state.startTime : '00:00';
  if (startInput && document.activeElement !== startInput) startInput.value = state.startDate;
  if (startTimeInput && document.activeElement !== startTimeInput) startTimeInput.value = activeStartTime;
  if (startLabel) startLabel.textContent = `${state.startDate === today ? 'Today' : state.startDate} ${activeStartTime}`;
  if (bounceNote) {
    bounceNote.textContent = `${state.extraLives}/3 monthly Extra Lives remaining (${state.monthlyLifeTracker.relapsesThisMonth}/3 used this month).`;
  }

  const anchorQuote = document.getElementById('anchorQuoteDisplay');
  const anchorBadge = document.getElementById('anchorStatusBadge');
  const confirmBtn = document.getElementById('confirmAnchorBtn');
  const rewardHint = document.getElementById('anchorRewardHint');
  const nextReward = getStreakShellReward(checkedInToday ? state.streakDays : state.streakDays + 1);

  if (anchorQuote) anchorQuote.textContent = state.sobrietyAnchor.statement;
  if (anchorBadge) {
    anchorBadge.textContent = checkedInToday ? 'Checked In Today' : 'Check-In Due';
    anchorBadge.classList.toggle('is-done', checkedInToday);
  }
  if (confirmBtn) {
    confirmBtn.disabled = checkedInToday;
    confirmBtn.textContent = checkedInToday ? 'Confirmed Today' : `Confirm Today (+${nextReward} Shell${nextReward === 1 ? '' : 's'})`;
  }
  if (rewardHint) {
    rewardHint.textContent = `Shells come strictly from daily check-ins: next check-in earns +${nextReward} Shell${nextReward === 1 ? '' : 's'} (scales with streak up to 15/day).`;
  }

  const tagsRow = document.getElementById('anchorTagsRow');
  if (tagsRow) {
    tagsRow.innerHTML = (state.sobrietyAnchor.pillars || []).map((tag, idx) => `
          <span class="tag-pill">
            <span>${escapeHtml(tag)}</span>
            <button type="button" onclick="removeAnchorTag(${idx})" aria-label="Remove tag">✕</button>
          </span>
        `).join('');
  }

  const focusInput = document.getElementById('focusInput');
  const focusStatus = document.getElementById('focusStatusText');
  if (focusInput && document.activeElement !== focusInput && state.dailyPledge.lastPledgeDate === today) {
    focusInput.value = state.dailyPledge.lastPledgeNote || '';
  }
  if (focusStatus) {
    focusStatus.textContent = state.dailyPledge.lastPledgeNote
      ? `Active 24h focus: "${state.dailyPledge.lastPledgeNote}"`
      : 'No 24-hour focus set yet.';
  }

  const debriefInput = document.getElementById('debriefInput');
  const debriefStatus = document.getElementById('debriefStatusText');
  const debriefBadge = document.getElementById('debriefBadge');
  if (debriefInput && document.activeElement !== debriefInput && state.dailyPledge.lastDebriefDate === today) {
    debriefInput.value = state.dailyPledge.lastDebriefNote || '';
  }
  const hasDebriefToday = state.dailyPledge.lastDebriefDate === today && Boolean(state.dailyPledge.lastDebriefNote);
  if (debriefBadge) {
    debriefBadge.textContent = hasDebriefToday ? 'Saved Today' : 'Optional';
  }
  if (debriefStatus) {
    debriefStatus.textContent = hasDebriefToday
      ? `Saved debrief: "${state.dailyPledge.lastDebriefNote}"`
      : 'No debrief saved yet today.';
  }

  const mInput = document.getElementById('dailyMoneyInput');
  const hInput = document.getElementById('dailyHoursInput');
  if (mInput && document.activeElement !== mInput) mInput.value = String(state.deckSavings.dailyMoney || 0);
  if (hInput && document.activeElement !== hInput) hInput.value = String(state.deckSavings.dailyHours || 0);
  renderSavingsBreakdown();

  const proverbEl = document.getElementById('proverbDisplay');
  if (proverbEl) {
    const idx = ((Number(state.codaQuoteIndex) || 0) % CODA_QUOTES.length + CODA_QUOTES.length) % CODA_QUOTES.length;
    proverbEl.textContent = CODA_QUOTES[idx];
  }

  render21Question();
  renderRiskPivot();
  const urgeList = document.getElementById('urgeRecentList');
  if (urgeList) {
    urgeList.innerHTML = state.chopLogs.length
      ? state.chopLogs.slice(0, 4).map((c) => `
              <div class="tag-pill" style="border-radius:8px; justify-content:space-between;">
                <span><strong>${escapeHtml(c.trigger)}</strong> (${escapeHtml(c.level)}/10) → ${escapeHtml(c.action)}</span>
                <span>${escapeHtml(c.time)}</span>
              </div>
            `).join('')
      : '<p class="status-line" style="margin-top:0;">No urges logged yet.</p>';
  }
  renderFinn();

  const selectedShape = normalizeNoteShape(document.getElementById('quickNoteShape')?.value || 'rounded');
  const selectedFont = normalizeNoteFont(document.getElementById('quickNoteFont')?.value || 'default');
  const selectedColor = sanitizeNoteColor(document.getElementById('quickNoteColor')?.value || '#7dd3fc');
  const quickNoteInput = document.getElementById('quickNoteInput');
  if (quickNoteInput) {
    quickNoteInput.style.background = selectedColor;
    quickNoteInput.style.color = '#051629';
    quickNoteInput.style.fontFamily = getNoteFontCss(selectedFont);
  }

  ensureCollageCaptions();
  const allLayouts = getAllCollageLayouts();
  const collage = getCollageLayout();
  const notesGrid = document.getElementById('cleanNotesGrid');
  const collageBadge = document.getElementById('collageLayoutBadge');
  const collageCaptionDisplay = document.getElementById('collageCaptionDisplay');
  const collageCaptionLayoutTag = document.getElementById('collageCaptionLayoutTag');
  const collageCaptionInput = document.getElementById('collageCaptionInput');
  const deleteCustomBtn = document.getElementById('deleteCustomCollageBtn');
  const pinnedOnlyBtn = document.getElementById('pinnedOnlyToggleBtn');
  const backdropSelect = document.getElementById('boardBackdropSelect');
  const activeBackdrop = normalizeBoardBackdrop(state.boardBackdrop);

  if (backdropSelect && document.activeElement !== backdropSelect) {
    backdropSelect.value = activeBackdrop;
  }

  if (pinnedOnlyBtn) {
    const isPinnedOnly = Boolean(state.pinnedOnlyFilter);
    pinnedOnlyBtn.textContent = isPinnedOnly ? 'Pinned Only: On' : 'Pinned Only: Off';
    pinnedOnlyBtn.classList.toggle('btn-primary', isPinnedOnly);
    pinnedOnlyBtn.classList.toggle('btn-secondary', !isPinnedOnly);
  }

  if (collageBadge) {
    collageBadge.textContent = `Collage ${collage.idx + 1}/${allLayouts.length} • ${collage.label}`;
  }
  if (collageCaptionDisplay) {
    collageCaptionDisplay.textContent = state.collageCaptions[collage.key] || `${collage.label} Collage`;
  }
  if (collageCaptionLayoutTag) {
    collageCaptionLayoutTag.textContent = collage.isCustom ? `Custom • ${collage.label}` : collage.label;
  }
  if (collageCaptionInput && document.activeElement !== collageCaptionInput) {
    collageCaptionInput.value = state.collageCaptions[collage.key] || `${collage.label} Collage`;
  }
  if (deleteCustomBtn) {
    deleteCustomBtn.classList.toggle('hidden', !collage.isCustom);
  }

  if (notesGrid) {
    notesGrid.className = 'board-canvas';
    if (activeBackdrop !== 'default') {
      notesGrid.classList.add(`board-theme-${activeBackdrop}`);
    }
    notesGrid.style.removeProperty('--custom-cols');
    notesGrid.style.removeProperty('--custom-gap');

    if (collage.isCustom) {
      notesGrid.classList.add(`collage-custom-${collage.arrangement || 'even-grid'}`);
      notesGrid.style.setProperty('--custom-cols', String(collage.cols || 2));
      notesGrid.style.setProperty('--custom-gap', `${Number.isFinite(Number(collage.gap)) ? Number(collage.gap) : 14}px`);
      if (collage.tilt && collage.tilt !== 'none') {
        notesGrid.classList.add(`tilt-${collage.tilt}`);
      }
    } else if (collage.key !== 'grid') {
      notesGrid.classList.add(`collage-${collage.key}`);
    }

    const totalOrdered = getOrderedNotes();
    const ordered = getDisplayedNotes();
    if (!ordered.length) {
      notesGrid.innerHTML = state.pinnedOnlyFilter && totalOrdered.length
        ? '<div class="card-sub">No pinned notes yet. Pin a note or toggle Pinned Only off.</div>'
        : '<div class="card-sub">No notes pinned yet. Add a quick reminder or win above.</div>';
    } else {
      notesGrid.innerHTML = ordered.map((n, idx) => {
        const safeColor = sanitizeNoteColor(n.color);
        const isPreviewCard = idx === 0 && !String(n.text || '').trim() && !n.imageUrl;
        const cardShape = isPreviewCard ? selectedShape : normalizeNoteShape(n.shape || selectedShape);
        const noteFont = isPreviewCard ? selectedFont : normalizeNoteFont(n.font || selectedFont);
        const rawText = isPreviewCard ? 'Live note preview' : (n.text || '');
        const renderedBody = noteFont === 'shuffle'
          ? formatShuffledText(rawText)
          : escapeHtml(rawText);
        const safeImg = sanitizeImageDataUrl(n.imageUrl);
        const isLocked = Boolean(n.locked);
        const isSelected = !isPreviewCard && selectedNoteIds.has(String(n.id));
        const isEditing = !isPreviewCard && !isLocked && String(editingNoteId) === String(n.id);
        const isPinned = Boolean(n.pinned);
        const canMoveLeft = !state.pinnedOnlyFilter && !isLocked && idx > 0;
        const canMoveRight = !state.pinnedOnlyFilter && !isLocked && idx < ordered.length - 1;

        return `
              <div class="note-tile shape-${cardShape} font-${noteFont} ${isPinned ? 'is-pinned' : ''} ${isLocked ? 'is-locked' : ''} ${isSelected ? 'is-selected' : ''}" data-note-id="${escapeHtml(n.id)}" draggable="${isEditing || isLocked ? 'false' : 'true'}" style="background:${safeColor};">
                <div class="note-tile-top">
                  <span>${boardSelectMode && !isPreviewCard ? `<input type="checkbox" class="note-select-chk" ${isSelected ? 'checked' : ''} onchange="toggleNoteSelection('${escapeHtml(n.id)}')" aria-label="Select note">` : ''}${isLocked ? '🔒 ' : ''}${isPinned ? '📌 ' : ''}${escapeHtml(n.recipient || '@Myself')}${n.editedAt ? ` • ed ${escapeHtml(n.editedAt)}` : ''}</span>
                  ${isPreviewCard ? '' : `
                    <div class="note-tile-actions">
                      <span class="note-drag-grip" title="Drag to reorder" aria-label="Drag to reorder">⠿</span>
                      <button type="button" class="note-del-btn" ${canMoveLeft ? '' : 'disabled'} onclick="moveNoteStep('${escapeHtml(n.id)}', -1)" title="Move earlier">◀</button>
                      <button type="button" class="note-del-btn" ${canMoveRight ? '' : 'disabled'} onclick="moveNoteStep('${escapeHtml(n.id)}', 1)" title="Move later">▶</button>
                      <button type="button" class="note-del-btn ${isPinned ? 'is-active' : ''}" onclick="togglePinNote('${escapeHtml(n.id)}')" title="${isPinned ? 'Unpin note' : 'Pin note'}">${isPinned ? 'Pinned' : 'Pin'}</button>
                      <button type="button" class="note-del-btn ${isLocked ? 'is-locked-btn' : ''}" onclick="toggleLockNote('${escapeHtml(n.id)}')" title="${isLocked ? 'Unlock note' : 'Lock note'}">${isLocked ? '🔒' : '🔓'}</button>
                      <button type="button" class="note-del-btn" onclick="duplicateCleanNote('${escapeHtml(n.id)}')" title="Duplicate note">⧉</button>
                      <button type="button" class="note-del-btn" ${isLocked ? 'disabled' : ''} onclick="startEditNote('${escapeHtml(n.id)}')" title="Edit note">Edit</button>
                      <button type="button" class="note-del-btn" ${isLocked ? 'disabled' : ''} onclick="deleteCleanNote('${escapeHtml(n.id)}')" title="Delete note">✕</button>
                    </div>
                  `}
                </div>
                ${isEditing ? `
                  <div class="note-edit-stack">
                    <textarea id="editNoteText-${escapeHtml(n.id)}" class="note-edit-textarea">${escapeHtml(n.text || '')}</textarea>
                    <div class="note-edit-row">
                      <select id="editNoteShape-${escapeHtml(n.id)}" class="note-edit-select" title="Shape">
                        ${ALLOWED_NOTE_SHAPES.map((sh) => `<option value="${sh}" ${cardShape === sh ? 'selected' : ''}>${sh}</option>`).join('')}
                      </select>
                      <select id="editNoteFont-${escapeHtml(n.id)}" class="note-edit-select" title="Font">
                        ${['default', 'shuffle', 'typewriter', 'stencil', 'serif'].map((fn) => `<option value="${fn}" ${noteFont === fn ? 'selected' : ''}>${fn}</option>`).join('')}
                      </select>
                      <select id="editNoteColor-${escapeHtml(n.id)}" class="note-edit-select" title="Color">
                        ${ALLOWED_NOTE_COLORS.map((hex) => `<option value="${hex}" ${safeColor === hex ? 'selected' : ''}>${hex}</option>`).join('')}
                      </select>
                    </div>
                    <div class="note-edit-row">
                      <button type="button" class="note-del-btn is-active" onclick="saveEditNote('${escapeHtml(n.id)}')">Save</button>
                      <button type="button" class="note-del-btn" onclick="cancelEditNote()">Cancel</button>
                    </div>
                  </div>
                ` : `
                  ${safeImg ? `<img src="${escapeHtml(safeImg)}" class="note-tile-img expandable-photo" alt="Note photo" title="Click to expand photo" onclick="openImageLightbox(this.src, 'Note Photo • ${escapeHtml(n.recipient || '@Myself')}', this)">` : ''}
                  <div class="note-tile-body">${renderedBody}</div>
                `}
                <div class="note-tile-foot">
                  <span>${escapeHtml(n.createdAt || '')}</span>
                  <span>${escapeHtml(cardShape)} • ${escapeHtml(noteFont)}</span>
                </div>
              </div>
            `;
      }).join('');
    }
    setupNoteDragAndDrop();
    updateBoardControlButtons();
  }

  renderCrewSlideshow();
  syncCrewReelDisplay();
  renderTop3CrewDraw();
  renderSwimmerSearch();

  const reefBox = document.getElementById('reefPreviewBox');
  const zoneBadge = document.getElementById('reefZoneBadge');
  const equippedReef = LOCKER_CATALOG.filter((item) => item.slot === 'reef' && state.equippedItems.includes(item.id));
  if (reefBox) {
    reefBox.innerHTML = equippedReef.length
      ? equippedReef.map((i) => `<span title="${escapeHtml(i.name)}">${i.icon}</span>`).join('')
      : '<span style="font-size:0.9rem;color:var(--text-secondary);">Equip reef items below to build your reef.</span>';
  }
  if (zoneBadge) {
    zoneBadge.textContent = days >= 14 ? 'Coral Sanctuary' : days >= 7 ? 'Kelp Current' : 'Sunlight Zone';
  }

  const lockerGrid = document.getElementById('lockerGrid');
  if (lockerGrid) {
    lockerGrid.innerHTML = LOCKER_CATALOG.map((item) => {
      const owned = state.ownedItems.includes(item.id);
      const equipped = state.equippedItems.includes(item.id);
      const canAfford = state.shells >= item.cost;
      let btnLabel = `Unlock (${item.cost} 🐚)`;
      let btnClass = 'btn-primary';
      let disabled = !canAfford;

      if (owned) {
        disabled = false;
        btnLabel = equipped ? 'Equipped (Unequip)' : 'Equip';
        btnClass = equipped ? 'btn-secondary' : 'btn-primary';
      }

      return `
            <div class="locker-item">
              <div class="locker-item-top">
                <span>${item.icon} ${escapeHtml(item.name)}</span>
                <span class="badge">${item.cost} 🐚</span>
              </div>
              <button type="button" class="btn ${btnClass}" ${disabled ? 'disabled' : ''} onclick="buyOrToggleItem('${escapeHtml(item.id)}')">${btnLabel}</button>
            </div>
          `;
    }).join('');
  }

  const topBtn = document.getElementById('topColorBtn');
  const boardBtn = document.getElementById('boardColorBtn');
  const reefBtn = document.getElementById('reefColorBtn');
  const topHexLabel = document.getElementById('topColorHexLabel');
  const boardHexLabel = document.getElementById('boardColorHexLabel');
  const reefHexLabel = document.getElementById('reefColorHexLabel');
  if (topBtn) {
    topBtn.style.background = state.ceilingColor;
    topBtn.classList.toggle('is-open', activeColorSlot === 'ceiling');
  }
  if (boardBtn) {
    boardBtn.style.background = state.stickyBoardColor;
    boardBtn.classList.toggle('is-open', activeColorSlot === 'board');
  }
  if (reefBtn) {
    reefBtn.style.background = state.reefColor;
    reefBtn.classList.toggle('is-open', activeColorSlot === 'reef');
  }
  if (topHexLabel) topHexLabel.textContent = String(state.ceilingColor || '#07284a').toUpperCase();
  if (boardHexLabel) boardHexLabel.textContent = String(state.stickyBoardColor || '#062547').toUpperCase();
  if (reefHexLabel) reefHexLabel.textContent = String(state.reefColor || '#062b52').toUpperCase();

  const modelInput = document.getElementById('finnModelInput');
  if (modelInput && document.activeElement !== modelInput) {
    modelInput.value = getActiveOllamaModel();
  }
  setFinnStatusBadge(finnOllamaStatus);

  const lockLabel = document.getElementById('lockStatusLabel');
  if (lockLabel) lockLabel.textContent = state.pinCode ? 'Enabled' : 'Off';

  document.getElementById('subGateModal')?.classList.toggle('hidden', !state.monthlyLifeTracker.subscriptionRequired);
}

function initApp() {
  loadState();
  initColorWheelListeners();
  initMemoryGame();
  initGuess10Game();
  render();
  tickClocks();
  setInterval(tickClocks, 1000);
  startCrewSlideTimer();
  loadSavedCrewVideos();
  requestAnimationFrame(animateCrewReel);
  checkOllamaHealth();
  appInitialized = true;
  window.addEventListener('resize', syncHeaderHeight);
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') closeImageLightbox();
  });
  if (state.pinCode) lockNow();
}

initApp();
