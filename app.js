const STORAGE_KEY = 'vortechs_wave_state_v1';
const FEED_STORAGE_KEY = 'vortechs_wave_feed_v1';
const MEDIA_DB_NAME = 'vortechs_wave_media_db';
const MEDIA_STORE_NAME = 'crew_videos';
const OLLAMA_URL = 'http://localhost:11434/api/chat';
const OLLAMA_MODEL = 'qwen2.5:0.5b';
const ALLOWED_CYCLE_LIMITS = [7, 14, 21, 30];
const ALLOWED_REEL_PACES = [0.5, 1, 2];
const WAVE_POST_COLORS = ['#c4b5fd', '#fdba74', '#bef264', '#f9a8d4'];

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
    const py = radius + Math.sin(rad) * (wheelHsv.s * radius);

    if (cursor) {
        cursor.style.left = `${px.toFixed(1)}px`;
        cursor.style.top = `${py.toFixed(1)}px`;
        cursor.style.background = hex;
    }
    if (preview) preview.style.background = hex;
    if (previewHex) previewHex.textContent = upperHex;
    const pct = Math.max(5, Math.min(100, Math.round(wheelHsv.v * 100)));
    if (valPct) valPct.textContent = `${pct}%`;
    if (slider) slider.value = String(pct);
    if (updateHexText && hexInput && document.activeElement !== hexInput) {
        hexInput.value = hex;
    }
}

function applyColorFromWheel(hex, updateHexText = true) {
    if (!activeColorSlot) return;
    const norm = normalizeHex6(hex, COLOR_SLOT_META[activeColorSlot]?.defaultHex || '#07284a');
    if (activeColorSlot === 'ceiling') state.ceilingColor = norm;
    if (activeColorSlot === 'board') state.stickyBoardColor = norm;
    if (activeColorSlot === 'reef') state.reefColor = norm;
    syncColorWheelUi(updateHexText);
    saveState();
}

function openColorWheelPopover(slot) {
    const pop = document.getElementById('colorWheelPopover');
    if (!pop) return;
    if (activeColorSlot === slot && !pop.classList.contains('hidden')) {
        closeColorWheelPopover();
        return;
    }
    activeColorSlot = slot;
    const currentHex = slot === 'ceiling'
        ? (state.ceilingColor || '#07284a')
        : slot === 'board'
            ? (state.stickyBoardColor || '#062547')
            : (state.reefColor || '#062b52');
    wheelHsv = hexToHsv(currentHex);
    if (wheelHsv.v < 0.08) wheelHsv.v = 0.25;

    const titleEl = document.getElementById('colorWheelTargetTitle');
    if (titleEl) {
        titleEl.textContent = `Customize ${COLOR_SLOT_META[slot]?.title || 'Theme Color'}`;
    }

    pop.classList.remove('hidden');
    drawColorWheelCanvas();
    syncColorWheelUi(true);
    render();
}

function closeColorWheelPopover() {
    activeColorSlot = null;
    document.getElementById('colorWheelPopover')?.classList.add('hidden');
    render();
}

function handleColorWheelPointer(clientX, clientY) {
    const wrap = document.getElementById('colorWheelWrap');
    if (!wrap || !activeColorSlot) return;
    const rect = wrap.getBoundingClientRect();
    const radius = rect.width / 2;
    const dx = clientX - (rect.left + radius);
    const dy = clientY - (rect.top + radius);
    const dist = Math.min(radius, Math.sqrt(dx * dx + dy * dy));
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (deg < 0) deg += 360;
    wheelHsv.h = deg;
    wheelHsv.s = radius > 0 ? dist / radius : 0;
    applyColorFromWheel(hsvToHex(wheelHsv.h, wheelHsv.s, wheelHsv.v), true);
}

function handleColorWheelBrightness(val) {
    if (!activeColorSlot) return;
    const pct = Math.max(5, Math.min(100, Number(val) || 50));
    wheelHsv.v = pct / 100;
    drawColorWheelCanvas();
    applyColorFromWheel(hsvToHex(wheelHsv.h, wheelHsv.s, wheelHsv.v), true);
}

