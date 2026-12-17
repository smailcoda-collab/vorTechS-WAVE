const STORAGE_KEY = 'vortechs_wave_state_v1';
const FEED_STORAGE_KEY = 'vortechs_wave_feed_v1';
const MEDIA_DB_NAME = 'vortechs_wave_media_db';
const MEDIA_STORE_NAME = 'crew_videos';
const LOGO_STORE_NAME = 'crew_logos';
const OLLAMA_URL = 'http://localhost:11434/api/chat';
const OLLAMA_MODEL = 'qwen2.5:0.5b';
const ALLOWED_CYCLE_LIMITS = [7, 14, 21, 30];
const ALLOWED_REEL_PACES = [0.5, 1, 2];
const WAVE_POST_COLORS = ['#c4b5fd', '#fdba74', '#bef264', '#f9a8d4'];
const ALLOWED_NOTE_COLORS = ['#7dd3fc', '#5eead4', '#fde047', '#fda4af'];
const ALLOWED_NOTE_SHAPES = ['rect', 'rounded', 'cut-corner', 'slant-tag', 'pill'];
const ALLOWED_BOARD_BACKDROPS = ['default', 'glass', 'sand', 'kelp'];

function sanitizeNoteColor(hex) {
  const clean = String(hex || '').trim().toLowerCase();
  return ALLOWED_NOTE_COLORS.includes(clean) ? clean : ALLOWED_NOTE_COLORS[0];
}

function sanitizeImageDataUrl(url) {
  const clean = String(url || '').trim();
  if (/^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);/i.test(clean)) return clean;
  return '';
}