function handleColorWheelHexInput(raw) {
    if (!activeColorSlot) return;
    const cleaned = String(raw || '').trim();
    if (!/^#?[0-9a-fA-F]{6}$/.test(cleaned)) return;
    const norm = normalizeHex6(cleaned);
    wheelHsv = hexToHsv(norm);
    drawColorWheelCanvas();
    applyColorFromWheel(norm, false);
}

function resetActiveColorSlot() {
    if (!activeColorSlot) return;
    const defHex = COLOR_SLOT_META[activeColorSlot]?.defaultHex || '#07284a';
    wheelHsv = hexToHsv(defHex);
    drawColorWheelCanvas();
    applyColorFromWheel(defHex, true);
}

function initColorWheelListeners() {
    const wrap = document.getElementById('colorWheelWrap');
    if (!wrap) return;
    wrap.addEventListener('pointerdown', (ev) => {
        wheelDragging = true;
        if (wrap.setPointerCapture) {
            try { wrap.setPointerCapture(ev.pointerId); } catch (_) {}
        }
        handleColorWheelPointer(ev.clientX, ev.clientY);
    });
    wrap.addEventListener('pointermove', (ev) => {
        if (!wheelDragging) return;
        handleColorWheelPointer(ev.clientX, ev.clientY);
    });
    const stopWheelDrag = () => {
        wheelDragging = false;
    };
    wrap.addEventListener('pointerup', stopWheelDrag);
    wrap.addEventListener('pointercancel', stopWheelDrag);
}

function normalizeWavePostColor(hex) {
    const clean = String(hex || '').trim().toLowerCase();
    return WAVE_POST_COLORS.includes(clean) ? clean : WAVE_POST_COLORS[0];
}

function normalizeReelPace(val) {
    const num = Number(val);
    return ALLOWED_REEL_PACES.includes(num) ? num : 1;
}

function getReelPaceMultiplier() {
    return normalizeReelPace(state.reelCyclePace);
}

function updateReelCyclePace(val) {
    state.reelCyclePace = normalizeReelPace(val);
    saveState();
    syncCrewReelDisplay();
}

/* ================= PERSISTENT INDEXEDDB VIDEO VAULT ================= */
function openMediaDb() {
    return new Promise((resolve, reject) => {
        if (!window.indexedDB) {
            reject(new Error('IndexedDB unavailable'));
            return;
        }
        const req = window.indexedDB.open(MEDIA_DB_NAME, 1);
        req.onupgradeneeded = (ev) => {
            const db = ev.target.result;
            if (!db.objectStoreNames.contains(MEDIA_STORE_NAME)) {
                db.createObjectStore(MEDIA_STORE_NAME, { keyPath: 'id' });
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error || new Error('Failed to open media DB'));
    });
}

async function loadSavedCrewVideos() {
    try {
        const db = await openMediaDb();
        const records = await new Promise((resolve, reject) => {
            const tx = db.transaction(MEDIA_STORE_NAME, 'readonly');
            const store = tx.objectStore(MEDIA_STORE_NAME);
            const req = store.getAll();
            req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
            req.onerror = () => reject(req.error);
        });
        savedCrewVideos.forEach((v) => {
            if (v.url) {
                try { URL.revokeObjectURL(v.url); } catch (_) {}
            }
        });
        records.sort((a, b) => (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0));
        savedCrewVideos = records
            .filter((rec) => rec && rec.blob)
            .map((rec) => ({
                id: rec.id,
                title: rec.title || 'vorTechS CREW • Saved Clip',
                createdAt: rec.createdAt || Date.now(),
                url: URL.createObjectURL(rec.blob)
            }));
        activeLoadedVideoId = '';
        if (savedCrewVideos.length > 0) {
            crewMediaIdx = CREW_REELS.length + savedCrewVideos.length - 1;
        } else {
            crewMediaIdx = 0;
        }
        syncCrewReelDisplay();
    } catch (_) {
        syncCrewReelDisplay();
    }
}

async function saveCrewVideoRecord(file) {
    const id = `vid-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const cleanName = String(file.name || 'Crew Clip').replace(/\.[^/.]+$/, '').slice(0, 26);
    const record = {
        id,
        title: `vorTechS CREW • ${cleanName}`,
        createdAt: Date.now(),
        blob: file
    };
    try {
        const db = await openMediaDb();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite');
            const store = tx.objectStore(MEDIA_STORE_NAME);
            const req = store.put(record);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    } catch (_) {}
    savedCrewVideos.push({
        id: record.id,
        title: record.title,
        createdAt: record.createdAt,
        url: URL.createObjectURL(file)
    });
    crewMediaIdx = CREW_REELS.length + savedCrewVideos.length - 1;
    syncCrewReelDisplay(true);
}

async function deleteCurrentCrewVideo() {
    const totalBuiltIn = CREW_REELS.length;
    const customIdx = crewMediaIdx - totalBuiltIn;
    if (customIdx < 0 || customIdx >= savedCrewVideos.length) return;
    const target = savedCrewVideos[customIdx];
    try {
        const db = await openMediaDb();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite');
            const store = tx.objectStore(MEDIA_STORE_NAME);
            const req = store.delete(target.id);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    } catch (_) {}
    if (target.url) {
        try { URL.revokeObjectURL(target.url); } catch (_) {}
    }
    savedCrewVideos.splice(customIdx, 1);
    activeLoadedVideoId = '';
    const totalItems = CREW_REELS.length + savedCrewVideos.length;
    crewMediaIdx = Math.max(0, Math.min(crewMediaIdx, totalItems - 1));
    syncCrewReelDisplay();
}

function getAllCrewMediaItems() {
    const builtIn = CREW_REELS.map((r) => ({ kind: 'reel', reel: r }));
    const custom = savedCrewVideos.map((v) => ({ kind: 'video', video: v }));
    return [...builtIn, ...custom];
}

function handleCustomVideoEnded() {
    if (!crewReelPlaying) return;
    const items = getAllCrewMediaItems();
    if (items.length <= 1) {
        const vid = document.getElementById('crewCustomVideo');
        if (vid) {
            vid.currentTime = 0;
            vid.play().catch(() => {});
        }
        return;
    }
    switchCrewReel(1);
}

function syncCrewReelDisplay(autoPlayVideo = false) {
    const items = getAllCrewMediaItems();
    if (!items.length) return;
    crewMediaIdx = ((crewMediaIdx % items.length) + items.length) % items.length;
    crewReelCycleAccum = 0;
    const current = items[crewMediaIdx];
    const pace = getReelPaceMultiplier();

    const badge = document.getElementById('crewReelBadge');
    const title = document.getElementById('crewReelTitle');
    const time = document.getElementById('crewReelTime');
    const vid = document.getElementById('crewCustomVideo');
    const canvas = document.getElementById('crewReelCanvas');
    const playBtn = document.getElementById('crewReelPlayBtn');
    const delBtn = document.getElementById('deleteCrewVideoBtn');
    const paceSelect = document.getElementById('crewReelPaceSelect');

    if (paceSelect) paceSelect.value = String(pace);
    if (badge) {
        badge.textContent = `Clip ${crewMediaIdx + 1} / ${items.length}`;
    }

    if (current.kind === 'video') {
        const v = current.video;
        if (canvas) canvas.classList.add('hidden');
        if (delBtn) delBtn.classList.remove('hidden');
        if (vid) {
            vid.loop = false;
            vid.classList.remove('hidden');
            if (activeLoadedVideoId !== v.id) {
                vid.src = v.url;
                activeLoadedVideoId = v.id;
            }
            if (autoPlayVideo || crewReelPlaying) {
                vid.play().catch(() => {});
            }
            if (playBtn) playBtn.textContent = vid.paused && !crewReelPlaying ? 'Play' : 'Pause';
        }
        if (title) title.textContent = v.title;
        if (time) time.textContent = crewReelPlaying ? 'AUTO-NEXT' : 'PAUSED';
        return;
    }

    const reel = current.reel;
    activeLoadedVideoId = '';
    if (delBtn) delBtn.classList.add('hidden');
    if (vid) {
        vid.pause();
        vid.removeAttribute('src');
        vid.classList.add('hidden');
    }
    if (canvas) canvas.classList.remove('hidden');
    if (playBtn) playBtn.textContent = crewReelPlaying ? 'Pause' : 'Play';
    if (title) title.textContent = reel.title;
    if (time) time.textContent = crewReelPlaying ? `AUTO-CYCLE • ${pace}x` : `PAUSED • ${pace}x`;
}

function normalizeDailyCycleLimit(val) {
    const num = Number(val);
    return ALLOWED_CYCLE_LIMITS.includes(num) ? num : 14;
}

function enforceDailyLogoCycleLimit() {
    if (!Array.isArray(state.customCrewSlides)) {
        state.customCrewSlides = [];
        return;
    }
    const limit = normalizeDailyCycleLimit(state.dailyLogoCycleLimit);
    state.dailyLogoCycleLimit = limit;
    while (state.customCrewSlides.length > limit) {
        const evictIdx = state.customCrewSlides.findIndex((s) => !s?.isWeeklyWinner);
        if (evictIdx >= 0) {
            state.customCrewSlides.splice(evictIdx, 1);
        } else {
            state.customCrewSlides.shift();
        }
    }
}

function updateDailyLogoCycleLimit(val) {
    state.dailyLogoCycleLimit = normalizeDailyCycleLimit(val);
    enforceDailyLogoCycleLimit();
    const all = getAllCrewSlides();
    if (crewSlideIdx >= all.length) crewSlideIdx = Math.max(0, all.length - 1);
    saveState();
    renderCrewSlideshow();
}

function getAllCrewSlides() {
    return Array.isArray(state.customCrewSlides) ? state.customCrewSlides : [];
}

function getCurrentWeeklyWinnerSlideInfo() {
    const all = getAllCrewSlides();
    for (let i = all.length - 1; i >= 0; i -= 1) {
        if (all[i] && all[i].isWeeklyWinner) {
            return { index: i, slide: all[i] };
        }
    }
    return null;
}

function isSundaySpotlightActive() {
    const isSunday = new Date().getDay() === 0 || sundayPreviewOverride;
    if (!isSunday) return false;
    return Boolean(getCurrentWeeklyWinnerSlideInfo());
}

function toggleSundayPreview() {
    const winnerInfo = getCurrentWeeklyWinnerSlideInfo();
    const statusEl = document.getElementById('weeklyDrawStatus');
    if (!winnerInfo) {
        sundayPreviewOverride = false;
        if (statusEl) {
            statusEl.textContent = 'Upload a winning logo first via "Submit Winning Logo" to lock it for all of Sunday.';
        }
        renderCrewSlideshow();
        return;
    }
    sundayPreviewOverride = !sundayPreviewOverride;
    if (sundayPreviewOverride) {
        crewSlideIdx = winnerInfo.index;
    }
    renderCrewSlideshow();
}

function appendCustomCrewSlide(slideObj, statusMessage = '') {
    if (!Array.isArray(state.customCrewSlides)) state.customCrewSlides = [];
    if (slideObj.isWeeklyWinner) {
        state.customCrewSlides.forEach((s) => {
            if (s) s.isWeeklyWinner = false;
        });
    }
    state.customCrewSlides.push({
        ...slideObj,
        addedDate: slideObj.addedDate || todayIso()
    });
    enforceDailyLogoCycleLimit();
    crewSlideIdx = getAllCrewSlides().length - 1;
    saveState();
    renderCrewSlideshow();
    const statusEl = document.getElementById('weeklyDrawStatus');
    if (statusEl && statusMessage) {
        statusEl.textContent = statusMessage;
    }
}

function clearCustomCrewLogos() {
    state.customCrewSlides = [];
    sundayPreviewOverride = false;
    crewSlideIdx = 0;
    saveState();
    renderCrewSlideshow();
}

function togglePinnedOnlyFilter() {
    state.pinnedOnlyFilter = !Boolean(state.pinnedOnlyFilter);
    saveState();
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
        } catch (_) {}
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
        } catch (_) {}
    }

    if (statusEl) {
        statusEl.textContent = copied
            ? 'Copied collage summary to clipboard.'
            : `Summary ready: ${summary.replace(/\n+/g, ' • ')}`;
    }
}

function exportBackupJson() {
    const payload = {
        app: 'vorTechS WAVE • v6',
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
    const gap = Math.max(0, Number(gapSel?.value) || 14);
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
    const fontSel = document.getElementById(`editNoteFont-${escapeHtml(id)}`);
    const colorSel = document.getElementById(`editNoteColor-${escapeHtml(id)}`);
    const nextText = String(ta?.value || '').trim();
    if (nextText) target.text = nextText;
    if (fontSel) target.font = normalizeNoteFont(fontSel.value);
    if (colorSel && colorSel.value) target.color = colorSel.value;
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
    const cleanSrc = String(src || '').trim();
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

function openProfilePhotoPicker() {
    switchView('harbor');
    switchHarborTab('settings');
    const input = document.getElementById('profilePhotoInput');
    if (input) {
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
            try { input.click(); } catch (_) {}
        }, 150);
    }
}

function uploadProfilePhoto(input) {
    const file = input?.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        state.profilePhotoUrl = String(reader.result || '');
        saveState();
        if (input) input.value = '';
    };
    reader.readAsDataURL(file);
}

function uploadIdCardPhoto(input) {
    const file = input?.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        state.idCardPhotoUrl = String(reader.result || '');
        saveState();
        if (input) input.value = '';
    };
    reader.readAsDataURL(file);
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
        return `<span style="display:inline-block; font-family:${f}; transform:rotate(${rot}deg);">${escapeHtml(ch)}</span>`;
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
    } catch (_) {}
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
    } catch (_) {}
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
    } catch (_) {}
    if (!state.startDate) state.startDate = todayIso();
    if (!state.streakDays || Number(state.streakDays) < 1) state.streakDays = 1;
    if (typeof state.codaQuoteIndex !== 'number') {
        state.codaQuoteIndex = Number(state.proverbIndex) || 0;
    }
    state.ceilingColor = normalizeHex6(state.ceilingColor, '#07284a');
    state.stickyBoardColor = normalizeHex6(state.stickyBoardColor, '#062547');
    state.reefColor = normalizeHex6(state.reefColor, '#062b52');
    state.ollamaModel = String(state.ollamaModel || OLLAMA_MODEL).trim() || OLLAMA_MODEL;
    state.pinnedOnlyFilter = Boolean(state.pinnedOnlyFilter);
    if (!Array.isArray(state.customCollages)) state.customCollages = [];
    if (!Array.isArray(state.customCrewSlides)) state.customCrewSlides = [];
    state.dailyLogoCycleLimit = normalizeDailyCycleLimit(state.dailyLogoCycleLimit);
    state.reelCyclePace = normalizeReelPace(state.reelCyclePace);
    enforceDailyLogoCycleLimit();
    if (typeof state.lastChimedHourKey !== 'string') state.lastChimedHourKey = '';
    if (!state.crewScores || typeof state.crewScores !== 'object') {
        state.crewScores = { c0da: { score: 24, scoreReachedAt: BASE_TS + 120000 } };
    }
    if (!Array.isArray(state.notes)) state.notes = [];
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
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    render();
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
    ['today', 'steady', 'board', 'harbor'].forEach((name) => {
        const el = document.getElementById(`view-${name}`);
        if (el) el.classList.toggle('hidden', name !== tab);
    });
    document.querySelectorAll('[data-tab]').forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-tab') === tab);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

function submitWinnerCrewLogo(input) {
    const file = input?.files && input.files[0];
    if (!file) return;
    const winnerName = state.weeklyWinnerName || getSortedCrewStandings()[0]?.name || (state.userName || 'C0DA');
    const reader = new FileReader();
    reader.onload = () => {
        appendCustomCrewSlide(
            {
                title: `vorTechS CREW • Sunday Spotlight (${winnerName})`,
                sub: `Weekly Top-3 Winner • ${file.name.replace(/\.[^/.]+$/, '').slice(0, 22)}`,
                img: String(reader.result || ''),
                isWeeklyWinner: true,
                winnerName,
                addedDate: todayIso()
            },
            `Saved ${winnerName}'s winning vorTechS logo — it stays locked on screen for all of Sunday!`
        );
        if (input) input.value = '';
    };
    reader.readAsDataURL(file);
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

function uploadCrewLogo(input) {
    const file = input?.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        sundayPreviewOverride = false;
        appendCustomCrewSlide({
            title: `vorTechS CREW • ${file.name.replace(/\.[^/.]+$/, '').slice(0, 22)}`,
            sub: `Uploaded Logo • ${todayIso()}`,
            img: String(reader.result || ''),
            addedDate: todayIso()
        });
        if (input) input.value = '';
    };
    reader.readAsDataURL(file);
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
            vid.play().catch(() => {});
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
        <button type="button" class="bubble-target" style="left:${b.x}%; top:${b.y}%;" ${bubbleRunning ? '' : 'disabled'} onclick="popBubble('${b.id}')">POP</button>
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
    if (resultEl) resultEl.textContent = 'Sprint live — click the pad as fast as possible!';

    click5Timer = setInterval(() => {
        const remMs = Math.max(0, click5EndAt - Date.now());
        if (timeBadge) timeBadge.textContent = `Time: ${(remMs / 1000).toFixed(1)}s`;
        if (remMs <= 0) {
            stopClick5Loop();
            if (timeBadge) timeBadge.textContent = 'Time: 0.0s';
            if (padBtn) padBtn.textContent = 'CLICK FAST (5.0s)';
            const cps = (click5Count / 5).toFixed(1);
            if (resultEl) {
                resultEl.textContent = `Time up! You landed ${click5Count} click${click5Count === 1 ? '' : 's'} in 5 seconds (${cps} clicks/sec • 0 Shells).`;
            }
            playSimonTone('chime', 0.22);
        }
    }, 100);
}

function registerClick5Hit() {
    if (!click5Running || Date.now() >= click5EndAt) return;
    click5Count += 1;
    const countBadge = document.getElementById('click5CountBadge');
    if (countBadge) countBadge.textContent = `Clicks: ${click5Count}`;
    playSimonTone('sky', 0.06);
}

function render21Question() {
    const idx = ((q21Index % QUESTIONS_21.length) + QUESTIONS_21.length) % QUESTIONS_21.length;
    const counter = document.getElementById('q21CounterBadge');
    const box = document.getElementById('q21PromptBox');
    if (counter) counter.textContent = `Q ${idx + 1} / ${QUESTIONS_21.length}`;
    if (box) box.textContent = QUESTIONS_21[idx];
}

function next21Question() {
    q21Index = (q21Index + 1) % QUESTIONS_21.length;
    render21Question();
}

function reset21Questions() {
    q21Index = 0;
    render21Question();
}

function initMemoryGame() {
    const symbols = ['🌊', '⚓', '🐚', '🐠', '🦀', '🐙'];
    const deck = [...symbols, ...symbols]
        .map((icon, i) => ({ idx: i, icon, open: false, matched: false }))
        .sort(() => Math.random() - 0.5);
    memCards = deck;
    memOpen = [];
    memMatched = 0;
    renderMemoryGame();
}

function renderMemoryGame() {
    const grid = document.getElementById('memoryGrid');
    const badge = document.getElementById('memStatusBadge');
    const totalPairs = Math.max(1, Math.floor(memCards.length / 2) || 6);
    if (badge) badge.textContent = `Pairs: ${memMatched} / ${totalPairs}`;
    if (!grid) return;
    grid.innerHTML = memCards.map((c, i) => `
        <button type="button" class="mem-card ${c.open || c.matched ? 'is-open' : ''}" onclick="flipMemCard(${i})">
            ${c.open || c.matched ? c.icon : '•'}
        </button>
    `).join('');
}