function hashPinSync(pin) {
  const s = String(pin || '').trim();
  if (!s) return '';
  if (s.startsWith('pin_')) return s;
  let h1 = 0xdeadbeef ^ s.length;
  let h2 = 0x41c6ce57 ^ s.length;
  for (let i = 0; i < s.length; i += 1) {
    const ch = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `pin_${(h2 >>> 0).toString(16).padStart(8, '0')}${(h1 >>> 0).toString(16).padStart(8, '0')}`;
}

function readCompressedImageFile(file, maxDim = 960, quality = 0.82) {
  return new Promise((resolve) => {
    if (!file) {
      resolve('');
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => resolve('');
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      if (!rawUrl.startsWith('data:image/') || rawUrl.startsWith('data:image/svg+xml')) {
        resolve(sanitizeImageDataUrl(rawUrl));
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(sanitizeImageDataUrl(rawUrl));
      img.onload = () => {
        try {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (!w || !h) {
            resolve(sanitizeImageDataUrl(rawUrl));
            return;
          }
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.max(1, Math.round((h * maxDim) / w));
              w = maxDim;
            } else {
              w = Math.max(1, Math.round((w * maxDim) / h));
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(sanitizeImageDataUrl(rawUrl));
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          const compressed = canvas.toDataURL('image/jpeg', quality);
          const pngFallback = file.type === 'image/png' ? canvas.toDataURL('image/png') : compressed;
          const best = compressed.length <= pngFallback.length ? compressed : pngFallback;
          resolve(sanitizeImageDataUrl(best.length < rawUrl.length ? best : rawUrl));
        } catch (_) {
          resolve(sanitizeImageDataUrl(rawUrl));
        }
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

const SIMON_TONES = {
  sky: 329.63,
  seafoam: 392.00,
  sun: 440.00,
  coral: 523.25,
  chime: 587.33
};

const BUILTIN_COLLAGE_LAYOUTS = [
  { key: 'grid', label: 'Grid', signature: 'builtin-grid|auto|12|none', isCustom: false },
  { key: 'mosaic', label: 'Mosaic', signature: 'builtin-mosaic|3|12|none', isCustom: false },
  { key: 'split', label: 'Split', signature: 'staggered-columns|2|16|none', isCustom: false },
  { key: 'layered', label: 'Layered', signature: 'builtin-layered|flex|0|dynamic', isCustom: false },
  { key: 'star', label: 'Star', signature: 'featured-first|flex|14|dynamic', isCustom: false },
  { key: 'strip', label: 'Strip', signature: 'horizontal-ribbon|1|12|none', isCustom: false },
  { key: 'cascade', label: 'Cascade', signature: 'builtin-cascade|1|10|none', isCustom: false }
];

const LOCKER_CATALOG = [
  { id: 'driftwood', name: 'Driftwood Perch', icon: '🪵', cost: 5, slot: 'reef' },
  { id: 'reef-fish', name: 'Reef Fish', icon: '🐠', cost: 8, slot: 'reef' },
  { id: 'sea-worm', name: 'Tide Worm', icon: '🪱', cost: 6, slot: 'reef' },
  { id: 'crab', name: 'Shore Crab', icon: '🦀', cost: 12, slot: 'reef' },
  { id: 'octopus', name: 'Deep Octopus', icon: '🐙', cost: 18, slot: 'reef' },
  { id: 'cap-wave', name: 'Wave Rider Cap', icon: '🏄', cost: 10, slot: 'avatar' }
];

const BASE_TS = Date.now() - 86400000;
const CREW_ROSTER = [
  { name: 'C0DA', handle: '@c0da', role: 'CREW Lead • Recovery', score: 24, scoreReachedAt: BASE_TS + 120000 },
  { name: 'Harbor Keeper', handle: '@harbor', role: 'CREW Member • Recovery', score: 24, scoreReachedAt: BASE_TS + 45000 },
  { name: 'Tide Runner', handle: '@tiderunner', role: 'CREW Member • Recovery', score: 19, scoreReachedAt: BASE_TS + 210000 },
  { name: 'Kelp Drift', handle: '@kelpdrift', role: 'CREW Supporter • Ally', score: 19, scoreReachedAt: BASE_TS + 90000 },
  { name: 'vorTechS CREW', handle: '@vortechs', role: 'CREW Watch • Signal', score: 15, scoreReachedAt: BASE_TS + 300000 }
];

const QUESTIONS_21 = [
  'What exact physical sensation is happening in your body right this second?',
  'If you cave to this urge, what does tomorrow morning feel like at 8:00 AM?',
  'What emotion is sitting underneath the craving—stress, boredom, loneliness, or anger?',
  'Where can you move your feet for the next 5 minutes to change your environment?',
  'What is one thing you have already done today that proves you can hold the line?',
  'If a close friend had this exact urge right now, what honest advice would you give them?',
  'How much money or time does saying no protect today?',
  'What usually triggers your strongest urges, and are you tired or hungry right now?',
  'Can you delay acting on this for just 15 minutes while breathing slowly?',
  'What song, walk, shower, or task breaks this mental loop fastest for you?',
  'What story is your urge telling you that is only half-true or exaggerated?',
  'Who in your corner would be glad you stayed steady tonight?',
  'What is one small win you can finish in the next 10 minutes?',
  'How does your head feel after a clean night of sleep versus after a slip?',
  'What boundary or habit keeps your evening safer tomorrow?',
  'Are you trying to solve a real problem or just trying to numb out?',
  'What happens to your streak and self-respect if you hold firm today?',
  'What cold drink or healthy snack can you grab right now?',
  'What part of your day has been genuinely calm or solid so far?',
  'If this wave passes in 20 minutes, will you be glad you stayed put?',
  'What is your one clear next move for the rest of today?'
];

const ORACLE_REPLIES = [
  'Yes — clear water ahead.',
  'No — let that wave roll past.',
  'Yes — steady tide favors it.',
  'No — hold your anchor for now.',
  'Yes — keep it simple and go for it.',
  'No — wait until the chop settles.',
  'Yes — good momentum on that move.',
  'No — pass on that one today.'
];

const CODA_QUOTES = [
  '"Low tide isn\'t empty water—it\'s the sea pulling back its breath before the next push."',
  '"Surface chop can kick up whitecaps all afternoon while the deep water underneath stays still."',
  '"Fight a rip current dead-on and you burn out; angle across the pull and let the water work with you."',
  '"You don\'t need glass-flat water to stay afloat—you just need enough buoyancy to ride the roll."',
  '"Long crossings are won one stroke at a time, not by staring at the far horizon."',
  '"Every squall looks permanent while rain is hitting your face, right up until the sky clears behind it."',
  '"An urge is a swell, not a shoreline—it rises, peaks, and loses push if you don\'t feed it."',
  '"Steady beats dramatic every single watch."',
  '"You never regret waking up clear-headed after turning down a bad bargain."',
  '"A calm harbor doesn\'t mean zero wind; it means good lines and solid anchor hold."',
  '"Cravings lie about speed—they promise instant relief and bill you with compound interest."',
  '"One clean hour stacked on the last clean hour is real ground gained."',
  '"Don\'t negotiate with rough water while your pulse is running hot; wait for the set to pass."',
  '"Discipline is just deciding ahead of time where the helm points when the tide turns."',
  '"Even slow headway clears the reef if you keep steering."',
  '"Boredom is a flat sea—add a real task or step outside before you invent trouble."',
  '"Your standards don\'t need a crowd to stay valid; hold them because you live with the outcome."',
  '"A bad five minutes doesn\'t erase a solid run unless you hand it the keys."',
  '"Check your ballast before blaming the swell—hunger, fatigue, and isolation weigh heavy."',
  '"Salt stings a fresh cut, and truth stings a habit—both clear things out."',
  '"You don\'t have to solve next month tonight; just stay upright through the current watch."',
  '"Real strength looks quiet: saying no once and moving on without a speech."',
  '"The tide comes in and goes out on its own clock—so does a craving."',
  '"Keep your hands busy and your head honest when the evening stretches long."',
  '"A shortcut across sharp coral usually costs more time than going around."',
  '"Confidence isn\'t feeling fearless; it\'s knowing you can ride out discomfort without folding."',
  '"Clear mornings are built the night before by what you refuse to touch."',
  '"Let the noise crash on the outer bar; keep your inner water quiet."',
  '"Every time you outlast a pull without caving, you weaken its leverage next round."',
  '"Good navigation means spotting the rip early, not swimming harder after you\'re dragged out."',
  '"Rest is part of seamanship—run yourself into the ground and every ripple feels like a storm."',
  '"You owe yourself honesty first; everything else gets easier once you stop spinning excuses."',
  '"A small, deliberate win beats a loud promise every time."',
  '"When the fog rolls in, hold your course and wait for visibility—don\'t spin in circles."',
  '"Staying clear isn\'t giving up good things; it\'s keeping your best things intact."',
  '"Next wave coming—set your stance, breathe once, and let it roll under you."'
];

const RISK_PIVOTS = {
  'after-work': {
    risk: 'Transition fatigue and stress buildup after tasks.',
    pivot: 'Change clothes and step outside for 8 minutes before checking your phone or heading near triggers.'
  },
  'late-night': {
    risk: 'Low willpower + tiredness makes rationalizing fast.',
    pivot: 'Drink a full glass of water, run one 4-7-8 breath cycle, and set a hard room stop.'
  },
  'boredom': {
    risk: 'Unstructured time invites restlessness and bargaining.',
    pivot: 'Switch rooms, put on ocean audio, or knock out one 10-minute physical task.'
  },
  'stress': {
    risk: 'Anger or frustration pushes you to numb out fast.',
    pivot: 'Log the trigger below and talk it straight with Lifeguard Finn or another CREW member.'
  }
};

const FINN_PROMPT = [
  'You are Lifeguard Finn, a direct, grounded craving coach inside vorTechS WAVE.',
  'Help vorTechS CREW members talk through cravings step by step. Encourage real effort without flattery or yes-bot agreement.',
  'Push back calmly on rationalizations, note real-world downsides plainly without shaming, and give concrete next steps.'
].join(' ');

function makeCrewSvgDataUri(title, badge, c1, c2, glyph) {
  const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="320" height="120" viewBox="0 0 320 120">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${c1}"/>
              <stop offset="100%" stop-color="${c2}"/>
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="312" height="112" rx="16" fill="#041528" stroke="url(#g)" stroke-width="3"/>
          <circle cx="58" cy="60" r="32" fill="url(#g)" opacity="0.22"/>
          <text x="58" y="68" text-anchor="middle" font-size="28" fill="#ffffff">${glyph}</text>
          <text x="108" y="54" font-family="system-ui,sans-serif" font-weight="900" font-size="20" fill="#f8fcff">${title}</text>
          <text x="108" y="78" font-family="system-ui,sans-serif" font-weight="700" font-size="12" fill="#7dd3fc">${badge}</text>
        </svg>
      `.trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const DEFAULT_ID_CARD_PHOTO = makeCrewSvgDataUri('WAVE ID PASS', 'vorTechS CREW MEMBER', '#2dd4bf', '#38bdf8', '🪪');
const DEFAULT_PROFILE_PHOTO = makeCrewSvgDataUri('WAVE CREW', 'PROFILE PIC', '#38bdf8', '#2dd4bf', '🏄');

const CREW_REELS = [
  { title: 'REEL 01 • Dawn Break Lineup', c1: '#0284c7', c2: '#2dd4bf', waveAmp: 16, speed: 0.045 },
  { title: 'REEL 02 • Hold The Line — Reef Shift', c1: '#0f766e', c2: '#38bdf8', waveAmp: 22, speed: 0.065 },
  { title: 'REEL 03 • Night Watch Beacon', c1: '#1d4ed8', c2: '#fbbf24', waveAmp: 12, speed: 0.032 }
];

const state = {
  userName: 'C0DA',
  profilePhotoUrl: '',
  idCardPhotoUrl: '',
  customCrewSlides: [],
  dailyLogoCycleLimit: 14,
  reelCyclePace: 1,
  ollamaModel: OLLAMA_MODEL,
  lastChimedHourKey: '',
  collageLayoutIndex: 0,
  boardBackdrop: 'default',
  customCollages: [],
  pinnedOnlyFilter: false,
  weeklyWinnerName: '',
  weeklyWinnerReason: '',
  crewScores: {
    c0da: { score: 24, scoreReachedAt: BASE_TS + 120000 }
  },
  collageCaptions: {
    grid: 'Grid Collage',
    mosaic: 'Mosaic Collage',
    split: 'Split Collage',
    layered: 'Layered Collage',
    star: 'Star Collage',
    strip: 'Strip Collage',
    cascade: 'Cascade Collage'
  },
  startDate: new Date().toISOString().slice(0, 10),
  streakDays: 1,
  lastCheckInDate: null,
  shells: 15,
  extraLives: 3,
  monthlyLifeTracker: {
    monthKey: new Date().toISOString().slice(0, 7),
    relapsesThisMonth: 0,
    subscriptionRequired: false
  },
  ownedItems: ['driftwood', 'reef-fish'],
  equippedItems: ['driftwood', 'reef-fish'],
  pinCode: '',
  ceilingColor: '#07284a',
  stickyBoardColor: '#062547',
  reefColor: '#062b52',
  sobrietyAnchor: {
    statement: 'Stay clear-headed, keep my freedom and self-respect, and ride out urges without trading tomorrow for a temporary escape.',
    pillars: ['Clear mind & steady mood', 'Self-respect & integrity', 'Health & sleep'],
    lastConfirmedDate: null
  },
  dailyPledge: {
    lastPledgeDate: null,
    lastPledgeNote: '',
    lastDebriefDate: null,
    lastDebriefNote: ''
  },
  deckSavings: {
    dailyMoney: 0,
    dailyHours: 0
  },
  chopLogs: [],
  notes: [],
  codaQuoteIndex: 0
};

let feedPosts = [];
let editingNoteId = null;
let draggedNoteId = null;
let touchDraggingNoteId = null;
let touchHoverNoteId = null;
let audioOn = false;
let audioCtx = null;
let oceanNodes = null;
let breathRunning = false;
let breathStart = 0;
let breathRaf = null;
let coolOffEnd = null;
let finnMessages = [];
let finnBusy = false;
let finnOllamaStatus = 'Checking...';

let q21Index = 0;
let bubbleRunning = false;
let bubbleScore = 0;
let bubbleTimer = null;
let bubblesList = [];
let click5Running = false;
let click5Count = 0;
let click5EndAt = 0;
let click5Timer = null;
let memCards = [];
let memOpen = [];
let memMatched = 0;
let guessTarget = 5;
let guessTries = 0;
let guessSolved = false;
let guessedNums = [];

let crewSlideIdx = 0;
let crewSlideAuto = true;
let crewSlideTimer = null;
let sundayPreviewOverride = false;
let savedCrewVideos = [];
let crewMediaIdx = 0;
let crewReelPlaying = true;
let crewReelPhase = 0;
let crewReelCycleAccum = 0;
let activeLoadedVideoId = '';

/* ================= FULL-PALETTE COLOR WHEEL ENGINE ================= */
let activeColorSlot = null;
let wheelHsv = { h: 210, s: 0.9, v: 0.29 };
let wheelDragging = false;

const COLOR_SLOT_META = {
  ceiling: { title: 'Top Bar Color', defaultHex: '#07284a' },
  board: { title: 'Board Color', defaultHex: '#062547' },
  reef: { title: 'Reef Color', defaultHex: '#062b52' }
};

function normalizeHex6(raw, fallback = '#07284a') {
  const cleaned = String(raw || '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(cleaned)) return cleaned.toLowerCase();
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) return `#${cleaned.toLowerCase()}`;
  if (/^#[0-9a-fA-F]{3}$/.test(cleaned)) {
    const r = cleaned[1];
    const g = cleaned[2];
    const b = cleaned[3];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return fallback;
}

function hsvToRgb(h, s, v) {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (h < 60) {
    r1 = c; g1 = x; b1 = 0;
  } else if (h < 120) {
    r1 = x; g1 = c; b1 = 0;
  } else if (h < 180) {
    r1 = 0; g1 = c; b1 = x;
  } else if (h < 240) {
    r1 = 0; g1 = x; b1 = c;
  } else if (h < 300) {
    r1 = x; g1 = 0; b1 = c;
  } else {
    r1 = c; g1 = 0; b1 = x;
  }
  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255)
  };
}

function hsvToHex(h, s, v) {
  const { r, g, b } = hsvToRgb(h, s, v);
  return `#${[r, g, b].map((n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0')).join('')}`;
}

function hexToHsv(hex) {
  const norm = normalizeHex6(hex, '#07284a');
  const r = parseInt(norm.slice(1, 3), 16) / 255;
  const g = parseInt(norm.slice(3, 5), 16) / 255;
  const b = parseInt(norm.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === r) h = 60 * (((g - b) / d) % 6);
    else if (max === g) h = 60 * ((b - r) / d + 2);
    else h = 60 * ((r - g) / d + 4);
  }
  if (h < 0) h += 360;
  const s = max === 0 ? 0 : d / max;
  const v = max;
  return { h, s, v };
}

function drawColorWheelCanvas() {
  const canvas = document.getElementById('colorWheelCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const radius = w / 2;
  const imgData = ctx.createImageData(w, h);
  const data = imgData.data;

  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const idx = (y * w + x) * 4;
      if (dist <= radius) {
        let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
        if (deg < 0) deg += 360;
        const sat = Math.min(1, dist / radius);
        const rgb = hsvToRgb(deg, sat, wheelHsv.v);
        data[idx] = rgb.r;
        data[idx + 1] = rgb.g;
        data[idx + 2] = rgb.b;
        data[idx + 3] = 255;
      } else {
        data[idx + 3] = 0;
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);
}

function syncColorWheelUi(updateHexText = true) {
  const hex = hsvToHex(wheelHsv.h, wheelHsv.s, wheelHsv.v);
  const upperHex = hex.toUpperCase();
  const cursor = document.getElementById('colorWheelCursor');
  const preview = document.getElementById('colorWheelPreviewStrip');
  const previewHex = document.getElementById('colorWheelPreviewHex');
  const valPct = document.getElementById('colorWheelValPct');
  const slider = document.getElementById('colorWheelBrightnessSlider');
  const hexInput = document.getElementById('colorWheelHexInput');

  const radius = 92;
  const rad = (wheelHsv.h * Math.PI) / 180;
  const px = radius + Math.cos(rad) * (wheelHsv.s * radius);
  const py = radius + Mat