function flipMemCard(i) {
    const card = memCards[i];
    if (!card || card.open || card.matched || memOpen.length >= 2) return;
    card.open = true;
    memOpen.push(i);
    playSimonTone(i % 2 === 0 ? 'seafoam' : 'sun', 0.14);
    renderMemoryGame();

    if (memOpen.length === 2) {
        const [aIdx, bIdx] = memOpen;
        const a = memCards[aIdx];
        const b = memCards[bIdx];
        if (a.icon === b.icon) {
            a.matched = true;
            b.matched = true;
            memMatched += 1;
            memOpen = [];
            playSimonTone('coral', 0.22);
            renderMemoryGame();
        } else {
            setTimeout(() => {
                a.open = false;
                b.open = false;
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
    const reply = ORACLE_REPLIES[Math.floor(Math.random() * ORACLE_REPLIES.length)];
    if (box) {
        box.textContent = q ? `Q: "${q}" → ${reply}` : reply;
    }
}

function initGuess10Game() {
    guessTarget = Math.floor(Math.random() * 10) + 1;
    guessTries = 0;
    guessSolved = false;
    guessedNums = [];
    const box = document.getElementById('guessFeedbackBox');
    if (box) box.textContent = 'Pick a number from 1 to 10 below.';
    renderGuess10Game();
}

function renderGuess10Game() {
    const badge = document.getElementById('guessTriesBadge');
    const grid = document.getElementById('guessPadGrid');
    if (badge) badge.textContent = `Tries: ${guessTries}`;
    if (!grid) return;
    const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    grid.innerHTML = nums.map((n) => {
        const tried = guessedNums.includes(n);
        const isHit = guessSolved && n === guessTarget;
        return `
            <button type="button" class="num-pad-btn ${isHit ? 'is-hit' : ''}" ${tried || guessSolved ? 'disabled' : ''} onclick="makeGuess10(${n})">
                ${n}
            </button>
        `;
    }).join('');
}

function makeGuess10(n) {
    if (guessSolved || guessedNums.includes(n)) return;
    guessedNums.push(n);
    guessTries += 1;
    const box = document.getElementById('guessFeedbackBox');
    if (n === guessTarget) {
        guessSolved = true;
        playSimonTone('chime', 0.25);
        if (box) box.textContent = `Spot on! The tide number was ${guessTarget} (found in ${guessTries} ${guessTries === 1 ? 'try' : 'tries'}).`;
    } else if (n < guessTarget) {
        playSimonTone('sky', 0.12);
        if (box) box.textContent = `${n} is too low — aim higher.`;
    } else {
        playSimonTone('sun', 0.12);
        if (box) box.textContent = `${n} is too high — aim lower.`;
    }
    renderGuess10Game();
}

/* ================= CORE STATE, CHECK-IN, FINN & BOARD ================= */
function savePinCode() {
    const pinEl = document.getElementById('newPinInput');
    const pin = String(pinEl?.value || '').trim();
    state.pinCode = pin;
    if (pinEl) pinEl.value = '';
    saveState();
}

function lockNow() {
    if (!state.pinCode) {
        savePinCode();
        if (!state.pinCode) return;
    }
    const errEl = document.getElementById('unlockErrorMsg');
    const inEl = document.getElementById('unlockPinInput');
    const modal = document.getElementById('lockScreenModal');
    if (errEl) errEl.textContent = '';
    if (inEl) inEl.value = '';
    if (modal) modal.classList.remove('hidden');
}

function unlockScreen() {
    const entered = String(document.getElementById('unlockPinInput')?.value || '').trim();
    const errEl = document.getElementById('unlockErrorMsg');
    const modal = document.getElementById('lockScreenModal');
    if (entered && entered === state.pinCode) {
        if (modal) modal.classList.add('hidden');
        if (errEl) errEl.textContent = '';
    } else if (errEl) {
        errEl.textContent = 'Incorrect passcode.';
    }
}

function updateStartDate(val) {
    if (!val) return;
    state.startDate = val;
    saveState();
    tickClocks();
}

function triggerBounceBack(resetToToday) {
    syncMonthlyLives();
    if (state.monthlyLifeTracker.subscriptionRequired) {
        saveState();
        return;
    }
    state.monthlyLifeTracker.relapsesThisMonth += 1;
    if (resetToToday) {
        state.startDate = todayIso();
        state.streakDays = 1;
        state.lastCheckInDate = null;
    }
    state.sobrietyAnchor.lastConfirmedDate = null;
    saveState();
    tickClocks();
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

function confirmAnchorToday() {
    const today = todayIso();
    const input = document.getElementById('anchorEditInput');
    const val = String(input?.value || '').trim();
    if (val) {
        state.sobrietyAnchor.statement = val;
        input.value = '';
    }

    if (state.lastCheckInDate !== today) {
        if (state.lastCheckInDate === yesterdayIso()) {
            state.streakDays = (Number(state.streakDays) || 1) + 1;
        } else {
            state.streakDays = 1;
        }
        const reward = getStreakShellReward(state.streakDays);
        state.shells = (Number(state.shells) || 0) + reward;
        state.lastCheckInDate = today;
        state.sobrietyAnchor.lastConfirmedDate = today;
        playSimonTone('chime', 0.22);
        saveState();
        const hint = document.getElementById('anchorRewardHint');
        if (hint) hint.textContent = `Checked in for ${today}: earned +${reward} Shell${reward === 1 ? '' : 's'} on your ${state.streakDays}d streak.`;
        return;
    }

    state.sobrietyAnchor.lastConfirmedDate = today;
    saveState();
}

function addAnchorTag() {
    const input = document.getElementById('newTagInput');
    const val = String(input?.value || '').trim();
    if (!val) return;
    if (!state.sobrietyAnchor.pillars.includes(val)) {
        state.sobrietyAnchor.pillars.push(val);
    }
    input.value = '';
    saveState();
}

function removeAnchorTag(idx) {
    state.sobrietyAnchor.pillars.splice(idx, 1);
    saveState();
}

function saveDailyFocus() {
    const input = document.getElementById('focusInput');
    const val = String(input?.value || '').trim();
    if (!val) return;
    state.dailyPledge.lastPledgeDate = todayIso();
    state.dailyPledge.lastPledgeNote = val;
    input.value = '';
    saveState();
}

function saveEveningDebrief() {
    const input = document.getElementById('debriefInput');
    const val = String(input?.value || '').trim();
    if (!val) return;
    state.dailyPledge.lastDebriefDate = todayIso();
    state.dailyPledge.lastDebriefNote = val;
    input.value = '';
    saveState();
}

function saveSavingsRates() {
    state.deckSavings.dailyMoney = Math.max(0, Number(document.getElementById('dailyMoneyInput')?.value) || 0);
    state.deckSavings.dailyHours = Math.max(0, Number(document.getElementById('dailyHoursInput')?.value) || 0);
    saveState();
}

function nextCodaQuote() {
    state.codaQuoteIndex = ((Number(state.codaQuoteIndex) || 0) + 1) % CODA_QUOTES.length;
    saveState();
}

function nextProverb() {
    nextCodaQuote();
}

function startCoolOff() {
    const mins = Math.max(1, Math.min(120, Number(document.getElementById('coolOffMinsSelect')?.value) || 10));
    coolOffEnd = Date.now() + mins * 60000;
    tickClocks();
}

function renderRiskPivot() {
    const key = document.getElementById('riskSelect')?.value || 'after-work';
    const entry = RISK_PIVOTS[key] || RISK_PIVOTS['after-work'];
    const el = document.getElementById('riskPivotText');
    if (el) el.textContent = `Risk: ${entry.risk} Pivot: ${entry.pivot}`;
}

function logRiskPivot() {
    const key = document.getElementById('riskSelect')?.value || 'after-work';
    const entry = RISK_PIVOTS[key] || RISK_PIVOTS['after-work'];
    state.chopLogs.unshift({
        id: Date.now(),
        at: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        intensity: 6,
        trigger: entry.risk,
        coping: entry.pivot
    });
    saveState();
}

function quickLogUrge() {
    const trig = String(document.getElementById('urgeTriggerInput')?.value || '').trim() || 'Craving / stress';
    const lvl = Math.max(1, Math.min(10, Number(document.getElementById('urgeLevelInput')?.value) || 6));
    const act = String(document.getElementById('urgeActionInput')?.value || '').trim() || 'Paused and breathed';
    state.chopLogs.unshift({
        id: Date.now(),
        at: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        intensity: lvl,
        trigger: trig,
        coping: act
    });
    document.getElementById('urgeTriggerInput').value = '';
    document.getElementById('urgeActionInput').value = '';
    saveState();
}

function getActiveOllamaModel() {
    const fromInput = String(document.getElementById('finnModelInput')?.value || '').trim();
    return fromInput || String(state.ollamaModel || OLLAMA_MODEL).trim() || OLLAMA_MODEL;
}

function updateOllamaModel(val) {
    state.ollamaModel = String(val || '').trim() || OLLAMA_MODEL;
    saveState();
    renderFinnStatusBadge();
}

function renderFinnStatusBadge() {
    const badge = document.getElementById('finnStatusBadge');
    if (!badge) return;
    const modelName = getActiveOllamaModel();
    if (finnOllamaStatus === 'Live') {
        badge.textContent = `Ollama Live • ${modelName}`;
        badge.classList.add('is-done');
    } else if (finnOllamaStatus === 'Fallback') {
        badge.textContent = `Fallback Mode • ${modelName}`;
        badge.classList.remove('is-done');
    } else {
        badge.textContent = `Ollama: ${finnOllamaStatus}`;
        badge.classList.remove('is-done');
    }
}

async function checkOllamaHealth() {
    finnOllamaStatus = 'Checking...';
    renderFinnStatusBadge();
    try {
        const tagsUrl = OLLAMA_URL.replace(/\/api\/chat$/, '/api/tags');
        const res = await fetch(tagsUrl, { method: 'GET' });
        if (!res.ok) throw new Error('HTTP error');
        finnOllamaStatus = 'Live';
    } catch (_) {
        finnOllamaStatus = 'Fallback';
    }
    renderFinnStatusBadge();
}

function renderFinnThread() {
    const box = document.getElementById('finnThreadBox');
    if (!box) return;
    if (!finnMessages.length && !finnBusy) {
        box.classList.add('hidden');
        box.innerHTML = '';
        return;
    }
    box.classList.remove('hidden');
    const html = finnMessages.map((m) => `
        <div class="finn-msg ${m.role === 'assistant' ? 'is-finn' : 'is-user'}">
            <div class="finn-msg-label">${m.role === 'assistant' ? 'Lifeguard Finn' : escapeHtml(state.userName || 'You')}</div>
            <div>${escapeHtml(m.content)}</div>
        </div>
    `);
    if (finnBusy) {
        html.push('<div class="finn-msg is-finn"><div class="finn-msg-label">Lifeguard Finn</div><div>Thinking...</div></div>');
    }
    box.innerHTML = html.join('');
    box.scrollTop = box.scrollHeight;
}

function resetFinn() {
    finnMessages = [];
    finnBusy = false;
    renderFinnThread();
}

async function askFinn() {
    if (finnBusy) return;
    const input = document.getElementById('finnInput');
    const btn = document.getElementById('finnSendBtn');
    const text = String(input?.value || '').trim();
    if (!text) return;

    const activeModel = getActiveOllamaModel();
    state.ollamaModel = activeModel;
    finnMessages.push({ role: 'user', content: text });
    input.value = '';
    finnBusy = true;
    if (btn) btn.disabled = true;
    renderFinnThread();

    try {
        const res = await fetch(OLLAMA_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: activeModel,
                stream: false,
                messages: [{ role: 'system', content: FINN_PROMPT }, ...finnMessages]
            })
        });
        if (!res.ok) throw new Error('Offline');
        const data = await res.json();
        const reply = String(data?.message?.content || '').trim();
        finnOllamaStatus = 'Live';
        finnMessages.push({ role: 'assistant', content: reply || fallbackFinnReply(text) });
    } catch (_) {
        finnOllamaStatus = 'Fallback';
        finnMessages.push({ role: 'assistant', content: fallbackFinnReply(text) });
    } finally {
        finnBusy = false;
        if (btn) btn.disabled = false;
        renderFinnStatusBadge();
        renderFinnThread();
    }
}

function fallbackFinnReply(q) {
    return [
        `Straight talk on "${q}": speaking up instead of giving in takes real effort, so hold onto that—but don't buy the excuse that "just once" won't cost you.`,
        'Real downside check: using spikes rebound cravings, wrecks sleep and mood, clouds judgment, and raises medical risk.',
        'Next 5 minutes: (1) put physical distance between you and any trigger, (2) run one 4-7-8 breath cycle above, and (3) change your spot.'
    ].join('\n\n');
}

function appendNoteRecord(text, recipient, color, imageUrl, font, pinned = false) {
    state.notes.unshift({
        id: Date.now(),
        recipient: recipient || '@Myself',
        author: state.userName || 'C0DA',
        color: color || '#7dd3fc',
        font: normalizeNoteFont(font),
        pinned: Boolean(pinned),
        text,
        imageUrl: imageUrl || '',
        createdAt: new Date().toLocaleDateString()
    });
    saveState();
}

function addCleanNote() {
    const input = document.getElementById('quickNoteInput');
    const rec = document.getElementById('quickNoteRecipient')?.value || '@Myself';
    const font = normalizeNoteFont(document.getElementById('quickNoteFont')?.value || 'default');
    const color = document.getElementById('quickNoteColor')?.value || '#7dd3fc';
    const fileInput = document.getElementById('quickNotePhoto');
    const pinCheckbox = document.getElementById('quickNotePinOnCreate');
    const pinOnCreate = Boolean(pinCheckbox?.checked);
    const text = String(input?.value || '').trim();
    const file = fileInput?.files && fileInput.files[0];

    if (!text && !file) return;

    const resetCreateForm = () => {
        if (input) input.value = '';
        if (fileInput) fileInput.value = '';
        if (pinCheckbox) pinCheckbox.checked = false;
    };

    if (file) {
        const reader = new FileReader();
        reader.onload = () => {
            appendNoteRecord(text || 'Pinned photo', rec, color, String(reader.result || ''), font, pinOnCreate);
            resetCreateForm();
        };
        reader.readAsDataURL(file);
        return;
    }

    appendNoteRecord(text, rec, color, '', font, pinOnCreate);
    resetCreateForm();
}

function deleteCleanNote(id) {
    if (String(editingNoteId) === String(id)) editingNoteId = null;
    state.notes = state.notes.filter((n) => String(n.id) !== String(id));
    saveState();
}

function publishWavePost() {
    const input = document.getElementById('feedPostInput');
    const tag = document.getElementById('feedTagSelect')?.value || '#CheckIn';
    const color = normalizeWavePostColor(document.getElementById('feedColorSelect')?.value || '#c4b5fd');
    const text = String(input?.value || '').trim();
    if (!text) return;
    const days = computeDays(state.startDate);
    feedPosts.unshift({
        id: `post-${Date.now()}`,
        author: state.userName || 'C0DA',
        day: `Day ${days}`,
        tag,
        color,
        text,
        cheers: 0
    });
    input.value = '';
    saveFeed();
    renderSwimmerSearch();
}

function cheerWavePost(id) {
    const target = feedPosts.find((p) => String(p.id) === String(id));
    if (!target) return;
    target.cheers = (Number(target.cheers) || 0) + 1;
    saveFeed();
    renderSwimmerSearch();
}

function renderFeed(filterQuery = '') {
    const list = document.getElementById('waveFeedList');
    const q = String(filterQuery || '').trim().toLowerCase();
    const matches = (feedPosts || []).filter((p) => {
        if (!q) return true;
        return (
            String(p.author || '').toLowerCase().includes(q) ||
            String(p.tag || '').toLowerCase().includes(q) ||
            String(p.day || '').toLowerCase().includes(q) ||
            String(p.text || '').toLowerCase().includes(q)
        );
    });

    if (list) {
        list.innerHTML = matches.length
            ? matches.map((p, idx) => {
                const cardBg = normalizeWavePostColor(p.color || WAVE_POST_COLORS[idx % WAVE_POST_COLORS.length]);
                return `
                <article class="feed-card" style="background:${escapeHtml(cardBg)};">
                    <div class="feed-head">
                        <span><strong>${escapeHtml(p.author || 'CREW Member')}</strong> • ${escapeHtml(p.day || 'Day 1')}</span>
                        <span class="badge">${escapeHtml(p.tag || '#CheckIn')}</span>
                    </div>
                    <div class="feed-body">${escapeHtml(p.text || '')}</div>
                    <button type="button" class="feed-cheer-btn" onclick="cheerWavePost('${escapeHtml(p.id)}')">
                        🌊 Back CREW (${Number(p.cheers) || 0})
                    </button>
                </article>
            `;
            }).join('')
            : `<p class="card-sub">No Wave posts match "${escapeHtml(q)}".</p>`;
    }

    return matches;
}

function updateProfileName(val) {
    state.userName = String(val || '').trim() || 'C0DA';
    saveState();
}

function updateThemeColor(slot, hex) {
    if (!hex) return;
    const norm = normalizeHex6(hex);
    if (slot === 'ceiling') state.ceilingColor = norm;
    if (slot === 'board') state.stickyBoardColor = norm;
    if (slot === 'reef') state.reefColor = norm;
    saveState();
}

async function ensureAudioContext() {
    if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
        await audioCtx.resume();
    }
    return audioCtx;
}

async function playSimonTone(colorKey, durationSec = 0.22) {
    if (!audioOn) return;
    const freq = SIMON_TONES[colorKey] || SIMON_TONES.sky;
    try {
        const ctx = await ensureAudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + durationSec);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + durationSec + 0.02);
    } catch (_) {}
}

async function playHourlyChime() {
    if (!audioOn) return;
    try {
        const ctx = await ensureAudioContext();
        const notes = [523.25, 659.25, 783.99];
        notes.forEach((freq, idx) => {
            const startAt = ctx.currentTime + idx * 0.16;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.001, startAt);
            gain.gain.exponentialRampToValueAtTime(0.16, startAt + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0008, startAt + 0.32);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(startAt);
            osc.stop(startAt + 0.34);
        });
    } catch (_) {}
}

function checkHourlyChime(now) {
    if (!audioOn) return;
    if (now.getMinutes() !== 0 || now.getSeconds() > 2) return;
    const hourKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}T${String(now.getHours()).padStart(2, '0')}`;
    if (state.lastChimedHourKey === hourKey) return;
    state.lastChimedHourKey = hourKey;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    playHourlyChime();
}

async function toggleOceanAudio() {
    const btn = document.getElementById('audioBtn');
    audioOn = !audioOn;
    if (btn) {
        btn.textContent = audioOn ? 'Audio: On' : 'Audio';
        btn.classList.toggle('is-on', audioOn);
    }
    if (!audioOn) {
        if (oceanNodes) {
            try {
                oceanNodes.src.stop();
                oceanNodes.lfo.stop();
            } catch (_) {}
            oceanNodes = null;
        }
        return;
    }
    try {
        const ctx = await ensureAudioContext();
        const bufferSize = ctx.sampleRate * 4;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let last = 0;
        for (let i = 0; i < bufferSize; i += 1) {
            const w = Math.random() * 2 - 1;
            data[i] = (last + 0.04 * w) / 1.04;
            last = data[i];
            data[i] *= 3.2;
        }
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 620;
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.15;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 280;
        const master = ctx.createGain();
        master.gain.value = 0.35;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        src.connect(filter);
        filter.connect(master);
        master.connect(ctx.destination);
        src.start();
        lfo.start();
        oceanNodes = { src, lfo };
        playSimonTone('seafoam', 0.16);
    } catch (_) {}
}

function stepBreath(now) {
    if (!breathRunning) return;
    const pos = ((now - breathStart) / 1000) % 19;
    const circle = document.getElementById('breathCircle');
    const label = document.getElementById('breathStepTitle');
    let scale = 1;
    let text = '';
    if (pos < 4) {
        scale = 1 + 0.42 * (pos / 4);
        text = `Inhale • ${Math.floor(pos) + 1} of 4s`;
    } else if (pos < 11) {
        scale = 1.42;
        text = `Hold • ${Math.floor(pos - 4) + 1} of 7s`;
    } else {
        scale = 1.42 - 0.42 * ((pos - 11) / 8);
        text = `Exhale • ${Math.floor(pos - 11) + 1} of 8s`;
    }
    if (circle) circle.style.transform = `scale(${scale.toFixed(3)})`;
    if (label) label.textContent = text;
    breathRaf = requestAnimationFrame(stepBreath);
}

function toggleBreathPacer() {
    const btn = document.getElementById('breathStartBtn');
    breathRunning = !breathRunning;
    if (breathRunning) {
        breathStart = performance.now();
        if (btn) btn.textContent = 'Stop Pacer';
        breathRaf = requestAnimationFrame(stepBreath);
    } else {
        if (breathRaf) cancelAnimationFrame(breathRaf);
        if (btn) btn.textContent = 'Start Pacer';
        const circle = document.getElementById('breathCircle');
        const label = document.getElementById('breathStepTitle');
        if (circle) circle.style.transform = 'scale(1)';
        if (label) label.textContent = 'Ready • 4s Inhale / 7s Hold / 8s Exhale';
    }
}

function computeDays(startStr) {
    const parts = String(startStr || '').split('-').map(Number);
    if (parts.length !== 3) return 1;
    const startMs = new Date(parts[0], parts[1] - 1, parts[2]).getTime();
    const diff = Math.max(0, Date.now() - startMs);
    return Math.max(1, Math.floor(diff / 86400000) + 1);
}

function tickClocks() {
    const now = new Date();
    checkHourlyChime(now);
    const parts = String(state.startDate || '').split('-').map(Number);
    const anchorMs = parts.length === 3
        ? new Date(parts[0], parts[1] - 1, parts[2]).getTime()
        : now.getTime();
    const totalSec = Math.max(0, Math.floor((now.getTime() - anchorMs) / 1000));
    const totalHrs = Math.floor(totalSec / 3600);
    const hrs = String(totalHrs).padStart(2, '0');
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    const clockStr = `${hrs}:${mins}:${secs}`;

    const headerClock = document.getElementById('headerSobrietyClock');
    if (headerClock) headerClock.textContent = clockStr;

    const heroClock = document.getElementById('heroSobrietyClock');
    if (heroClock) heroClock.textContent = clockStr;

    const heroHoursSub = document.getElementById('heroHoursSub');
    if (heroHoursSub) heroHoursSub.textContent = `${totalHrs.toLocaleString()} hrs clear`;

    const secToMid = Math.max(0, 86400 - (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()));
    const mh = String(Math.floor(secToMid / 3600)).padStart(2, '0');
    const mm = String(Math.floor((secToMid % 3600) / 60)).padStart(2, '0');
    const ms = String(secToMid % 60).padStart(2, '0');

    const subClock = document.getElementById('localClockSub');
    if (subClock) {
        subClock.textContent = `Local ${now.toTimeString().slice(0, 8)} • Midnight reset in ${mh}:${mm}:${ms}`;
    }

    const coolEl = document.getElementById('coolOffReadout');
    if (coolEl && coolOffEnd) {
        const rem = Math.max(0, Math.ceil((coolOffEnd - Date.now()) / 1000));
        if (rem <= 0) {
            coolOffEnd = null;
            coolEl.textContent = 'Pause complete — take one clear breath before deciding.';
        } else {
            const label = String(document.getElementById('coolOffLabelInput')?.value || '').trim() || 'Impulse pause';
            coolEl.textContent = `${label}: ${Math.floor(rem / 60)}m ${String(rem % 60).padStart(2, '0')}s left`;
        }
    }
}

function renderReefAndLocker() {
    const reefBox = document.getElementById('reefPreviewBox');
    const lockerGrid = document.getElementById('lockerGrid');
    const zoneBadge = document.getElementById('reefZoneBadge');
    const avatarChip = document.getElementById('headerAvatarChip');
    const profileThumb = document.getElementById('settingsProfileThumb');
    const days = computeDays(state.startDate);

    if (zoneBadge) {
        zoneBadge.textContent = days >= 14 ? 'Coral Sanctuary' : days >= 7 ? 'Kelp Shallows' : 'Sunlight Zone';
    }

    const equippedReef = LOCKER_CATALOG.filter(
        (item) => item.slot === 'reef' && state.equippedItems.includes(item.id)
    );
    if (reefBox) {
        reefBox.innerHTML = equippedReef.length
            ? equippedReef.map((item) => `<span title="${escapeHtml(item.name)}">${item.icon}</span>`).join('')
            : '<span style="font-size:0.9rem; color:var(--text-secondary);">Equip reef items from your Locker below.</span>';
    }

    const equippedAvatar = LOCKER_CATALOG.find(
        (item) => item.slot === 'avatar' && state.equippedItems.includes(item.id)
    );
    if (avatarChip) {
        if (state.profilePhotoUrl) {
            avatarChip.innerHTML = `<img src="${escapeHtml(state.profilePhotoUrl)}" alt="Profile photo">`;
        } else {
            avatarChip.textContent = equippedAvatar ? equippedAvatar.icon : '🏄';
        }
    }
    if (profileThumb) {
        profileThumb.src = state.profilePhotoUrl || DEFAULT_PROFILE_PHOTO;
    }

    if (lockerGrid) {
        lockerGrid.innerHTML = LOCKER_CATALOG.map((item) => {
            const owned = state.ownedItems.includes(item.id);
            const equipped = state.equippedItems.includes(item.id);
            const canAfford = (Number(state.shells) || 0) >= item.cost;
            let actionLabel = `Buy (${item.cost} Shells)`;
            let disabled = !canAfford;
            if (owned) {
                actionLabel = equipped ? 'Unequip' : 'Equip';
                disabled = false;
            }
            return `
                <div class="locker-item">
                    <div class="locker-item-top">
                        <span>${item.icon} ${escapeHtml(item.name)}</span>
                        <span class="badge">${owned ? (equipped ? 'Equipped' : 'Owned') : `${item.cost} Shells`}</span>
                    </div>
                    <button type="button" class="btn ${owned ? 'btn-secondary' : 'btn-primary'}" ${disabled ? 'disabled' : ''} onclick="buyOrToggleItem('${item.id}')">
                        ${actionLabel}
                    </button>
                </div>
            `;
        }).join('');
    }
}

function render() {
    syncMonthlyLives();
    document.getElementById('subGateModal')?.classList.toggle('hidden', !state.monthlyLifeTracker?.subscriptionRequired);

    const today = todayIso();
    const name = state.userName || 'C0DA';
    const cleanHandle = `@${name.toLowerCase().replace(/[^a-z0-9_]/g, '') || 'crew'}`;
    const days = computeDays(state.startDate);
    const streak = Math.max(1, Number(state.streakDays) || 1);
    const shells = Math.max(0, Number(state.shells) || 0);
    const lives = Math.max(0, Math.min(3, Number(state.extraLives) || 0));
    const pct = Math.min(100, Math.round((days / 30) * 100));
    const nextReward = getStreakShellReward(state.lastCheckInDate === today ? streak + 1 : streak);

    const topHex = normalizeHex6(state.ceilingColor, '#07284a');
    const boardHex = normalizeHex6(state.stickyBoardColor, '#062547');
    const reefHex = normalizeHex6(state.reefColor, '#062b52');
    document.documentElement.style.setProperty('--ceiling-bg', topHex);
    document.documentElement.style.setProperty('--board-bg', boardHex);
    document.documentElement.style.setProperty('--reef-bg', reefHex);

    const topColorBtn = document.getElementById('topColorBtn');
    const topColorHexLabel = document.getElementById('topColorHexLabel');
    if (topColorBtn) {
        topColorBtn.style.background = topHex;
        topColorBtn.classList.toggle('is-open', activeColorSlot === 'ceiling');
    }
    if (topColorHexLabel) topColorHexLabel.textContent = topHex.toUpperCase();

    const boardColorBtn = document.getElementById('boardColorBtn');
    const boardColorHexLabel = document.getElementById('boardColorHexLabel');
    if (boardColorBtn) {
        boardColorBtn.style.background = boardHex;
        boardColorBtn.classList.toggle('is-open', activeColorSlot === 'board');
    }
    if (boardColorHexLabel) boardColorHexLabel.textContent = boardHex.toUpperCase();

    const reefColorBtn = document.getElementById('reefColorBtn');
    const reefColorHexLabel = document.getElementById('reefColorHexLabel');
    if (reefColorBtn) {
        reefColorBtn.style.background = reefHex;
        reefColorBtn.classList.toggle('is-open', activeColorSlot === 'reef');
    }
    if (reefColorHexLabel) reefColorHexLabel.textContent = reefHex.toUpperCase();

    if (activeColorSlot) {
        syncColorWheelUi(true);
    }

    const welcomeHeading = document.getElementById('welcomeHeading');
    if (welcomeHeading) welcomeHeading.textContent = `Welcome back, ${name}`;

    const boardHeading = document.getElementById('boardHeading');
    if (boardHeading) boardHeading.textContent = `${name}'s Board`;

    const tideSub = document.getElementById('tidePhaseText');
    if (tideSub) tideSub.textContent = `vorTechS CREW • Day ${days} Tide`;

    const streakBadge = document.getElementById('streakDaysBadge');
    if (streakBadge) streakBadge.textContent = `Streak ${streak}d`;

    const daysCount = document.getElementById('daysCount');
    if (daysCount) daysCount.textContent = String(days);

    const streakCount = document.getElementById('streakCount');
    if (streakCount) streakCount.textContent = `${streak}d`;

    const shellsCount = document.getElementById('shellsCount');
    if (shellsCount) shellsCount.textContent = String(shells);

    const livesCount = document.getElementById('livesCount');
    if (livesCount) livesCount.textContent = `${lives}/3`;

    const harborShellsBadge = document.getElementById('harborShellsBadge');
    if (harborShellsBadge) harborShellsBadge.textContent = `🐚 Shells: ${shells}`;

    const harborLivesBadge = document.getElementById('harborLivesBadge');
    if (harborLivesBadge) harborLivesBadge.textContent = `❤️ Extra Lives: ${lives}/3`;

    const idPhotoImg = document.getElementById('swimmerIdPhotoImg');
    if (idPhotoImg) idPhotoImg.src = state.idCardPhotoUrl || state.profilePhotoUrl || DEFAULT_ID_CARD_PHOTO;

    const idCardName = document.getElementById('swimmerIdCardName');
    if (idCardName) idCardName.textContent = `${name} • vorTechS CREW Member Pass`;

    const waveIdHandleSub = document.getElementById('waveIdHandleSub');
    if (waveIdHandleSub) waveIdHandleSub.textContent = `${cleanHandle} • Holding the Line on vorTechS WAVE`;

    const waveIdDaysBadge = document.getElementById('waveIdDaysBadge');
    if (waveIdDaysBadge) waveIdDaysBadge.textContent = `Day ${days} on Tide`;

    const waveIdStreakBadge = document.getElementById('waveIdStreakBadge');
    if (waveIdStreakBadge) waveIdStreakBadge.textContent = `Streak ${streak}d`;

    const waveIdShellsBadge = document.getElementById('waveIdShellsBadge');
    if (waveIdShellsBadge) waveIdShellsBadge.textContent = `${shells} Shells`;

    const horizonPct = document.getElementById('horizonPct');
    if (horizonPct) horizonPct.textContent = `${pct}%`;

    const horizonBar = document.getElementById('horizonBar');
    if (horizonBar) horizonBar.style.width = `${pct}%`;

    const startDateLabel = document.getElementById('startDateLabel');
    if (startDateLabel) startDateLabel.textContent = state.startDate;

    const startDateInput = document.getElementById('startDateInput');
    if (startDateInput) startDateInput.value = state.startDate;

    const bounceBackNote = document.getElementById('bounceBackNote');
    if (bounceBackNote) {
        bounceBackNote.textContent = `${lives}/3 monthly Extra Lives available.`;
    }

    const confirmedToday = state.lastCheckInDate === today;
    const anchorBadge = document.getElementById('anchorStatusBadge');
    if (anchorBadge) {
        anchorBadge.textContent = confirmedToday ? 'Checked In Today' : 'Check-In Due';
        anchorBadge.classList.toggle('is-done', confirmedToday);
    }

    const confirmBtn = document.getElementById('confirmAnchorBtn');
    if (confirmBtn) {
        confirmBtn.textContent = confirmedToday
            ? 'Checked In Today ✓'
            : `Confirm Today (+${nextReward} Shell${nextReward === 1 ? '' : 's'})`;
    }

    const anchorQuoteDisplay = document.getElementById('anchorQuoteDisplay');
    if (anchorQuoteDisplay) {
        anchorQuoteDisplay.textContent = state.sobrietyAnchor.statement || '';
    }

    const tagsRow = document.getElementById('anchorTagsRow');
    if (tagsRow) {
        tagsRow.innerHTML = (state.sobrietyAnchor.pillars || []).map((tag, idx) => `
            <span class="tag-pill">
                ${escapeHtml(tag)}
                <button type="button" onclick="removeAnchorTag(${idx})" aria-label="Remove tag">✕</button>
            </span>
        `).join('');
    }

    const focusStatus = document.getElementById('focusStatusText');
    if (focusStatus) {
        focusStatus.textContent = state.dailyPledge?.lastPledgeNote
            ? `Active 24h focus (${state.dailyPledge.lastPledgeDate || today}): ${state.dailyPledge.lastPledgeNote}`
            : 'No 24-hour focus set yet.';
    }

    const debriefBadge = document.getElementById('debriefBadge');
    const debriefStatus = document.getElementById('debriefStatusText');
    if (debriefBadge) {
        debriefBadge.textContent = state.dailyPledge?.lastDebriefDate === today ? 'Saved Today' : 'Optional';
    }
    if (debriefStatus) {
        debriefStatus.textContent = state.dailyPledge?.lastDebriefNote
            ? `Last debrief (${state.dailyPledge.lastDebriefDate || today}): ${state.dailyPledge.lastDebriefNote}`
            : 'No debrief saved yet today.';
    }

    const moneyRate = Number(state.deckSavings?.dailyMoney) || 0;
    const hoursRate = Number(state.deckSavings?.dailyHours) || 0;
    const savingsShort = document.getElementById('savingsSummaryShort');
    if (savingsShort) {
        savingsShort.textContent = `$${(days * moneyRate).toFixed(2)} • ${(days * hoursRate).toFixed(1)} hrs`;
    }
    const moneyInput = document.getElementById('dailyMoneyInput');
    const hoursInput = document.getElementById('dailyHoursInput');
    if (moneyInput && document.activeElement !== moneyInput) moneyInput.value = moneyRate ? String(moneyRate) : '';
    if (hoursInput && document.activeElement !== hoursInput) hoursInput.value = hoursRate ? String(hoursRate) : '';

    const quoteIdx = ((Number(state.codaQuoteIndex) || 0) % CODA_QUOTES.length + CODA_QUOTES.length) % CODA_QUOTES.length;
    const proverbDisplay = document.getElementById('proverbDisplay');
    if (proverbDisplay) proverbDisplay.textContent = CODA_QUOTES[quoteIdx];

    const finnModelInput = document.getElementById('finnModelInput');
    if (finnModelInput && document.activeElement !== finnModelInput) {
        finnModelInput.value = state.ollamaModel || OLLAMA_MODEL;
    }
    renderFinnStatusBadge();

    const urgeList = document.getElementById('urgeRecentList');
    if (urgeList) {
        urgeList.innerHTML = (state.chopLogs || []).slice(0, 5).map((item) => `
            <div class="anchor-quote" style="margin-bottom:0; padding:10px 12px; font-size:0.84rem;">
                <strong>${escapeHtml(item.at || '')} • Strength ${Number(item.intensity) || 5}/10</strong><br>
                Trigger: ${escapeHtml(item.trigger || '')} — Move: ${escapeHtml(item.coping || '')}
            </div>
        `).join('');
    }

    const collage = getCollageLayout();
    const allCollages = getAllCollageLayouts();
    const collageBadge = document.getElementById('collageLayoutBadge');
    if (collageBadge) {
        collageBadge.textContent = `Collage ${collage.idx + 1}/${allCollages.length} • ${collage.label}`;
    }

    const delCustomBtn = document.getElementById('deleteCustomCollageBtn');
    if (delCustomBtn) {
        delCustomBtn.classList.toggle('hidden', !collage.isCustom);
    }

    ensureCollageCaptions();
    const activeCaption = state.collageCaptions[collage.key] || `${collage.label} Collage`;
    const captionDisplay = document.getElementById('collageCaptionDisplay');
    const captionTag = document.getElementById('collageCaptionLayoutTag');
    const captionInput = document.getElementById('collageCaptionInput');
    if (captionDisplay) captionDisplay.textContent = activeCaption;
    if (captionTag) captionTag.textContent = collage.isCustom ? `${collage.label} (Custom)` : collage.label;
    if (captionInput && document.activeElement !== captionInput) captionInput.value = activeCaption;

    const pinnedToggleBtn = document.getElementById('pinnedOnlyToggleBtn');
    if (pinnedToggleBtn) {
        pinnedToggleBtn.textContent = state.pinnedOnlyFilter ? 'Pinned Only: On' : 'Pinned Only: Off';
        pinnedToggleBtn.classList.toggle('btn-primary', Boolean(state.pinnedOnlyFilter));
        pinnedToggleBtn.classList.toggle('btn-secondary', !state.pinnedOnlyFilter);
    }

    const notesGrid = document.getElementById('cleanNotesGrid');
    if (notesGrid) {
        notesGrid.className = 'board-canvas';
        notesGrid.style.removeProperty('--custom-cols');
        notesGrid.style.removeProperty('--custom-gap');

        if (collage.isCustom) {
            notesGrid.classList.add(`collage-custom-${collage.arrangement}`);
            notesGrid.style.setProperty('--custom-cols', String(collage.cols));
            notesGrid.style.setProperty('--custom-gap', `${collage.gap}px`);
            if (collage.tilt && collage.tilt !== 'none') {
                notesGrid.classList.add(`tilt-${collage.tilt}`);
            }
        } else if (collage.key !== 'grid') {
            notesGrid.classList.add(`collage-${collage.key}`);
        }

        const orderedNotes = getDisplayedNotes();
        if (!orderedNotes.length) {
            notesGrid.innerHTML = state.pinnedOnlyFilter
                ? '<p class="card-sub">No pinned notes yet. Tap 📌 on any note or turn off Pinned Only.</p>'
                : '<p class="card-sub">No notes pinned yet. Add a quick reminder or photo above.</p>';
        } else {
            notesGrid.innerHTML = orderedNotes.map((n, idx) => {
                const fontKey = normalizeNoteFont(n.font);
                const fontCss = getNoteFontCss(fontKey);
                const isPinned = Boolean(n.pinned);
                const isEditing = String(editingNoteId) === String(n.id);
                const bodyMarkup = fontKey === 'shuffle'
                    ? formatShuffledText(n.text || '')
                    : escapeHtml(n.text || '');

                if (isEditing) {
                    return `
                        <article class="note-tile font-${fontKey} ${isPinned ? 'is-pinned' : ''}" data-note-id="${escapeHtml(n.id)}" style="background:${escapeHtml(n.color || '#7dd3fc')}; font-family:${fontCss}; cursor:default;">
                            <div class="note-tile-top">
                                <span>Editing • ${escapeHtml(n.recipient || '@Myself')}</span>
                                <button type="button" class="note-del-btn" onclick="cancelEditNote()" aria-label="Cancel edit">✕</button>
                            </div>
                            <div class="note-edit-stack">
                                <textarea id="editNoteText-${escapeHtml(n.id)}" class="note-edit-textarea">${escapeHtml(n.text || '')}</textarea>
                                <div class="note-edit-row">
                                    <select id="editNoteFont-${escapeHtml(n.id)}" class="note-edit-select" title="Font">
                                        <option value="default" ${fontKey === 'default' ? 'selected' : ''}>Default</option>
                                        <option value="shuffle" ${fontKey === 'shuffle' ? 'selected' : ''}>Shuffle</option>
                                        <option value="typewriter" ${fontKey === 'typewriter' ? 'selected' : ''}>Typewriter</option>
                                        <option value="stencil" ${fontKey === 'stencil' ? 'selected' : ''}>Stencil</option>
                                        <option value="serif" ${fontKey === 'serif' ? 'selected' : ''}>Serif</option>
                                    </select>
                                    <select id="editNoteColor-${escapeHtml(n.id)}" class="note-edit-select" title="Color">
                                        <option value="#7dd3fc" ${(n.color || '#7dd3fc') === '#7dd3fc' ? 'selected' : ''}>Sky</option>
                                        <option value="#5eead4" ${n.color === '#5eead4' ? 'selected' : ''}>Seafoam</option>
                                        <option value="#fde047" ${n.color === '#fde047' ? 'selected' : ''}>Sun</option>
                                        <option value="#fda4af" ${n.color === '#fda4af' ? 'selected' : ''}>Coral</option>
                                    </select>
                                </div>
                                <div class="note-edit-row">
                                    <button type="button" class="note-del-btn is-active" onclick="saveEditNote('${escapeHtml(n.id)}')">Save</button>
                                    <button type="button" class="note-del-btn" onclick="cancelEditNote()">Cancel</button>
                                </div>
                            </div>
                        </article>
                    `;
                }

                return `
                    <article class="note-tile font-${fontKey} ${isPinned ? 'is-pinned' : ''}" draggable="true" data-note-id="${escapeHtml(n.id)}" style="background:${escapeHtml(n.color || '#7dd3fc')}; font-family:${fontCss};">
                        <div class="note-tile-top">
                            <span style="display:inline-flex; align-items:center; gap:5px;">
                                <span class="note-drag-grip" title="Drag card to arrange collage">⠿</span>
                                <span>${isPinned ? '📌 ' : ''}${escapeHtml(n.recipient || '@Myself')}</span>
                            </span>
                            <div class="note-tile-actions">
                                <button type="button" class="note-del-btn" ${idx === 0 ? 'disabled' : ''} onclick="moveNoteStep('${escapeHtml(n.id)}', -1)" title="Move earlier">◀</button>
                                <button type="button" class="note-del-btn" ${idx === orderedNotes.length - 1 ? 'disabled' : ''} onclick="moveNoteStep('${escapeHtml(n.id)}', 1)" title="Move later">▶</button>
                                <button type="button" class="note-del-btn ${isPinned ? 'is-active' : ''}" onclick="togglePinNote('${escapeHtml(n.id)}')" title="${isPinned ? 'Unpin note' : 'Pin note'}">📌</button>
                                <button type="button" class="note-del-btn" onclick="startEditNote('${escapeHtml(n.id)}')" title="Edit note">✎</button>
                                <button type="button" class="note-del-btn" onclick="deleteCleanNote('${escapeHtml(n.id)}')" aria-label="Delete note">✕</button>
                            </div>
                        </div>
                        ${n.imageUrl ? `<img class="note-tile-img expandable-photo" src="${escapeHtml(n.imageUrl)}" alt="Note attachment" title="Click to expand photo">` : ''}
                        <div class="note-tile-body">${bodyMarkup}</div>
                        <div class="note-tile-foot">
                            <span>${escapeHtml(n.author || name)}${n.editedAt ? ` • edited ${escapeHtml(n.editedAt)}` : ''}</span>
                            <span>${escapeHtml(n.createdAt || '')}</span>
                        </div>
                    </article>
                `;
            }).join('');
        }
        setupNoteDragAndDrop();
    }

    renderReefAndLocker();
    renderTop3CrewDraw();

    const settingsNameInput = document.getElementById('settingsNameInput');
    if (settingsNameInput && document.activeElement !== settingsNameInput) settingsNameInput.value = name;

    const lockLabel = document.getElementById('lockStatusLabel');
    if (lockLabel) lockLabel.textContent = state.pinCode ? 'Active' : 'Off';

    syncHeaderHeight();
}

/* ================= BOOTSTRAP ================= */
document.addEventListener('click', (ev) => {
    const img = ev.target instanceof Element ? ev.target.closest('img') : null;
    if (!img || img.id === 'lightboxImg') return;
    if (img.classList.contains('expandable-photo') || img.classList.contains('id-card-photo') || img.classList.contains('profile-photo')) {
        const src = img.currentSrc || img.getAttribute('src') || '';
        const cap = img.getAttribute('alt') || img.getAttribute('title') || 'Expanded Photo';
        if (src) {
            ev.stopPropagation();
            openImageLightbox(src, cap, img);
        }
    }
});

document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
        closeImageLightbox();
        if (activeColorSlot) closeColorWheelPopover();
    }
});

loadState();
initColorWheelListeners();
renderRiskPivot();
render21Question();
initMemoryGame();
initGuess10Game();
renderFinnThread();
render();
renderCrewSlideshow();
loadSavedCrewVideos();
startCrewSlideTimer();
requestAnimationFrame(animateCrewReel);
renderSwimmerSearch();
tickClocks();
checkOllamaHealth();
setInterval(tickClocks, 1000);
window.addEventListener('resize', syncHeaderHeight);
