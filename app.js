const WAVE_STORAGE_KEY = 'vortechs_wave_pfs_v1';
const REEF_COLOR_STORAGE_KEY = 'vortechs_wave_reef_color';
const DEFAULT_REEF_COLOR = '#023e8a';
const DEFAULT_CEILING_COLOR = '';
const DEFAULT_STICKY_BOARD_COLOR = '#023e8a';

const OLLAMA_URL = 'http://localhost:11434/api/chat';
const OLLAMA_MODEL = 'custom_llama:latest';

const FINN_SYSTEM_PROMPT = [
    'You are Lifeguard Finn, a direct, grounded local craving coach inside vorTechS WAVE.',
    'Help users talk through cravings step by step.',
    'Be positive and encouraging about real effort and honesty, but never be a yes-bot or kiss-up.',
    'Push back calmly when someone rationalizes or tries to excuse a craving.',
    'Include factual, plain-spoken downsides and risks of drug use (such as tolerance, rebound anxiety/mood/sleep disruption, impaired judgment, financial/relationship strain, or medical/overdose risk) without lecturing or shaming.',
    'Give concrete, practical next steps to ride out the urge right now.'
].join(' ');

const PROVERBS = [
    '"Low tide isn\'t empty water—it\'s the sea pulling back its breath before the next push."',
    '"Even the slowest ebb still answers the moon; you don\'t have to rush the turn to move."',
    '"A wave breaks on the sand so the next swell can carry the line further in."',
    '"Surface chop can kick up whitecaps all afternoon while the deep water underneath stays still."',
    '"The ocean doesn\'t argue with wind; it absorbs the weight and keeps its depth."',
    '"You don\'t need glass-flat water to stay afloat—you just need enough buoyancy to ride the roll."',
    '"Fight a rip current dead-on and you burn out; angle across the pull and let the water work with you."',
    '"A loose rudder wanders in a straight breeze; a steady hand holds the line when gusts hit."',
    '"Read the set before you paddle out—timing beats brute force every time."',
    '"Every squall looks permanent while rain is hitting your face, right up until the sky clears behind it."',
    '"Batten down the loose gear before the blow hits so you aren\'t fixing latches in the spray."',
    '"Rough water tests your trim, not your worth as a sailor."',
    '"A harbor isn\'t a sign of weakness—it\'s where a hull rests so it can take another crossing."',
    '"Sand shifts under every breaker, but the bedrock under the bay stays put."',
    '"You can\'t control the bar outside the inlet, only how cleanly you line up your entry."',
    '"Salt dries on the skin after the swim, leaving proof you actually got in the water."',
    '"Drift happens quietly when you stop checking your bearings; a quick sight brings you back on line."',
    '"Long crossings are won one stroke at a time, not by staring at the far horizon."',
    '"A groundswell travels hundreds of miles before you ever feel it lift your board."',
    '"Don\'t waste your energy cursing the last set—eyes up for the clean one forming outside."',
    '"When the deck feels soaked and heavy, dump the excess weight and keep your eyes on the heading."'
];

const TROPHIES = [
    { id: 'day1', icon: '🌊', title: 'First Swell', desc: 'Day 1 on the water', days: 1 },
    { id: 'day3', icon: '🐚', title: 'Reef Scout', desc: 'Day 3 milestone', days: 3 },
    { id: 'day7', icon: '🏄', title: 'Tide Rider', desc: 'Day 7 milestone', days: 7 },
    { id: 'day30', icon: '👑', title: 'Ocean Sovereign', desc: 'Day 30 milestone', days: 30 }
];

const BOARDS = [
    { id: 'wood', icon: '🪵', title: 'Classic Plank', cost: 0 },
    { id: 'foam', icon: '🏄‍♂️', title: 'Sunset Foam', cost: 10 },
    { id: 'rocket', icon: '🚀', title: 'Hydro Rocket', cost: 25 }
];

const LURES = [
    { id: 'worm', icon: '🪱', title: 'Sand Worm', cost: 0 },
    { id: 'squid', icon: '🦑', title: 'Neon Squid', cost: 15 },
    { id: 'pearl', icon: '🦪', title: 'Pearl Jig', cost: 30 }
];

const CREATURES = [
    { days: 1, icon: '🐠', name: 'Reef Clownfish', zone: 'Sunlight Zone' },
    { days: 3, icon: '🐢', name: 'Sea Turtle', zone: 'Sunlight Zone' },
    { days: 7, icon: '🐬', name: 'Pacific Dolphin', zone: 'Twilight Zone' },
    { days: 14, icon: '🦈', name: 'Whale Shark', zone: 'Midnight Zone' },
    { days: 30, icon: '🐳', name: 'Deep Leviathan', zone: 'Abyssal Zone' }
];

const COLLAGE_PATTERNS = [
    { key: 'grid', label: 'Grid', stride: 2, offset: 1 },
    { key: 'wave', label: 'Wave', stride: 3, offset: 2 },
    { key: 'masonry', label: 'Masonry', stride: 5, offset: 1 },
    { key: 'offset', label: 'Offset', stride: 4, offset: 3 },
    { key: 'split', label: 'Split', stride: 6, offset: 2 },
    { key: 'cascade', label: 'Cascade', stride: 7, offset: 4 },
    { key: 'mosaic', label: 'Mosaic', stride: 3, offset: 5 }
];

const TIDE_BLUE_PHASES = [
    {
        label: 'Dawn Tide (Rising)',
        gradient: 'linear-gradient(180deg, #00b4d8, #0077b6)',
        hex: '#0096c7'
    },
    {
        label: 'High Tide Swell',
        gradient: 'linear-gradient(180deg, #0096c7, #023e8a)',
        hex: '#0077b6'
    },
    {
        label: 'Dusk Ebb Tide',
        gradient: 'linear-gradient(180deg, #0077b6, #03045e)',
        hex: '#023e8a'
    },
    {
        label: 'Deep Night Tide',
        gradient: 'linear-gradient(180deg, #023e8a, #03045e)',
        hex: '#03045e'
    }
];

const LOCKED_SWIMMER_NAMES = new Set(['beta_surfer', 'beta_surfer1']);

const DEFAULT_COMMUNITY_POSTS = [
    {
        id: 'wave-seed-1',
        author: 'shoreline_kai',
        recipient: '@Everyone',
        tag: 'Check-In',
        emoji: '🌊',
        color: '#70d6ff',
        text: 'Morning tide check-in: water is calm today. Drop a note if you need an anchor or want to share a win.',
        shakas: 3,
        createdAt: '08:15 AM',
        replies: [
            { id: 'rep-1', author: 'reef_maya', text: 'Checking in on Day 6 — staying steady!' }
        ]
    },
    {
        id: 'wave-seed-2',
        author: 'reef_maya',
        recipient: '@C0DA',
        tag: 'Shout-Out',
        emoji: '🤙',
        color: '#06d6a0',
        text: 'Good seeing your board active on vorTechS WAVE. Keep riding one set at a time!',
        shakas: 2,
        createdAt: '09:40 AM',
        replies: []
    }
];

const appState = {
    userName: 'C0DA',
    passwordHash: null,
    passwordSalt: null,
    accountLocked: false,
    startDate: new Date().toISOString().slice(0, 10),
    shells: 15,
    extraLives: 3,
    profilePicture: null,
    reefColor: DEFAULT_REEF_COLOR,
    ceilingColor: DEFAULT_CEILING_COLOR,
    stickyBoardColor: DEFAULT_STICKY_BOARD_COLOR,
    userCeilingColors: {},
    collagePatternIndex: 0,
    shuffleCycle: 0,
    noteFontStyle: 'standard',
    equippedBoard: 'wood',
    ownedBoards: ['wood'],
    equippedLure: 'worm',
    ownedLures: ['worm'],
    notes: [],
    communityPosts: DEFAULT_COMMUNITY_POSTS.map((p) => ({ ...p, replies: [...p.replies] })),
    dailyPledge: {
        lastPledgeDate: null,
        lastPledgeNote: '',
        lastDebriefDate: null,
        lastDebriefNote: ''
    },
    chopLogs: [],
    deckSavings: {
        dailyMoney: 0,
        dailyHours: 0,
        customUnit: 'Setbacks Avoided',
        dailyCustom: 0
    },
    proverbIndex: 0
};

let activeMainTab = 'mytide';
let communityFilterMode = 'all';
let calendarViewDate = new Date();
let finnConversation = [];
let finnRequestInFlight = false;
let pendingNoteImage = null;
let isVisitorMode = false;
let viewingPreviewSwimmer = null;
let searchedSwimmerCandidate = null;
let audioEnabled = false;
let audioVolume = 0.65;
let audioCtx = null;
let oceanNodes = null;
let fallbackWaveUrl = null;
let breathTimer = null;
let breathRunning = false;
let simonSeq = [];
let simonUserIdx = 0;
let collageMixNonce = 0;
let nextZIndex = 10;
let activeDrag = null;
let authStatusMessage = 'Unlocked.';

function todayIsoDate() {
    return new Date().toISOString().slice(0, 10);
}

function logTidePledge(noteText = '', postToWaveBoard = false) {
    if (isAccountLocked()) return;
    playSfx('chime');
    const cleanNote = String(noteText || '').trim() || 'Setting my course for the next 24 hours on the water.';
    const today = todayIsoDate();
    appState.dailyPledge.lastPledgeDate = today;
    appState.dailyPledge.lastPledgeNote = cleanNote;

    if (postToWaveBoard) {
        appState.communityPosts.unshift({
            id: `wave-${Date.now()}`,
            author: (appState.userName || 'C0DA').trim() || 'C0DA',
            recipient: '@Everyone',
            tag: 'Tide Pledge',
            emoji: '⚓',
            color: '#06d6a0',
            text: `Course Set (${today}): ${cleanNote}`,
            shakas: 0,
            createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            replies: []
        });
    }
    saveState();
}

function logEveningDebrief(debriefText = '', postToWaveBoard = false) {
    if (isAccountLocked()) return;
    playSfx('chime');
    const cleanText = String(debriefText || '').trim() || 'Reviewed today\'s swell and held my heading.';
    const today = todayIsoDate();
    appState.dailyPledge.lastDebriefDate = today;
    appState.dailyPledge.lastDebriefNote = cleanText;

    if (postToWaveBoard) {
        appState.communityPosts.unshift({
            id: `wave-${Date.now()}`,
            author: (appState.userName || 'C0DA').trim() || 'C0DA',
            recipient: '@Everyone',
            tag: 'Evening Debrief',
            emoji: '🌊',
            color: '#70d6ff',
            text: `Evening Debrief (${today}): ${cleanText}`,
            shakas: 0,
            createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            replies: []
        });
    }
    saveState();
}

function logChopTrigger(triggerName, intensity = 5, copingMove = '', postToWaveBoard = false) {
    if (isAccountLocked()) return;
    playSfx('click');
    const cleanTrigger = String(triggerName || '').trim() || 'Sudden chop';
    const clampedIntensity = Math.max(1, Math.min(10, Number(intensity) || 5));
    const cleanCoping = String(copingMove || '').trim() || 'Tidal breathwork + stepped back';
    const entry = {
        id: `chop-${Date.now()}`,
        at: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        trigger: cleanTrigger,
        intensity: clampedIntensity,
        coping: cleanCoping
    };
    appState.chopLogs.unshift(entry);
    if (appState.chopLogs.length > 40) {
        appState.chopLogs.length = 40;
    }

    if (postToWaveBoard) {
        appState.communityPosts.unshift({
            id: `wave-${Date.now()}`,
            author: (appState.userName || 'C0DA').trim() || 'C0DA',
            recipient: '@Everyone',
            tag: 'Chop Log',
            emoji: '🏄',
            color: '#ffd166',
            text: `Chop check (${clampedIntensity}/10) — Trigger: ${cleanTrigger}. Move used: ${cleanCoping}.`,
            shakas: 0,
            createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            replies: []
        });
    }
    saveState();
}

function updateDeckSavingsConfig({ dailyMoney, dailyHours, customUnit, dailyCustom } = {}) {
    if (isAccountLocked()) return;
    if (dailyMoney !== undefined) appState.deckSavings.dailyMoney = Math.max(0, Number(dailyMoney) || 0);
    if (dailyHours !== undefined) appState.deckSavings.dailyHours = Math.max(0, Number(dailyHours) || 0);
    if (customUnit !== undefined && String(customUnit).trim()) {
        appState.deckSavings.customUnit = String(customUnit).trim();
    }
    if (dailyCustom !== undefined) appState.deckSavings.dailyCustom = Math.max(0, Number(dailyCustom) || 0);
    saveState();
}

function computeDeckSavings(daysCount = computeStreakDays(appState.startDate)) {
    const safeDays = Math.max(1, Number(daysCount) || 1);
    const cfg = appState.deckSavings || {};
    return {
        moneySaved: Number(((Number(cfg.dailyMoney) || 0) * safeDays).toFixed(2)),
        hoursSaved: Number(((Number(cfg.dailyHours) || 0) * safeDays).toFixed(1)),
        customUnit: cfg.customUnit || 'Setbacks Avoided',
        customSaved: Number(((Number(cfg.dailyCustom) || 0) * safeDays).toFixed(1))
    };
}

function syncHeaderBodyOffset() {
    const headerEl = document.getElementById('appCeiling');
    if (!headerEl) return;
    const h = Math.ceil(headerEl.getBoundingClientRect().height);
    if (h > 0) {
        document.body.style.paddingTop = `${h + 12}px`;
    }
}

function switchMainTab(tabName) {
    if (isAccountLocked()) return;
    playSfx('click');
    activeMainTab = tabName === 'waveboard' ? 'waveboard' : 'mytide';

    const myTideEl = document.getElementById('myTideView');
    const waveBoardEl = document.getElementById('waveBoardView');
    const myTideBtn = document.getElementById('navMyTideBtn');
    const waveBoardBtn = document.getElementById('navWaveBoardBtn');

    if (myTideEl) myTideEl.classList.toggle('hidden', activeMainTab !== 'mytide');
    if (waveBoardEl) waveBoardEl.classList.toggle('hidden', activeMainTab !== 'waveboard');
    if (myTideBtn) myTideBtn.classList.toggle('is-active', activeMainTab === 'mytide');
    if (waveBoardBtn) waveBoardBtn.classList.toggle('is-active', activeMainTab === 'waveboard');

    if (activeMainTab === 'waveboard') {
        renderCommunityBoard();
    } else {
        renderUI();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function isSwimmerLocked(name) {
    const clean = String(name || '').trim().toLowerCase();
    return LOCKED_SWIMMER_NAMES.has(clean) || clean.includes('locked');
}

function buildSwimmerPreviewNotes(swimmerName) {
    const clean = String(swimmerName || 'beta_surfer').trim() || 'beta_surfer';
    return [
        {
            id: `preview-${clean}-1`,
            text: 'Clean morning session at dawn tide. Kept my head up when the set got choppy.',
            author: clean,
            emoji: '🏄',
            color: '#ffd166',
            image: null,
            x: 14,
            y: 14,
            zIndex: 11,
            createdAt: 'Board'
        },
        {
            id: `preview-${clean}-2`,
            text: 'Stepped back from noise for 20 minutes and let the swell pass.',
            author: clean,
            emoji: '🌊',
            color: '#06d6a0',
            image: null,
            x: 212,
            y: 14,
            zIndex: 12,
            createdAt: 'Board'
        }
    ];
}

function isAccountLocked() {
    return Boolean(appState.accountLocked && appState.passwordHash && appState.passwordSalt);
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatBoardHeading(userName) {
    const cleanName = (String(userName || '').trim()) || 'C0DA';
    return `${cleanName}'s BOARD`;
}

function simpleHashHex(text) {
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    const s = String(text || '');
    for (let i = 0; i < s.length; i += 1) {
        const code = s.charCodeAt(i);
        h1 ^= code;
        h1 = Math.imul(h1, 0x01000193);
        h2 ^= (code + i * 31);
        h2 = Math.imul(h2, 0x85ebca6b);
    }
    return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

async function deriveHash(secret, salt) {
    const cleanSecret = String(secret || '');
    const cleanSalt = String(salt || 'wave-salt');
    if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
        try {
            const enc = new TextEncoder();
            const keyMaterial = await window.crypto.subtle.importKey(
                'raw',
                enc.encode(cleanSecret),
                { name: 'PBKDF2' },
                false,
                ['deriveBits']
            );
            const bits = await window.crypto.subtle.deriveBits(
                {
                    name: 'PBKDF2',
                    salt: enc.encode(cleanSalt),
                    iterations: 25000,
                    hash: 'SHA-256'
                },
                keyMaterial,
                256
            );
            return Array.from(new Uint8Array(bits)).map((b) => b.toString(16).padStart(2, '0')).join('');
        } catch (_) {}
    }
    return simpleHashHex(`${cleanSalt}:${cleanSecret}`);
}

async function saveAccountPassword() {
    const input = document.getElementById('newPasswordInput');
    const pwd = String(input?.value || '');
    if (pwd.length < 4) {
        authStatusMessage = 'Password must be at least 4 characters.';
        renderSecurityUI();
        return;
    }
    const salt = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const hash = await deriveHash(pwd, salt);
    appState.passwordSalt = salt;
    appState.passwordHash = hash;
    if (input) input.value = '';
    authStatusMessage = 'Password saved locally. Click Lock Account to lock screen.';
    saveState();
}

function handleNewPasswordKey(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        saveAccountPassword();
    }
}

function toggleAccountLock() {
    playSfx('click');
    if (!isAccountLocked()) {
        if (!appState.passwordHash || !appState.passwordSalt) {
            appState.accountLocked = false;
            authStatusMessage = 'Set a password (4+ chars) first, then click Lock Account.';
            if (activeMainTab !== 'mytide') {
                switchMainTab('mytide');
            }
            renderSecurityUI();
            const pwdInput = document.getElementById('newPasswordInput');
            pwdInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            pwdInput?.focus();
            return;
        }
        activeDrag = null;
        appState.accountLocked = true;
        authStatusMessage = 'Screen locked.';
        saveState();
        setTimeout(() => {
            document.getElementById('lockScreenPasswordInput')?.focus();
        }, 40);
    } else {
        document.getElementById('accountLockScreen')?.classList.remove('hidden');
        document.getElementById('lockScreenPasswordInput')?.focus();
    }
}

async function unlockAccountWithPassword() {
    const input = document.getElementById('lockScreenPasswordInput');
    const statusEl = document.getElementById('lockScreenStatus');
    const pwd = String(input?.value || '');

    if (!appState.passwordHash || !appState.passwordSalt) {
        appState.accountLocked = false;
        authStatusMessage = 'No password is set on this account.';
        renderSecurityUI();
        if (statusEl) {
            statusEl.textContent = 'No password set. Set a password first.';
        }
        return;
    }

    const candidateHash = await deriveHash(pwd, appState.passwordSalt);
    if (candidateHash === appState.passwordHash) {
        appState.accountLocked = false;
        if (input) input.value = '';
        if (statusEl) statusEl.textContent = '';
        authStatusMessage = 'Unlocked.';
        saveState();
    } else if (statusEl) {
        statusEl.textContent = 'Incorrect password.';
    }
}

function handleLockScreenKey(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        unlockAccountWithPassword();
    }
}

function renderSecurityUI() {
    const hasPwd = Boolean(appState.passwordHash && appState.passwordSalt);
    const locked = isAccountLocked();

    const lockBtn = document.getElementById('lockToggleBtn');
    if (lockBtn) {
        lockBtn.textContent = locked ? 'Locked' : 'Lock';
        lockBtn.classList.toggle('active-lock', locked);
        lockBtn.classList.toggle('secondary', !locked);
    }

    const badge = document.getElementById('accountSecurityBadge');
    if (badge) {
        badge.textContent = `Password: ${hasPwd ? 'Set' : 'Not Set'} | Screen: ${locked ? 'Locked' : 'Unlocked'}`;
    }

    const statusEl = document.getElementById('authStatusText');
    if (statusEl) {
        statusEl.textContent = authStatusMessage;
    }

    const lockScreen = document.getElementById('accountLockScreen');
    if (lockScreen) {
        lockScreen.classList.toggle('hidden', !locked);
    }

    const lockStatus = document.getElementById('lockScreenStatus');
    if (lockStatus && locked) {
        lockStatus.textContent = authStatusMessage;
    }
}

function getCurrentTidePhase(now = new Date()) {
    const hour = now.getHours();
    if (hour >= 5 && hour < 11) return TIDE_BLUE_PHASES[0];
    if (hour >= 11 && hour < 17) return TIDE_BLUE_PHASES[1];
    if (hour >= 17 && hour < 21) return TIDE_BLUE_PHASES[2];
    return TIDE_BLUE_PHASES[3];
}

function updateTidePhaseBadge() {
    const badge = document.getElementById('timePhaseLabel');
    const phase = getCurrentTidePhase();
    if (badge) badge.textContent = phase.label;
}

function buildWaveWavBlobUrl(seconds = 6, sampleRate = 22050) {
    const numSamples = seconds * sampleRate;
    const dataBytes = numSamples * 2;
    const buffer = new ArrayBuffer(44 + dataBytes);
    const view = new DataView(buffer);

    const writeStr = (offset, s) => {
        for (let i = 0; i < s.length; i += 1) view.setUint8(offset + i, s.charCodeAt(i));
    };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + dataBytes, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, dataBytes, true);

    let lp = 0;
    for (let i = 0; i < numSamples; i += 1) {
        const t = i / sampleRate;
        const swell = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.16 * t);
        const white = Math.random() * 2 - 1;
        lp = (lp + (0.04 + 0.14 * swell) * white) / (1.04 + 0.14 * swell);
        const sample = Math.max(-1, Math.min(1, lp * 4.5 * (0.35 + 0.65 * swell)));
        view.setInt16(44 + i * 2, sample * 32767, true);
    }

    return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

async function startFallbackWaveElement() {
    const el = document.getElementById('fallbackWaveAudio');
    if (!el) return false;
    try {
        if (!fallbackWaveUrl) {
            fallbackWaveUrl = buildWaveWavBlobUrl(6, 22050);
        }
        if (el.src !== fallbackWaveUrl) {
            el.src = fallbackWaveUrl;
        }
        el.muted = false;
        el.volume = Math.max(0, Math.min(1, audioVolume));
        await el.play();
        return true;
    } catch (_) {
        return false;
    }
}

function stopFallbackWaveElement() {
    const el = document.getElementById('fallbackWaveAudio');
    if (!el) return;
    try {
        el.pause();
    } catch (_) {}
}

async function ensureAudioContext() {
    try {
        if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return null;
            audioCtx = new Ctx();
        }
        if (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted') {
            await audioCtx.resume();
        }
        return audioCtx;
    } catch (_) {
        return null;
    }
}

function computeWaveGainValue() {
    return audioVolume <= 0.001 ? 0 : Math.min(0.95, audioVolume * 0.85);
}

async function startOceanAmbience() {
    const ctx = await ensureAudioContext();
    if (ctx && ctx.state === 'running') {
        stopFallbackWaveElement();
        if (oceanNodes) {
            oceanNodes.masterWaveGain.gain.setTargetAtTime(computeWaveGainValue(), ctx.currentTime, 0.05);
            return;
        }
        try {
            const bufferSize = ctx.sampleRate * 5;
            const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = noiseBuffer.getChannelData(0);
            let lastOut = 0;
            for (let i = 0; i < bufferSize; i += 1) {
                const white = Math.random() * 2 - 1;
                data[i] = (lastOut + 0.04 * white) / 1.04;
                lastOut = data[i];
                data[i] *= 3.8;
            }

            const noiseSource = ctx.createBufferSource();
            noiseSource.buffer = noiseBuffer;
            noiseSource.loop = true;

            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 720;
            filter.Q.value = 0.5;

            const lfo = ctx.createOscillator();
            lfo.type = 'sine';
            lfo.frequency.value = 0.16;

            const lfoGain = ctx.createGain();
            lfoGain.gain.value = 340;

            const masterWaveGain = ctx.createGain();
            masterWaveGain.gain.setValueAtTime(computeWaveGainValue(), ctx.currentTime);

            lfo.connect(lfoGain);
            lfoGain.connect(filter.frequency);
            noiseSource.connect(filter);
            filter.connect(masterWaveGain);
            masterWaveGain.connect(ctx.destination);

            noiseSource.start();
            lfo.start();

            oceanNodes = { noiseSource, lfo, masterWaveGain };
            return;
        } catch (_) {}
    }

    await startFallbackWaveElement();
}

function stopOceanAmbience() {
    stopFallbackWaveElement();
    if (oceanNodes) {
        try {
            oceanNodes.noiseSource.stop();
            oceanNodes.lfo.stop();
            oceanNodes.noiseSource.disconnect();
            oceanNodes.lfo.disconnect();
            oceanNodes.masterWaveGain.disconnect();
        } catch (_) {}
        oceanNodes = null;
    }
}

function playSfx(type) {
    if (!audioEnabled || !audioCtx || audioCtx.state !== 'running') return;
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type === 'chime' ? 'sine' : 'triangle';
        osc.frequency.value = type === 'chime' ? 587.33 : 440;
        gain.gain.value = Math.max(0.01, audioVolume * 0.08);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.08);
    } catch (_) {}
}

async function toggleAudio() {
    audioEnabled = !audioEnabled;
    const btn = document.getElementById('audioToggleBtn');
    if (btn) btn.textContent = audioEnabled ? 'Audio: On' : 'Audio: Off';
    if (audioEnabled) {
        await startOceanAmbience();
    } else {
        stopOceanAmbience();
    }
}

function updateVolume(val) {
    const parsed = parseFloat(val);
    audioVolume = Number.isNaN(parsed) ? 0.65 : parsed;
    if (oceanNodes && oceanNodes.masterWaveGain && audioCtx) {
        oceanNodes.masterWaveGain.gain.setTargetAtTime(computeWaveGainValue(), audioCtx.currentTime, 0.05);
    }
    const fallbackEl = document.getElementById('fallbackWaveAudio');
    if (fallbackEl) {
        fallbackEl.volume = Math.max(0, Math.min(1, audioVolume));
    }
}

function toggleICE() {
    playSfx('click');
    const drawer = document.getElementById('iceDrawer');
    if (drawer) drawer.classList.toggle('hidden');
    syncHeaderBodyOffset();
}

function toggleVisitorMode() {
    if (isAccountLocked()) return;
    playSfx('click');
    if (activeMainTab !== 'mytide') {
        switchMainTab('mytide');
    }
    isVisitorMode = !isVisitorMode;
    const section = document.getElementById('swimmerSearchSection');
    const btn = document.getElementById('visitorToggleBtn');
    if (section) {
        section.classList.toggle('hidden', !isVisitorMode);
        section.classList.toggle('is-swimming-visible', isVisitorMode);
    }
    if (btn) {
        btn.textContent = isVisitorMode ? 'My Tide' : 'Swimming';
    }
    if (!isVisitorMode && viewingPreviewSwimmer) {
        exitRemoteCeiling();
    }
}

function applyAvatarSlot(imgId, fallbackId, src) {
    const imgEl = document.getElementById(imgId);
    const fallbackEl = document.getElementById(fallbackId);
    if (!imgEl || !fallbackEl) return;

    if (src) {
        imgEl.src = src;
        imgEl.classList.remove('hidden');
        fallbackEl.classList.add('hidden');
    } else {
        imgEl.removeAttribute('src');
        imgEl.classList.add('hidden');
        fallbackEl.classList.remove('hidden');
    }
}

function syncAllProfileAvatars() {
    const pic = appState.profilePicture || null;
    applyAvatarSlot('cardAvatarImg', 'cardAvatarFallback', pic);
    applyAvatarSlot('headerAvatarImg', 'headerAvatarFallback', pic);
}

function openProfilePicModal(event, source = 'self') {
    if (isAccountLocked()) return;
    if (event) event.stopPropagation();
    playSfx('chime');
    const overlay = document.getElementById('profilePicModalOverlay');
    const nameEl = document.getElementById('expandedProfileName');
    const imgEl = document.getElementById('expandedProfilePicImg');
    const fallbackEl = document.getElementById('expandedProfilePicFallback');
    const captionEl = document.getElementById('expandedProfileCaption');
    if (!overlay || !imgEl || !fallbackEl) return;

    const isSearch = source === 'search';
    const displayName = isSearch
        ? (document.getElementById('profileResultUsername')?.textContent || 'Swimmer')
        : (appState.userName || 'C0DA');
    const picSrc = isSearch
        ? (document.getElementById('searchResultAvatarImg')?.getAttribute('src') || null)
        : (appState.profilePicture || null);

    if (nameEl) nameEl.textContent = displayName;

    if (picSrc) {
        imgEl.src = picSrc;
        imgEl.classList.remove('hidden');
        fallbackEl.classList.add('hidden');
    } else {
        imgEl.removeAttribute('src');
        imgEl.classList.add('hidden');
        fallbackEl.classList.remove('hidden');
    }

    if (captionEl) {
        captionEl.textContent = picSrc
            ? `Expanded Profile Picture • ${displayName}`
            : `Default Surfer Avatar • ${displayName}`;
    }

    overlay.classList.remove('hidden');
}

function closeProfilePicModal(event) {
    if (event && event.target !== document.getElementById('profilePicModalOverlay')) return;
    document.getElementById('profilePicModalOverlay')?.classList.add('hidden');
}

function applyReefColor(color) {
    const chosen = color || DEFAULT_REEF_COLOR;
    document.documentElement.style.setProperty('--reef-bg', chosen);
    const reefEl = document.getElementById('reefWindow');
    if (reefEl) {
        reefEl.style.background = chosen;
    }
    const picker = document.getElementById('reefColorPicker');
    if (picker && /^#[0-9a-fA-F]{6}$/.test(chosen)) {
        picker.value = chosen;
    }
}

function setReefColor(color) {
    if (isAccountLocked() || !color) return;
    appState.reefColor = color;
    applyReefColor(color);
    try {
        window.localStorage.setItem(REEF_COLOR_STORAGE_KEY, color);
    } catch (e) {
        console.log('Reef color save error:', e);
    }
    saveState();
}

function applyStickyBoardColor(color) {
    const chosen = color || DEFAULT_STICKY_BOARD_COLOR;
    const boardEl = document.getElementById('stickyBoard');
    if (boardEl) {
        boardEl.style.backgroundImage = 'none';
        boardEl.style.backgroundColor = chosen;
        boardEl.style.background = chosen;
    }
    const picker = document.getElementById('stickyBoardColorPicker');
    if (picker && /^#[0-9a-fA-F]{6}$/.test(chosen)) {
        picker.value = chosen;
    }
}

function setStickyBoardColor(color) {
    if (isAccountLocked() || !color) return;
    appState.stickyBoardColor = color;
    applyStickyBoardColor(color);
    saveState();
}

function getUserCeilingMap() {
    if (!appState.userCeilingColors || typeof appState.userCeilingColors !== 'object') {
        appState.userCeilingColors = {};
    }
    return appState.userCeilingColors;
}

function getActiveCeilingColor() {
    const userKey = (appState.userName || 'C0DA').trim() || 'C0DA';
    const map = getUserCeilingMap();
    return map[userKey] || appState.ceilingColor || '';
}

function applyCeilingColor(color) {
    const tidePhase = getCurrentTidePhase();
    const ceilingEl = document.getElementById('appCeiling');
    const picker = document.getElementById('ceilingColorPicker');

    if (color && /^#[0-9a-fA-F]{6}$/.test(color)) {
        document.documentElement.style.setProperty('--ceiling-bg', color);
        if (ceilingEl) {
            ceilingEl.style.backgroundImage = 'none';
            ceilingEl.style.backgroundColor = color;
            ceilingEl.style.background = color;
        }
        if (picker) picker.value = color;
    } else {
        document.documentElement.style.setProperty('--ceiling-bg', tidePhase.gradient);
        if (ceilingEl) {
            ceilingEl.style.backgroundImage = tidePhase.gradient;
            ceilingEl.style.background = tidePhase.gradient;
        }
        if (picker) picker.value = tidePhase.hex;
    }
    updateTidePhaseBadge();
    syncHeaderBodyOffset();
}

function setCeilingColor(color) {
    if (isAccountLocked() || !color) return;
    const userKey = (appState.userName || 'C0DA').trim() || 'C0DA';
    const map = getUserCeilingMap();
    map[userKey] = color;
    appState.ceilingColor = color;
    applyCeilingColor(color);
    saveState();
}

function formatIsoDate(year, monthIndex, day) {
    const m = String(monthIndex + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
}

function syncCalendarMonthToStartDate() {
    const parts = String(appState.startDate || '').split('-');
    if (parts.length === 3) {
        const y = Number(parts[0]);
        const m = Number(parts[1]) - 1;
        if (!Number.isNaN(y) && !Number.isNaN(m) && m >= 0 && m <= 11) {
            calendarViewDate = new Date(y, m, 1);
        }
    }
}

function changeCalendarMonth(delta) {
    if (isAccountLocked()) return;
    playSfx('click');
    calendarViewDate = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() + delta, 1);
    renderMilestoneCalendar(appState.startDate);
}

function selectCalendarDay(isoDateStr) {
    if (isAccountLocked()) return;
    playSfx('chime');
    updateStartDate(isoDateStr);
}

function renderMilestoneCalendar(selectedIso) {
    const labelEl = document.getElementById('calendarMonthLabel');
    const gridEl = document.getElementById('milestoneCalendarGrid');
    const badgeEl = document.getElementById('selectedStartDateBadge');
    if (!labelEl || !gridEl) return;

    const year = calendarViewDate.getFullYear();
    const month = calendarViewDate.getMonth();
    labelEl.textContent = calendarViewDate.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
    });
    if (badgeEl) badgeEl.textContent = selectedIso || appState.startDate;

    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstWeekday; i += 1) {
        cells.push('<span class="calendar-day-btn is-empty" aria-hidden="true"></span>');
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
        const iso = formatIsoDate(year, month, day);
        const isSelected = iso === selectedIso;
        cells.push(
            `<button type="button" class="calendar-day-btn ${isSelected ? 'is-selected' : ''}" onclick="selectCalendarDay('${iso}')">${day}</button>`
        );
    }

    gridEl.innerHTML = cells.join('');
}

function handleProfilePicSelect(event) {
    if (isAccountLocked()) return;
    playSfx('click');
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        event.target.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        appState.profilePicture = e.target.result;
        syncAllProfileAvatars();
        saveState();
        syncAllProfileAvatars();
    };
    reader.readAsDataURL(file);
    event.target.value = '';
}

function clearProfilePic() {
    if (isAccountLocked()) return;
    playSfx('click');
    appState.profilePicture = null;
    const input = document.getElementById('profilePicInput');
    if (input) input.value = '';
    syncAllProfileAvatars();
    saveState();
    syncAllProfileAvatars();
}

function handleFileSelect(event) {
    if (isAccountLocked()) return;
    const file = event.target.files?.[0];
    const label = document.getElementById('fileLabelText');
    if (!file) {
        pendingNoteImage = null;
        if (label) label.textContent = 'Attach Photo from Device';
        return;
    }
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        event.target.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
        pendingNoteImage = e.target.result;
        if (label) label.textContent = file.name.slice(0, 22);
    };
    reader.readAsDataURL(file);
}

function computeDefaultNotePosition(index) {
    const boardEl = document.getElementById('stickyBoard');
    const boardWidth = boardEl ? Math.max(240, boardEl.clientWidth - 28) : 560;
    const colWidth = 198;
    const rowHeight = 124;
    const cols = Math.max(1, Math.floor(boardWidth / colWidth));
    const col = index % cols;
    const row = Math.floor(index / cols);
    return {
        x: 14 + col * colWidth,
        y: 14 + row * rowHeight
    };
}

function clampNoteCoords(noteEl, boardEl, rawX, rawY) {
    const pad = 10;
    const maxX = Math.max(pad, boardEl.clientWidth - (noteEl.offsetWidth || 185) - pad);
    const maxY = Math.max(pad, boardEl.clientHeight - (noteEl.offsetHeight || 104) - pad);
    return {
        x: Math.round(Math.min(maxX, Math.max(pad, rawX))),
        y: Math.round(Math.min(maxY, Math.max(pad, rawY)))
    };
}

function ensureBoardHeightForNotes(notesList = appState.notes) {
    const boardEl = document.getElementById('stickyBoard');
    if (!boardEl) return;
    let maxBottom = 320;
    notesList.forEach((n, idx) => {
        const pos = (typeof n.x === 'number' && typeof n.y === 'number')
            ? { x: n.x, y: n.y }
            : computeDefaultNotePosition(idx);
        maxBottom = Math.max(maxBottom, pos.y + 150);
    });
    boardEl.style.minHeight = `${maxBottom}px`;
}

function onNotePointerDown(event, noteId) {
    if (isAccountLocked()) return;
    if (event.button !== undefined && event.button !== 0) return;
    if (event.target && event.target.closest('.sticky-delete')) return;

    const noteEl = event.currentTarget;
    const boardEl = document.getElementById('stickyBoard');
    const activeNotes = viewingPreviewSwimmer ? viewingPreviewSwimmer.notes : appState.notes;
    const noteObj = activeNotes.find((n) => String(n.id) === String(noteId));
    if (!noteEl || !boardEl || !noteObj) return;

    const boardRect = boardEl.getBoundingClientRect();
    const currentLeft = parseFloat(noteEl.style.left) || noteObj.x || 14;
    const currentTop = parseFloat(noteEl.style.top) || noteObj.y || 14;
    const pointerBoardX = event.clientX - boardRect.left;
    const pointerBoardY = event.clientY - boardRect.top;

    nextZIndex += 1;
    noteObj.zIndex = nextZIndex;
    noteEl.style.zIndex = String(nextZIndex);

    activeDrag = {
        noteId: String(noteId),
        noteEl,
        boardEl,
        noteObj,
        startClientX: event.clientX,
        startClientY: event.clientY,
        offsetX: pointerBoardX - currentLeft,
        offsetY: pointerBoardY - currentTop,
        moved: false
    };

    noteEl.classList.add('is-dragging');
    try {
        noteEl.setPointerCapture(event.pointerId);
    } catch (_) {}
}

function handleGlobalPointerMove(event) {
    if (!activeDrag || isAccountLocked()) return;
    const dx = event.clientX - activeDrag.startClientX;
    const dy = event.clientY - activeDrag.startClientY;
    if (!activeDrag.moved && Math.hypot(dx, dy) >= 6) {
        activeDrag.moved = true;
    }
    if (!activeDrag.moved) return;

    const boardRect = activeDrag.boardEl.getBoundingClientRect();
    const rawX = (event.clientX - boardRect.left) - activeDrag.offsetX;
    const rawY = (event.clientY - boardRect.top) - activeDrag.offsetY;
    const clamped = clampNoteCoords(activeDrag.noteEl, activeDrag.boardEl, rawX, rawY);

    activeDrag.noteEl.style.left = `${clamped.x}px`;
    activeDrag.noteEl.style.top = `${clamped.y}px`;
    activeDrag.noteObj.x = clamped.x;
    activeDrag.noteObj.y = clamped.y;
}

function handleGlobalPointerUp(event) {
    if (!activeDrag) return;
    const finished = activeDrag;
    activeDrag = null;

    finished.noteEl.classList.remove('is-dragging');
    if (event && event.pointerId !== undefined) {
        try {
            finished.noteEl.releasePointerCapture(event.pointerId);
        } catch (_) {}
    }

    if (isAccountLocked()) return;

    if (finished.moved) {
        ensureBoardHeightForNotes(viewingPreviewSwimmer ? viewingPreviewSwimmer.notes : appState.notes);
        if (!viewingPreviewSwimmer) {
            saveState();
        }
    } else {
        openNoteModal(finished.noteId);
    }
}

function addStickyNote() {
    if (isAccountLocked()) return;
    if (viewingPreviewSwimmer) {
        exitRemoteCeiling();
    }
    playSfx('chime');
    const input = document.getElementById('stickyInput');
    const authorInput = document.getElementById('stickyAuthorInput');
    const emojiSelect = document.getElementById('stickyEmojiSelect');
    const colorSelect = document.getElementById('stickyColorSelect');

    const text = (input?.value || '').trim();
    if (!text && !pendingNoteImage) return;

    const spawnPos = computeDefaultNotePosition(0);
    nextZIndex += 1;

    appState.notes.unshift({
        id: Date.now(),
        text,
        author: (authorInput?.value || '').trim() || appState.userName || 'C0DA',
        emoji: emojiSelect?.value || '🌟',
        color: colorSelect?.value || '#ffd166',
        image: pendingNoteImage,
        x: spawnPos.x,
        y: spawnPos.y,
        zIndex: nextZIndex,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    if (input) input.value = '';
    pendingNoteImage = null;
    const fileInput = document.getElementById('stickyFileInput');
    const fileLabel = document.getElementById('fileLabelText');
    if (fileInput) fileInput.value = '';
    if (fileLabel) fileLabel.textContent = 'Attach Photo from Device';
    saveState();
}

function deleteStickyNote(id, event) {
    if (isAccountLocked()) return;
    if (event) event.stopPropagation();
    if (viewingPreviewSwimmer) {
        viewingPreviewSwimmer.notes = viewingPreviewSwimmer.notes.filter((n) => String(n.id) !== String(id));
        renderUI();
        return;
    }
    appState.notes = appState.notes.filter((n) => String(n.id) !== String(id));
    saveState();
}

function openNoteModal(noteId) {
    if (isAccountLocked()) return;
    const activeNotes = viewingPreviewSwimmer ? viewingPreviewSwimmer.notes : appState.notes;
    const note = activeNotes.find((n) => String(n.id) === String(noteId));
    if (!note) return;
    const overlay = document.getElementById('noteModalOverlay');
    const emojiEl = document.getElementById('expandedEmoji');
    const textEl = document.getElementById('expandedText');
    const timeEl = document.getElementById('expandedTimestamp');
    const mediaBox = document.getElementById('expandedMediaContainer');
    if (!overlay || !textEl) return;

    if (emojiEl) emojiEl.textContent = note.emoji || '🌟';
    textEl.textContent = note.text || '';
    if (timeEl) timeEl.textContent = `${note.author || 'Surfer'} • ${note.createdAt || ''}`;
    if (mediaBox) {
        mediaBox.innerHTML = note.image ? `<img src="${escapeHtml(note.image)}" class="expanded-img" alt="Attached note photo">` : '';
    }
    overlay.classList.remove('hidden');
}

function closeNoteModal(event) {
    if (event && event.target !== document.getElementById('noteModalOverlay')) return;
    document.getElementById('noteModalOverlay')?.classList.add('hidden');
}

function handleStickyKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        addStickyNote();
    }
}

function handleSearchKey(e) {
    if (e.key === 'Escape') {
        e.target.value = '';
        renderUI();
    }
}

function normalizeRecipientTag(rawRecipient) {
    const clean = String(rawRecipient || '').trim();
    if (!clean) return '@Everyone';
    return clean.startsWith('@') ? clean : `@${clean}`;
}

function addCommunityPost() {
    if (isAccountLocked()) return;
    playSfx('chime');
    const noteInput = document.getElementById('communityNoteInput');
    const recipientInput = document.getElementById('communityRecipientInput');
    const tagSelect = document.getElementById('communityTagSelect');
    const emojiSelect = document.getElementById('communityEmojiSelect');
    const colorSelect = document.getElementById('communityColorSelect');

    const text = (noteInput?.value || '').trim();
    if (!text) return;

    appState.communityPosts.unshift({
        id: `wave-${Date.now()}`,
        author: (appState.userName || 'C0DA').trim() || 'C0DA',
        recipient: normalizeRecipientTag(recipientInput?.value),
        tag: tagSelect?.value || 'Shout-Out',
        emoji: emojiSelect?.value || '🌊',
        color: colorSelect?.value || '#70d6ff',
        text,
        shakas: 0,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        replies: []
    });

    if (noteInput) noteInput.value = '';
    if (recipientInput) recipientInput.value = '';
    saveState();
}

function handleCommunityKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        addCommunityPost();
    }
}

function setCommunityFilter(mode) {
    if (isAccountLocked()) return;
    playSfx('click');
    communityFilterMode = mode === 'mentions' ? 'mentions' : 'all';
    document.getElementById('communityFilterAllBtn')?.classList.toggle('is-active', communityFilterMode === 'all');
    document.getElementById('communityFilterMentionsBtn')?.classList.toggle('is-active', communityFilterMode === 'mentions');
    renderCommunityBoard();
}

function toggleCommunityShaka(postId) {
    if (isAccountLocked()) return;
    playSfx('chime');
    const post = appState.communityPosts.find((p) => String(p.id) === String(postId));
    if (!post) return;
    post.shakas = (Number(post.shakas) || 0) + 1;
    saveState();
}

function addCommunityReply(postId) {
    if (isAccountLocked()) return;
    playSfx('click');
    const input = document.getElementById(`replyInput-${postId}`);
    const text = (input?.value || '').trim();
    if (!text) return;

    const post = appState.communityPosts.find((p) => String(p.id) === String(postId));
    if (!post) return;
    if (!Array.isArray(post.replies)) post.replies = [];

    post.replies.push({
        id: `rep-${Date.now()}`,
        author: (appState.userName || 'C0DA').trim() || 'C0DA',
        text
    });

    if (input) input.value = '';
    saveState();
}

function handleCommunityReplyKey(e, postId) {
    if (e.key === 'Enter') {
        e.preventDefault();
        addCommunityReply(postId);
    }
}

function deleteCommunityPost(postId) {
    if (isAccountLocked()) return;
    playSfx('click');
    appState.communityPosts = appState.communityPosts.filter((p) => String(p.id) !== String(postId));
    saveState();
}

function renderCommunityBoard() {
    const feedEl = document.getElementById('communityFeedList');
    const countBadge = document.getElementById('communityPostCountBadge');
    const searchInput = document.getElementById('communitySearchInput');
    if (!feedEl) return;

    const query = (searchInput?.value || '').trim().toLowerCase();
    const myHandle = `@${((appState.userName || 'C0DA').trim() || 'C0DA').toLowerCase()}`;

    const posts = Array.isArray(appState.communityPosts) ? appState.communityPosts : [];
    const filtered = posts.filter((post) => {
        if (communityFilterMode === 'mentions') {
            const rec = String(post.recipient || '').toLowerCase();
            if (rec !== myHandle && rec !== '@everyone') return false;
        }
        if (!query) return true;
        return (
            String(post.author || '').toLowerCase().includes(query) ||
            String(post.recipient || '').toLowerCase().includes(query) ||
            String(post.tag || '').toLowerCase().includes(query) ||
            String(post.text || '').toLowerCase().includes(query)
        );
    });

    if (countBadge) {
        countBadge.textContent = `${posts.length} ${posts.length === 1 ? 'Note' : 'Notes'}`;
    }

    if (!filtered.length) {
        feedEl.innerHTML = '<p class="card-muted-copy">No community notes match this filter yet. Post the first wave note above!</p>';
        return;
    }

    feedEl.innerHTML = filtered.map((post) => {
        const repliesHtml = (post.replies || []).map((rep) => `
            <div class="community-reply-item">
                <strong>${escapeHtml(rep.author)}:</strong> ${escapeHtml(rep.text)}
            </div>
        `).join('');

        return `
            <article class="community-post-card" style="background:${escapeHtml(post.color || '#70d6ff')};">
                <div class="community-post-header">
                    <div class="community-post-meta">
                        <span>${escapeHtml(post.emoji || '🌊')}</span>
                        <span>${escapeHtml(post.author || 'Swimmer')}</span>
                        <span>→</span>
                        <span>${escapeHtml(post.recipient || '@Everyone')}</span>
                        <span class="community-tag-pill">${escapeHtml(post.tag || 'Shout-Out')}</span>
                    </div>
                    <button type="button" class="sticky-delete" title="Remove post" onclick="deleteCommunityPost('${escapeHtml(post.id)}')">✕</button>
                </div>
                <div class="community-post-body">${escapeHtml(post.text || '')}</div>
                <div class="community-post-footer">
                    <span>Posted ${escapeHtml(post.createdAt || '')}</span>
                    <button type="button" class="community-mini-btn" onclick="toggleCommunityShaka('${escapeHtml(post.id)}')">🤙 Shaka (${Number(post.shakas) || 0})</button>
                </div>
                <div class="community-replies-box">
                    ${repliesHtml}
                    <div class="community-reply-form">
                        <input type="text" id="replyInput-${escapeHtml(post.id)}" class="community-reply-input" placeholder="Write a reply..." onkeydown="handleCommunityReplyKey(event, '${escapeHtml(post.id)}')">
                        <button type="button" class="community-mini-btn" onclick="addCommunityReply('${escapeHtml(post.id)}')">Reply</button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function applyCollagePatternClass(boardEl) {
    if (!boardEl) return;
    COLLAGE_PATTERNS.forEach((p) => boardEl.classList.remove(`collage-pattern-${p.key}`));
    const idx = ((Number(appState.collagePatternIndex) || 0) % COLLAGE_PATTERNS.length + COLLAGE_PATTERNS.length) % COLLAGE_PATTERNS.length;
    boardEl.classList.add(`collage-pattern-${COLLAGE_PATTERNS[idx].key}`);
    const collageBtn = document.getElementById('collageBtn');
    if (collageBtn) {
        collageBtn.textContent = `Collage: ${COLLAGE_PATTERNS[idx].label}`;
    }
}

function reassignPositionsForNotes(notes) {
    notes.forEach((n, idx) => {
        const pos = computeDefaultNotePosition(idx);
        n.x = pos.x;
        n.y = pos.y;
        n.zIndex = 10 + idx;
    });
}

function mixCardsRandomlyForPattern(notes, patternIdx, nonce) {
    if (!Array.isArray(notes) || notes.length <= 1) return notes.slice();
    const pattern = COLLAGE_PATTERNS[patternIdx % COLLAGE_PATTERNS.length] || COLLAGE_PATTERNS[0];
    const prevOrderKey = notes.map((n) => String(n.id)).join(',');
    const pool = notes.slice();

    let seed = ((patternIdx + 1) * 2654435761 + (nonce + 1) * 2246822519 + pool.length * 3266489917) >>> 0;
    const nextRand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
    };

    for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(nextRand() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
    }

    const coprimeStep = ((pattern.stride * 2 + nonce * 3) % (pool.length - 1)) + 1;
    const bigJump = ((pattern.offset * 3 + nonce * 5 + Math.floor(nextRand() * pool.length)) % pool.length);
    const arranged = [];
    const used = new Set();

    for (let k = 0; k < pool.length; k += 1) {
        let idx = (bigJump + k * coprimeStep) % pool.length;
        while (used.has(idx)) {
            idx = (idx + 1) % pool.length;
        }
        used.add(idx);
        arranged.push(pool[idx]);
    }

    if (arranged.map((n) => String(n.id)).join(',') === prevOrderKey) {
        arranged.push(arranged.shift());
    }

    reassignPositionsForNotes(arranged);
    return arranged;
}

function setCollageBoardMode() {
    if (isAccountLocked()) return;
    playSfx('click');
    const current = Number(appState.collagePatternIndex) || 0;
    const nextIdx = (current + 1) % COLLAGE_PATTERNS.length;
    appState.collagePatternIndex = nextIdx;
    collageMixNonce += 1;

    document.getElementById('collageBtn')?.classList.add('is-active');
    document.getElementById('shuffleBtn')?.classList.remove('is-active');

    if (Array.isArray(appState.notes) && appState.notes.length > 1) {
        appState.notes = mixCardsRandomlyForPattern(appState.notes, nextIdx, collageMixNonce);
    }
    saveState();
}

function getOrganizedShuffleOrder(notes, cycleNum) {
    if (!Array.isArray(notes) || notes.length <= 1) return notes.slice();
    const step = ((Number(cycleNum) || 1) % Math.max(1, notes.length - 1)) + 1;
    const indexed = notes.map((note, idx) => ({
        note,
        rank: (idx * step + notes.length) % notes.length
    }));
    indexed.sort((a, b) => a.rank - b.rank || String(a.note.id).localeCompare(String(b.note.id)));
    const ordered = indexed.map((item) => item.note);
    reassignPositionsForNotes(ordered);
    return ordered;
}

function setShuffleBoardMode() {
    if (isAccountLocked()) return;
    playSfx('click');
    document.getElementById('shuffleBtn')?.classList.add('is-active');
    document.getElementById('collageBtn')?.classList.remove('is-active');
    appState.shuffleCycle = (Number(appState.shuffleCycle) || 0) + 1;
    appState.notes = getOrganizedShuffleOrder(appState.notes, appState.shuffleCycle);
    saveState();
}

function applyNoteFontStyle(styleName) {
    const allowed = ['standard', 'typewriter', 'stencil', 'serif'];
    const chosen = allowed.includes(styleName) ? styleName : 'standard';
    appState.noteFontStyle = chosen;
    document.body.classList.remove('font-typewriter', 'font-stencil', 'font-serif');
    if (chosen !== 'standard') {
        document.body.classList.add(`font-${chosen}`);
    }
    ['typewriter', 'stencil', 'serif'].forEach((fontKey) => {
        const btn = document.getElementById(`${fontKey}Btn`);
        if (btn) btn.classList.toggle('is-font-active', chosen === fontKey);
    });
}

function setNoteFontStyle(styleName) {
    if (isAccountLocked()) return;
    playSfx('click');
    applyNoteFontStyle(styleName);
    saveState();
}

function toggleSOSInstructions() {
    playSfx('click');
    document.getElementById('sosInstructions')?.classList.toggle('hidden');
}

function renderFinnThread() {
    const box = document.getElementById('aiResponseBox');
    if (!box) return;
    if (!finnConversation.length && !finnRequestInFlight) {
        box.classList.add('hidden');
        box.style.display = 'none';
        box.innerHTML = '';
        return;
    }
    box.classList.remove('hidden');
    box.style.display = 'flex';
    box.style.flexDirection = 'column';
    box.style.gap = '8px';

    const items = finnConversation.map((msg) => {
        const isFinn = msg.role === 'assistant';
        const align = isFinn ? 'flex-start' : 'flex-end';
        const bg = isFinn ? 'rgba(0, 245, 212, 0.12)' : 'rgba(255, 255, 255, 0.12)';
        const border = isFinn ? '1px solid rgba(0, 245, 212, 0.35)' : '1px solid rgba(255, 255, 255, 0.15)';
        const label = isFinn ? 'Lifeguard Finn' : `${escapeHtml(appState.userName || 'You')}`;
        return `<div style="align-self:${align}; max-width:92%; background:${bg}; border:${border}; padding:8px 10px; border-radius:8px; white-space:pre-wrap;">
            <div style="font-size:0.72rem; font-weight:700; opacity:0.8; margin-bottom:2px;">${label}</div>
            <div>${escapeHtml(msg.content)}</div>
        </div>`;
    });

    if (finnRequestInFlight) {
        items.push(`<div style="align-self:flex-start; max-width:92%; background:rgba(0, 245, 212, 0.08); border:1px dashed rgba(0, 245, 212, 0.35); padding:8px 10px; border-radius:8px; font-style:italic;">
            Lifeguard Finn is thinking (${escapeHtml(OLLAMA_MODEL)})...
        </div>`);
    }

    box.innerHTML = items.join('');
    box.scrollTop = box.scrollHeight;
}

function resetFinnChat() {
    if (isAccountLocked()) return;
    playSfx('click');
    finnConversation = [];
    finnRequestInFlight = false;
    renderFinnThread();
}

async function runAiQuery() {
    if (isAccountLocked() || finnRequestInFlight) return;
    playSfx('chime');

    const input = document.getElementById('aiPromptInput');
    const btn = document.getElementById('consultFinnBtn');
    const q = (input?.value || '').trim();

    if (!q) {
        finnConversation.push({
            role: 'assistant',
            content: 'Tell me straight what is hitting you right now—trigger, urge strength from 1 to 10, and what is around you—so we can work through it.'
        });
        renderFinnThread();
        return;
    }

    finnConversation.push({ role: 'user', content: q });
    if (input) input.value = '';
    finnRequestInFlight = true;
    if (btn) btn.disabled = true;
    renderFinnThread();

    try {
        const res = await fetch(OLLAMA_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: OLLAMA_MODEL,
                stream: false,
                messages: [
                    { role: 'system', content: FINN_SYSTEM_PROMPT },
                    ...finnConversation
                ]
            })
        });

        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        const replyText = (data?.message?.content || '').trim() || 'No response text returned by Ollama.';
        finnConversation.push({ role: 'assistant', content: replyText });
    } catch (err) {
        finnConversation.push({
            role: 'assistant',
            content: `Could not reach Ollama at ${OLLAMA_URL} (${err.message}). While outside on mobile, use the Rip Current SOS steps and Tidal Breathwork pacer, or connect to your Ollama host when back.`
        });
    } finally {
        finnRequestInFlight = false;
        if (btn) btn.disabled = false;
        renderFinnThread();
    }
}

function handleAiKey(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        runAiQuery();
    }
}

function rotateProverb() {
    if (isAccountLocked()) return;
    playSfx('click');
    appState.proverbIndex = (appState.proverbIndex + 1) % PROVERBS.length;
    saveState();
}

function toggleBreathwork() {
    if (isAccountLocked()) return;
    playSfx('click');
    const btn = document.getElementById('breathToggleBtn');
    const orb = document.getElementById('breathOrb');
    const label = document.getElementById('breathLabel');
    if (breathRunning) {
        breathRunning = false;
        clearTimeout(breathTimer);
        if (btn) btn.textContent = 'Start Tidal Pacer';
        if (label) label.textContent = 'Ready';
        if (orb) orb.style.transform = 'scale(1)';
        return;
    }
    breathRunning = true;
    if (btn) btn.textContent = 'Stop Tidal Pacer';
    const phases = [
        { text: 'Inhale (4s)', scale: 1.45, ms: 4000 },
        { text: 'Hold (7s)', scale: 1.45, ms: 7000 },
        { text: 'Exhale (8s)', scale: 1.0, ms: 8000 }
    ];
    let idx = 0;
    const runStep = () => {
        if (!breathRunning) return;
        const p = phases[idx % phases.length];
        if (label) label.textContent = p.text;
        if (orb) orb.style.transform = `scale(${p.scale})`;
        idx += 1;
        breathTimer = setTimeout(runStep, p.ms);
    };
    runStep();
}

function switchLockerTab(tab) {
    if (isAccountLocked()) return;
    const views = {
        hub: 'lockerHubView',
        baitshop: 'lockerBaitshopView',
        aquarium: 'lockerAquariumView',
        locker: 'lockerBoxView',
        trophies: 'lockerTrophiesView',
        boredbreakers: 'lockerBoredbreakersView'
    };
    Object.entries(views).forEach(([key, id]) => {
        document.getElementById(id)?.classList.toggle('hidden', key !== tab);
        const btn = document.getElementById(`tab${key.charAt(0).toUpperCase() + key.slice(1)}Btn`);
        if (btn) btn.className = key === tab ? 'action-btn primary flex-one' : 'action-btn secondary flex-one';
    });
}

function buyOrEquipBoard(id) {
    if (isAccountLocked()) return;
    const item = BOARDS.find((b) => b.id === id);
    if (!item) return;
    if (appState.ownedBoards.includes(id)) {
        appState.equippedBoard = id;
    } else if (appState.shells >= item.cost) {
        appState.shells -= item.cost;
        appState.ownedBoards.push(id);
        appState.equippedBoard = id;
    }
    saveState();
}

function buyOrEquipLure(id) {
    if (isAccountLocked()) return;
    const item = LURES.find((l) => l.id === id);
    if (!item) return;
    if (appState.ownedLures.includes(id)) {
        appState.equippedLure = id;
    } else if (appState.shells >= item.cost) {
        appState.shells -= item.cost;
        appState.ownedLures.push(id);
        appState.equippedLure = id;
    }
    saveState();
}

function askQueryCorner() {
    if (isAccountLocked()) return;
    const q = (document.getElementById('queryCornerInput')?.value || '').trim();
    const out = document.getElementById('queryCornerAnswer');
    if (!out) return;
    if (!q) {
        out.textContent = 'Ask a yes/no question first.';
        return;
    }
    const answers = ['Yes — ride the wave.', 'Not right now — hold steady.', 'Maybe — let the tide settle.'];
    out.textContent = answers[Math.floor(Math.random() * answers.length)];
}

function startSimonGame() {
    if (isAccountLocked()) return;
    simonSeq = [Math.floor(Math.random() * 4), Math.floor(Math.random() * 4)];
    simonUserIdx = 0;
    const status = document.getElementById('simonStatus');
    const names = ['Red', 'Blue', 'Green', 'Yellow'];
    if (status) status.textContent = `Pattern: ${simonSeq.map((i) => names[i]).join(' -> ')}`;
}

function pressSimonPad(idx) {
    if (isAccountLocked()) return;
    const status = document.getElementById('simonStatus');
    if (!simonSeq.length) {
        if (status) status.textContent = 'Press Start Simon Round first.';
        return;
    }
    if (simonSeq[simonUserIdx] === idx) {
        simonUserIdx += 1;
        if (simonUserIdx === simonSeq.length) {
            simonSeq.push(Math.floor(Math.random() * 4));
            simonUserIdx = 0;
            const names = ['Red', 'Blue', 'Green', 'Yellow'];
            if (status) status.textContent = `Nice! Next pattern: ${simonSeq.map((i) => names[i]).join(' -> ')}`;
        }
    } else {
        simonSeq = [];
        simonUserIdx = 0;
        if (status) status.textContent = 'Missed pad — press Start Simon Round to try again.';
    }
}

function runProfileSearch() {
    if (isAccountLocked()) return;
    const rawInput = (document.getElementById('profileSearchInput')?.value || '').trim();
    const query = (rawInput || 'beta_surfer').toLowerCase();
    const locked = isSwimmerLocked(query);
    const status = document.getElementById('profileSearchStatus');
    const card = document.getElementById('profileResultCard');

    searchedSwimmerCandidate = {
        name: query,
        locked
    };

    document.getElementById('profileResultUsername').textContent = query;
    document.getElementById('profileResultSwimming').textContent = locked ? 'Account Locked' : 'Swimmer';
    document.getElementById('profileResultStartDate').textContent = appState.startDate;
    document.getElementById('profileResultId').textContent = locked ? 'LOCKED' : 'LOCAL-SWIMMER';
    document.getElementById('profileResultActionHint').textContent = locked
        ? 'Account locked — board cannot be viewed'
        : `Click to view ${query}'s BOARD`;

    if (card) {
        card.classList.toggle('is-locked-card', locked);
        card.classList.remove('hidden');
    }
    applyAvatarSlot('searchResultAvatarImg', 'searchResultAvatarFallback', null);
    if (status) {
        status.textContent = locked
            ? `${query} is locked — you cannot view their board.`
            : `Found ${query}. Click the card to open ${query}'s BOARD.`;
    }
}

function handleProfileSearchKey(e) {
    if (e.key === 'Enter') runProfileSearch();
}

function openSearchedProfileCeiling() {
    if (isAccountLocked()) return;
    const candidateName = (
        searchedSwimmerCandidate?.name ||
        document.getElementById('profileResultUsername')?.textContent ||
        'beta_surfer'
    ).trim() || 'beta_surfer';
    const locked = isSwimmerLocked(candidateName);
    const status = document.getElementById('profileSearchStatus');

    if (locked) {
        viewingPreviewSwimmer = null;
        document.getElementById('remoteCeilingBanner')?.classList.add('hidden');
        if (status) {
            status.textContent = `${candidateName}'s account is locked — board access blocked.`;
        }
        renderUI();
        return;
    }

    playSfx('chime');
    viewingPreviewSwimmer = {
        name: candidateName,
        notes: buildSwimmerPreviewNotes(candidateName)
    };
    const banner = document.getElementById('remoteCeilingBanner');
    const title = document.getElementById('remoteCeilingTitle');
    if (title) title.textContent = `Viewing ${candidateName}'s BOARD`;
    if (banner) banner.classList.remove('hidden');
    renderUI();
    document.getElementById('boardSectionTitle')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function exitRemoteCeiling() {
    viewingPreviewSwimmer = null;
    document.getElementById('remoteCeilingBanner')?.classList.add('hidden');
    renderUI();
}

function updateClocks() {
    const now = new Date();
    const localEl = document.getElementById('liveDigitalClock');
    const midEl = document.getElementById('midnightCountdownTimer');
    if (localEl) localEl.textContent = now.toTimeString().slice(0, 8);
    if (midEl) {
        const secLeft = Math.max(0, 86400 - (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()));
        const h = String(Math.floor(secLeft / 3600)).padStart(2, '0');
        const m = String(Math.floor((secLeft % 3600) / 60)).padStart(2, '0');
        const s = String(secLeft % 60).padStart(2, '0');
        midEl.textContent = `${h}:${m}:${s}`;
    }
    applyCeilingColor(getActiveCeilingColor());
}

function normalizeLoadedState() {
    delete appState.profiles;
    delete appState.lyrics;
    delete appState.resetWebhookUrl;
    delete appState.recoveryEmail;
    delete appState.resetTokenHash;
    delete appState.resetTokenExpiresAt;
    appState.passwordHash = typeof appState.passwordHash === 'string' && appState.passwordHash
        ? appState.passwordHash
        : null;
    appState.passwordSalt = typeof appState.passwordSalt === 'string' && appState.passwordSalt
        ? appState.passwordSalt
        : null;
    appState.accountLocked = Boolean(appState.accountLocked && appState.passwordHash && appState.passwordSalt);
    if (!appState.profilePicture) appState.profilePicture = null;
    if (!appState.userCeilingColors || typeof appState.userCeilingColors !== 'object') {
        appState.userCeilingColors = {};
    }
    if (typeof appState.ceilingColor !== 'string') appState.ceilingColor = DEFAULT_CEILING_COLOR;
    if (!appState.stickyBoardColor) appState.stickyBoardColor = DEFAULT_STICKY_BOARD_COLOR;
    appState.collagePatternIndex = Number(appState.collagePatternIndex) || 0;
    appState.shuffleCycle = Number(appState.shuffleCycle) || 0;
    if (typeof appState.noteFontStyle !== 'string') appState.noteFontStyle = 'standard';
    if (!appState.dailyPledge || typeof appState.dailyPledge !== 'object') {
        appState.dailyPledge = {
            lastPledgeDate: null,
            lastPledgeNote: '',
            lastDebriefDate: null,
            lastDebriefNote: ''
        };
    }
    if (!Array.isArray(appState.chopLogs)) {
        appState.chopLogs = [];
    }
    if (!appState.deckSavings || typeof appState.deckSavings !== 'object') {
        appState.deckSavings = {
            dailyMoney: 0,
            dailyHours: 0,
            customUnit: 'Setbacks Avoided',
            dailyCustom: 0
        };
    }
    if (!Array.isArray(appState.notes)) {
        appState.notes = [];
    } else {
        appState.notes = appState.notes
            .filter((n) => n && typeof n === 'object')
            .map((n, idx) => {
                const fallbackPos = computeDefaultNotePosition(idx);
                const z = Number(n.zIndex) || (10 + idx);
                if (z > nextZIndex) nextZIndex = z;
                return {
                    ...n,
                    x: typeof n.x === 'number' && !Number.isNaN(n.x) ? n.x : fallbackPos.x,
                    y: typeof n.y === 'number' && !Number.isNaN(n.y) ? n.y : fallbackPos.y,
                    zIndex: z
                };
            });
    }
    if (!Array.isArray(appState.communityPosts)) {
        appState.communityPosts = DEFAULT_COMMUNITY_POSTS.map((p) => ({ ...p, replies: [...p.replies] }));
    } else {
        appState.communityPosts = appState.communityPosts
            .filter((p) => p && typeof p === 'object')
            .map((p, idx) => ({
                id: p.id || `wave-${idx}-${Date.now()}`,
                author: String(p.author || 'Swimmer'),
                recipient: normalizeRecipientTag(p.recipient),
                tag: String(p.tag || 'Shout-Out'),
                emoji: String(p.emoji || '🌊'),
                color: String(p.color || '#70d6ff'),
                text: String(p.text || ''),
                shakas: Number(p.shakas) || 0,
                createdAt: String(p.createdAt || ''),
                replies: Array.isArray(p.replies)
                    ? p.replies.filter((r) => r && typeof r === 'object').map((r, rIdx) => ({
                        id: r.id || `rep-${rIdx}`,
                        author: String(r.author || 'Swimmer'),
                        text: String(r.text || '')
                    }))
                    : []
            }));
    }
    if (!Array.isArray(appState.ownedBoards) || !appState.ownedBoards.length) appState.ownedBoards = ['wood'];
    if (!Array.isArray(appState.ownedLures) || !appState.ownedLures.length) appState.ownedLures = ['worm'];
}

function loadState() {
    try {
        const raw = window.localStorage.getItem(WAVE_STORAGE_KEY);
        if (raw) {
            const saved = JSON.parse(raw);
            if (saved && typeof saved === 'object') {
                Object.assign(appState, saved);
            }
        }
    } catch (e) {
        console.log('localStorage load error:', e);
    }

    normalizeLoadedState();

    try {
        const savedReef = window.localStorage.getItem(REEF_COLOR_STORAGE_KEY);
        if (savedReef && !appState.reefColor) {
            appState.reefColor = savedReef;
        }
    } catch (e) {
        console.log('Reef color load error:', e);
    }
    if (!appState.reefColor) appState.reefColor = DEFAULT_REEF_COLOR;
    syncCalendarMonthToStartDate();
    try {
        window.localStorage.setItem(WAVE_STORAGE_KEY, JSON.stringify(appState));
    } catch (_) {}
}

function saveState() {
    normalizeLoadedState();
    let persisted = false;
    try {
        window.localStorage.setItem(WAVE_STORAGE_KEY, JSON.stringify(appState));
        persisted = true;
    } catch (e) {
        console.log('localStorage save error:', e);
        const notesWithoutImages = appState.notes.map((n) => ({ ...n, image: null }));
        try {
            window.localStorage.setItem(WAVE_STORAGE_KEY, JSON.stringify({ ...appState, notes: notesWithoutImages }));
            appState.notes = notesWithoutImages;
            persisted = true;
            alert('Storage limit reached for large photos — note text was saved without the photo.');
        } catch (retryErr) {
            console.log('localStorage retry error:', retryErr);
        }
    }
    renderUI();
    return persisted;
}

function updateUserName(val) {
    if (isAccountLocked()) return;
    playSfx('click');
    appState.userName = (val || '').trim() || 'C0DA';
    saveState();
}

function updateStartDate(explicitDate) {
    if (isAccountLocked()) return;
    const input = document.getElementById('startDateInput');
    const chosen = (typeof explicitDate === 'string' && explicitDate) || (input && input.value);
    if (!chosen) return;
    appState.startDate = chosen;
    syncCalendarMonthToStartDate();
    saveState();
}

function computeStreakDays(startDateStr) {
    const parsed = new Date(`${startDateStr}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return 1;
    const diffMs = Date.now() - parsed.getTime();
    return Math.max(1, Math.floor(diffMs / 86400000) + 1);
}

function renderUI() {
    const days = computeStreakDays(appState.startDate);
    syncAllProfileAvatars();
    renderSecurityUI();
    applyReefColor(appState.reefColor);
    applyCeilingColor(getActiveCeilingColor());
    applyStickyBoardColor(appState.stickyBoardColor);
    applyNoteFontStyle(appState.noteFontStyle);
    renderMilestoneCalendar(appState.startDate);
    renderCommunityBoard();

    const activeKey = viewingPreviewSwimmer ? viewingPreviewSwimmer.name : (appState.userName || 'C0DA');
    const boardTitleEl = document.getElementById('boardSectionTitle');
    if (boardTitleEl) boardTitleEl.textContent = formatBoardHeading(activeKey);

    document.getElementById('streakCount').textContent = days;
    document.getElementById('shellCount').textContent = appState.shells;
    document.getElementById('lifeCount').textContent = appState.extraLives;

    const userNameInput = document.getElementById('userNameInput');
    if (userNameInput && document.activeElement !== userNameInput) {
        userNameInput.value = appState.userName || 'C0DA';
    }

    const boardObj = BOARDS.find((b) => b.id === appState.equippedBoard) || BOARDS[0];
    const lureObj = LURES.find((l) => l.id === appState.equippedLure) || LURES[0];
    const creatureObj = CREATURES.slice().reverse().find((c) => days >= c.days) || CREATURES[0];

    document.getElementById('equippedBoardDisplay').textContent = boardObj.icon;
    document.getElementById('equippedLureDisplay').textContent = lureObj.icon;
    document.getElementById('creatureDisplay').textContent = creatureObj.icon;
    document.getElementById('oceanZoneBadge').textContent = creatureObj.zone;
    document.getElementById('creatureStatus').textContent = `Day ${days}: ${creatureObj.name} in ${creatureObj.zone}.`;

    const pct = Math.min(100, Math.round(((days - 1) / 30) * 100));
    document.getElementById('progressPercent').textContent = `${pct}%`;
    document.getElementById('progressBar').style.width = `${pct}%`;

    const proverbIdx = ((Number(appState.proverbIndex) || 0) % PROVERBS.length + PROVERBS.length) % PROVERBS.length;
    document.getElementById('proverbText').textContent = PROVERBS[proverbIdx];

    const sourceNotes = viewingPreviewSwimmer ? viewingPreviewSwimmer.notes : appState.notes;
    const filterText = (document.getElementById('stickySearchInput')?.value || '').trim().toLowerCase();
    const boardEl = document.getElementById('stickyBoard');
    if (boardEl) {
        applyCollagePatternClass(boardEl);
        ensureBoardHeightForNotes(sourceNotes);
        const filtered = sourceNotes.filter(
            (n) => !filterText || (n.text || '').toLowerCase().includes(filterText) || (n.author || '').toLowerCase().includes(filterText)
        );

        boardEl.innerHTML = filtered.length
            ? filtered.map((n, idx) => {
                const pos = (typeof n.x === 'number' && typeof n.y === 'number')
                    ? { x: n.x, y: n.y }
                    : computeDefaultNotePosition(idx);
                const zOrder = Number(n.zIndex) || (10 + idx);
                return `
                <div class="sticky-note" style="background:${n.color || '#ffd166'}; left:${pos.x}px; top:${pos.y}px; z-index:${zOrder};" onpointerdown="onNotePointerDown(event, '${n.id}')">
                    <div class="sticky-header">
                        <span>${n.emoji || '🌟'}</span>
                        <button type="button" class="sticky-delete" onclick="deleteStickyNote('${n.id}', event)">✕</button>
                    </div>
                    <div style="font-size:0.82rem; margin:4px 0; word-break:break-all; overflow-wrap:anywhere;">${escapeHtml(n.text || '')}</div>
                    ${n.image ? `<img src="${n.image}" class="sticky-img" alt="Note photo">` : ''}
                    <div style="font-size:0.68rem; opacity:0.75; margin-top:4px; word-break:break-word; overflow-wrap:anywhere;">— ${escapeHtml(n.author || 'C0DA')}</div>
                </div>
            `;
            }).join('')
            : '<p style="font-size:0.8rem; color:var(--text-muted);">No sticky notes pinned yet.</p>';
    }

    const trophyHtml = TROPHIES.map((t) => {
        const unlocked = days >= t.days;
        return `<div class="trophy-item ${unlocked ? 'unlocked' : ''}"><div class="trophy-icon">${t.icon}</div><div><div class="trophy-title">${t.title}</div><div class="trophy-desc">${t.desc}</div></div></div>`;
    }).join('');
    document.getElementById('trophyGrid').innerHTML = trophyHtml;
    document.getElementById('lockerTrophyGrid').innerHTML = trophyHtml;

    document.getElementById('shopGrid').innerHTML = BOARDS.map((b) => {
        const owned = appState.ownedBoards.includes(b.id);
        const equipped = appState.equippedBoard === b.id;
        const label = equipped ? 'Equipped' : owned ? 'Equip' : `Buy (${b.cost} Shells)`;
        const disabled = equipped || (!owned && appState.shells < b.cost);
        return `<div class="shop-item"><div class="shop-item-icon">${b.icon}</div><div class="shop-item-title">${b.title}</div><div class="shop-item-cost">${b.cost} Shells</div><button type="button" ${disabled ? 'disabled' : ''} onclick="buyOrEquipBoard('${b.id}')">${label}</button></div>`;
    }).join('');

    document.getElementById('tackleShopGrid').innerHTML = LURES.map((l) => {
        const owned = appState.ownedLures.includes(l.id);
        const equipped = appState.equippedLure === l.id;
        const label = equipped ? 'Equipped' : owned ? 'Equip' : `Buy (${l.cost} Shells)`;
        const disabled = equipped || (!owned && appState.shells < l.cost);
        return `<div class="shop-item"><div class="shop-item-icon">${l.icon}</div><div class="shop-item-title">${l.title}</div><div class="shop-item-cost">${l.cost} Shells</div><button type="button" ${disabled ? 'disabled' : ''} onclick="buyOrEquipLure('${l.id}')">${label}</button></div>`;
    }).join('');

    document.getElementById('tackleShowcaseBox').innerHTML = appState.ownedLures.map((id) => {
        const l = LURES.find((item) => item.id === id) || LURES[0];
        return `<button type="button" class="locker-token ${appState.equippedLure === l.id ? 'equipped' : ''}" onclick="buyOrEquipLure('${l.id}')">${l.icon} ${l.title}</button>`;
    }).join('');

    document.getElementById('lockerInventory').innerHTML = appState.ownedBoards.map((id) => {
        const b = BOARDS.find((item) => item.id === id) || BOARDS[0];
        return `<button type="button" class="locker-token ${appState.equippedBoard === b.id ? 'equipped' : ''}" onclick="buyOrEquipBoard('${b.id}')">${b.icon} ${b.title}</button>`;
    }).join('');

    document.getElementById('aquariumCreaturesList').innerHTML = CREATURES.map((c) => {
        const unlocked = days >= c.days;
        return `<div class="shop-item" style="opacity:${unlocked ? 1 : 0.45}"><div class="shop-item-icon">${c.icon}</div><div class="shop-item-title">${c.name}</div><div class="shop-item-cost">Day ${c.days}</div></div>`;
    }).join('');

    syncHeaderBodyOffset();
}

document.addEventListener('pointermove', handleGlobalPointerMove);
document.addEventListener('pointerup', handleGlobalPointerUp);
document.addEventListener('pointercancel', handleGlobalPointerUp);

window.addEventListener('resize', () => {
    syncHeaderBodyOffset();
});

document.addEventListener('pointerdown', async () => {
    if (audioEnabled) {
        if (audioCtx && (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted')) {
            try { await audioCtx.resume(); } catch (_) {}
        }
        const fallbackEl = document.getElementById('fallbackWaveAudio');
        if (fallbackEl && fallbackEl.paused && !oceanNodes) {
            try { await fallbackEl.play(); } catch (_) {}
        }
    }
}, { passive: true });

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeNoteModal();
        closeProfilePicModal();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    loadState();
    renderUI();
    updateClocks();
    const WAVE_STORAGE_KEY = 'vortechs_wave_pfs_v1';
const REEF_COLOR_STORAGE_KEY = 'vortechs_wave_reef_color';
const DEFAULT_REEF_COLOR = '#023e8a';
const DEFAULT_CEILING_COLOR = '';
const DEFAULT_STICKY_BOARD_COLOR = '#023e8a';

const OLLAMA_URL = 'http://localhost:11434/api/chat';
const OLLAMA_MODEL = 'custom_llama:latest';

const FINN_SYSTEM_PROMPT = [
    'You are Lifeguard Finn, a direct, grounded local craving coach inside vorTechS WAVE.',
    'Help users talk through cravings step by step.',
    'Be positive and encouraging about real effort and honesty, but never be a yes-bot or kiss-up.',
    'Push back calmly when someone rationalizes or tries to excuse a craving.',
    'Include factual, plain-spoken downsides and risks of drug use (such as tolerance, rebound anxiety/mood/sleep disruption, impaired judgment, financial/relationship strain, or medical/overdose risk) without lecturing or shaming.',
    'Give concrete, practical next steps to ride out the urge right now.'
].join(' ');

const PROVERBS = [
    '"Low tide isn\'t empty water—it\'s the sea pulling back its breath before the next push."',
    '"Even the slowest ebb still answers the moon; you don\'t have to rush the turn to move."',
    '"A wave breaks on the sand so the next swell can carry the line further in."',
    '"Surface chop can kick up whitecaps all afternoon while the deep water underneath stays still."',
    '"The ocean doesn\'t argue with wind; it absorbs the weight and keeps its depth."',
    '"You don\'t need glass-flat water to stay afloat—you just need enough buoyancy to ride the roll."',
    '"Fight a rip current dead-on and you burn out; angle across the pull and let the water work with you."',
    '"A loose rudder wanders in a straight breeze; a steady hand holds the line when gusts hit."',
    '"Read the set before you paddle out—timing beats brute force every time."',
    '"Every squall looks permanent while rain is hitting your face, right up until the sky clears behind it."',
    '"Batten down the loose gear before the blow hits so you aren\'t fixing latches in the spray."',
    '"Rough water tests your trim, not your worth as a sailor."',
    '"A harbor isn\'t a sign of weakness—it\'s where a hull rests so it can take another crossing."',
    '"Sand shifts under every breaker, but the bedrock under the bay stays put."',
    '"You can\'t control the bar outside the inlet, only how cleanly you line up your entry."',
    '"Salt dries on the skin after the swim, leaving proof you actually got in the water."',
    '"Drift happens quietly when you stop checking your bearings; a quick sight brings you back on line."',
    '"Long crossings are won one stroke at a time, not by staring at the far horizon."',
    '"A groundswell travels hundreds of miles before you ever feel it lift your board."',
    '"Don\'t waste your energy cursing the last set—eyes up for the clean one forming outside."',
    '"When the deck feels soaked and heavy, dump the excess weight and keep your eyes on the heading."'
];

const TROPHIES = [
    { id: 'day1', icon: '🌊', title: 'First Swell', desc: 'Day 1 on the water', days: 1 },
    { id: 'day3', icon: '🐚', title: 'Reef Scout', desc: 'Day 3 milestone', days: 3 },
    { id: 'day7', icon: '🏄', title: 'Tide Rider', desc: 'Day 7 milestone', days: 7 },
    { id: 'day30', icon: '👑', title: 'Ocean Sovereign', desc: 'Day 30 milestone', days: 30 }
];

const BOARDS = [
    { id: 'wood', icon: '🪵', title: 'Classic Plank', cost: 0 },
    { id: 'foam', icon: '🏄‍♂️', title: 'Sunset Foam', cost: 10 },
    { id: 'rocket', icon: '🚀', title: 'Hydro Rocket', cost: 25 }
];

const LURES = [
    { id: 'worm', icon: '🪱', title: 'Sand Worm', cost: 0 },
    { id: 'squid', icon: '🦑', title: 'Neon Squid', cost: 15 },
    { id: 'pearl', icon: '🦪', title: 'Pearl Jig', cost: 30 }
];

const CREATURES = [
    { days: 1, icon: '🐠', name: 'Reef Clownfish', zone: 'Sunlight Zone' },
    { days: 3, icon: '🐢', name: 'Sea Turtle', zone: 'Sunlight Zone' },
    { days: 7, icon: '🐬', name: 'Pacific Dolphin', zone: 'Twilight Zone' },
    { days: 14, icon: '🦈', name: 'Whale Shark', zone: 'Midnight Zone' },
    { days: 30, icon: '🐳', name: 'Deep Leviathan', zone: 'Abyssal Zone' }
];

const COLLAGE_PATTERNS = [
    { key: 'grid', label: 'Grid', stride: 2, offset: 1 },
    { key: 'wave', label: 'Wave', stride: 3, offset: 2 },
    { key: 'masonry', label: 'Masonry', stride: 5, offset: 1 },
    { key: 'offset', label: 'Offset', stride: 4, offset: 3 },
    { key: 'split', label: 'Split', stride: 6, offset: 2 },
    { key: 'cascade', label: 'Cascade', stride: 7, offset: 4 },
    { key: 'mosaic', label: 'Mosaic', stride: 3, offset: 5 }
];

const TIDE_BLUE_PHASES = [
    {
        label: 'Dawn Tide (Rising)',
        gradient: 'linear-gradient(180deg, #00b4d8, #0077b6)',
        hex: '#0096c7'
    },
    {
        label: 'High Tide Swell',
        gradient: 'linear-gradient(180deg, #0096c7, #023e8a)',
        hex: '#0077b6'
    },
    {
        label: 'Dusk Ebb Tide',
        gradient: 'linear-gradient(180deg, #0077b6, #03045e)',
        hex: '#023e8a'
    },
    {
        label: 'Deep Night Tide',
        gradient: 'linear-gradient(180deg, #023e8a, #03045e)',
        hex: '#03045e'
    }
];

const LOCKED_SWIMMER_NAMES = new Set(['beta_surfer', 'beta_surfer1']);

const DEFAULT_COMMUNITY_POSTS = [
    {
        id: 'wave-seed-1',
        author: 'shoreline_kai',
        recipient: '@Everyone',
        tag: 'Check-In',
        emoji: '🌊',
        color: '#70d6ff',
        text: 'Morning tide check-in: water is calm today. Drop a note if you need an anchor or want to share a win.',
        shakas: 3,
        createdAt: '08:15 AM',
        replies: [
            { id: 'rep-1', author: 'reef_maya', text: 'Checking in on Day 6 — staying steady!' }
        ]
    },
    {
        id: 'wave-seed-2',
        author: 'reef_maya',
        recipient: '@C0DA',
        tag: 'Shout-Out',
        emoji: '🤙',
        color: '#06d6a0',
        text: 'Good seeing your board active on vorTechS WAVE. Keep riding one set at a time!',
        shakas: 2,
        createdAt: '09:40 AM',
        replies: []
    }
];

const appState = {
    userName: 'C0DA',
    passwordHash: null,
    passwordSalt: null,
    accountLocked: false,
    startDate: new Date().toISOString().slice(0, 10),
    shells: 15,
    extraLives: 3,
    profilePicture: null,
    reefColor: DEFAULT_REEF_COLOR,
    ceilingColor: DEFAULT_CEILING_COLOR,
    stickyBoardColor: DEFAULT_STICKY_BOARD_COLOR,
    userCeilingColors: {},
    collagePatternIndex: 0,
    shuffleCycle: 0,
    noteFontStyle: 'standard',
    equippedBoard: 'wood',
    ownedBoards: ['wood'],
    equippedLure: 'worm',
    ownedLures: ['worm'],
    notes: [],
    communityPosts: DEFAULT_COMMUNITY_POSTS.map((p) => ({ ...p, replies: [...p.replies] })),
    dailyPledge: {
        lastPledgeDate: null,
        lastPledgeNote: '',
        lastDebriefDate: null,
        lastDebriefNote: ''
    },
    chopLogs: [],
    deckSavings: {
        dailyMoney: 0,
        dailyHours: 0,
        customUnit: 'Setbacks Avoided',
        dailyCustom: 0
    },
    proverbIndex: 0
};

let activeMainTab = 'mytide';
let communityFilterMode = 'all';
let calendarViewDate = new Date();
let finnConversation = [];
let finnRequestInFlight = false;
let pendingNoteImage = null;
let isVisitorMode = false;
let viewingPreviewSwimmer = null;
let searchedSwimmerCandidate = null;
let audioEnabled = false;
let audioVolume = 0.65;
let audioCtx = null;
let oceanNodes = null;
let fallbackWaveUrl = null;
let breathTimer = null;
let breathRunning = false;
let simonSeq = [];
let simonUserIdx = 0;
let collageMixNonce = 0;
let nextZIndex = 10;
let activeDrag = null;
let authStatusMessage = 'Unlocked.';

function todayIsoDate() {
    return new Date().toISOString().slice(0, 10);
}

function logTidePledge(noteText = '', postToWaveBoard = false) {
    if (isAccountLocked()) return;
    playSfx('chime');
    const cleanNote = String(noteText || '').trim() || 'Setting my course for the next 24 hours on the water.';
    const today = todayIsoDate();
    appState.dailyPledge.lastPledgeDate = today;
    appState.dailyPledge.lastPledgeNote = cleanNote;

    if (postToWaveBoard) {
        appState.communityPosts.unshift({
            id: `wave-${Date.now()}`,
            author: (appState.userName || 'C0DA').trim() || 'C0DA',
            recipient: '@Everyone',
            tag: 'Tide Pledge',
            emoji: '⚓',
            color: '#06d6a0',
            text: `Course Set (${today}): ${cleanNote}`,
            shakas: 0,
            createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            replies: []
        });
    }
    saveState();
}

function logEveningDebrief(debriefText = '', postToWaveBoard = false) {
    if (isAccountLocked()) return;
    playSfx('chime');
    const cleanText = String(debriefText || '').trim() || 'Reviewed today\'s swell and held my heading.';
    const today = todayIsoDate();
    appState.dailyPledge.lastDebriefDate = today;
    appState.dailyPledge.lastDebriefNote = cleanText;

    if (postToWaveBoard) {
        appState.communityPosts.unshift({
            id: `wave-${Date.now()}`,
            author: (appState.userName || 'C0DA').trim() || 'C0DA',
            recipient: '@Everyone',
            tag: 'Evening Debrief',
            emoji: '🌊',
            color: '#70d6ff',
            text: `Evening Debrief (${today}): ${cleanText}`,
            shakas: 0,
            createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            replies: []
        });
    }
    saveState();
}

function logChopTrigger(triggerName, intensity = 5, copingMove = '', postToWaveBoard = false) {
    if (isAccountLocked()) return;
    playSfx('click');
    const cleanTrigger = String(triggerName || '').trim() || 'Sudden chop';
    const clampedIntensity = Math.max(1, Math.min(10, Number(intensity) || 5));
    const cleanCoping = String(copingMove || '').trim() || 'Tidal breathwork + stepped back';
    const entry = {
        id: `chop-${Date.now()}`,
        at: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        trigger: cleanTrigger,
        intensity: clampedIntensity,
        coping: cleanCoping
    };
    appState.chopLogs.unshift(entry);
    if (appState.chopLogs.length > 40) {
        appState.chopLogs.length = 40;
    }

    if (postToWaveBoard) {
        appState.communityPosts.unshift({
            id: `wave-${Date.now()}`,
            author: (appState.userName || 'C0DA').trim() || 'C0DA',
            recipient: '@Everyone',
            tag: 'Chop Log',
            emoji: '🏄',
            color: '#ffd166',
            text: `Chop check (${clampedIntensity}/10) — Trigger: ${cleanTrigger}. Move used: ${cleanCoping}.`,
            shakas: 0,
            createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            replies: []
        });
    }
    saveState();
}

function updateDeckSavingsConfig({ dailyMoney, dailyHours, customUnit, dailyCustom } = {}) {
    if (isAccountLocked()) return;
    if (dailyMoney !== undefined) appState.deckSavings.dailyMoney = Math.max(0, Number(dailyMoney) || 0);
    if (dailyHours !== undefined) appState.deckSavings.dailyHours = Math.max(0, Number(dailyHours) || 0);
    if (customUnit !== undefined && String(customUnit).trim()) {
        appState.deckSavings.customUnit = String(customUnit).trim();
    }
    if (dailyCustom !== undefined) appState.deckSavings.dailyCustom = Math.max(0, Number(dailyCustom) || 0);
    saveState();
}

function computeDeckSavings(daysCount = computeStreakDays(appState.startDate)) {
    const safeDays = Math.max(1, Number(daysCount) || 1);
    const cfg = appState.deckSavings || {};
    return {
        moneySaved: Number(((Number(cfg.dailyMoney) || 0) * safeDays).toFixed(2)),
        hoursSaved: Number(((Number(cfg.dailyHours) || 0) * safeDays).toFixed(1)),
        customUnit: cfg.customUnit || 'Setbacks Avoided',
        customSaved: Number(((Number(cfg.dailyCustom) || 0) * safeDays).toFixed(1))
    };
}

function syncHeaderBodyOffset() {
    const headerEl = document.getElementById('appCeiling');
    if (!headerEl) return;
    const h = Math.ceil(headerEl.getBoundingClientRect().height);
    if (h > 0) {
        document.body.style.paddingTop = `${h + 12}px`;
    }
}

function switchMainTab(tabName) {
    if (isAccountLocked()) return;
    playSfx('click');
    activeMainTab = tabName === 'waveboard' ? 'waveboard' : 'mytide';

    const myTideEl = document.getElementById('myTideView');
    const waveBoardEl = document.getElementById('waveBoardView');
    const myTideBtn = document.getElementById('navMyTideBtn');
    const waveBoardBtn = document.getElementById('navWaveBoardBtn');

    if (myTideEl) myTideEl.classList.toggle('hidden', activeMainTab !== 'mytide');
    if (waveBoardEl) waveBoardEl.classList.toggle('hidden', activeMainTab !== 'waveboard');
    if (myTideBtn) myTideBtn.classList.toggle('is-active', activeMainTab === 'mytide');
    if (waveBoardBtn) waveBoardBtn.classList.toggle('is-active', activeMainTab === 'waveboard');

    if (activeMainTab === 'waveboard') {
        renderCommunityBoard();
    } else {
        renderUI();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function isSwimmerLocked(name) {
    const clean = String(name || '').trim().toLowerCase();
    return LOCKED_SWIMMER_NAMES.has(clean) || clean.includes('locked');
}

function buildSwimmerPreviewNotes(swimmerName) {
    const clean = String(swimmerName || 'beta_surfer').trim() || 'beta_surfer';
    return [
        {
            id: `preview-${clean}-1`,
            text: 'Clean morning session at dawn tide. Kept my head up when the set got choppy.',
            author: clean,
            emoji: '🏄',
            color: '#ffd166',
            image: null,
            x: 14,
            y: 14,
            zIndex: 11,
            createdAt: 'Board'
        },
        {
            id: `preview-${clean}-2`,
            text: 'Stepped back from noise for 20 minutes and let the swell pass.',
            author: clean,
            emoji: '🌊',
            color: '#06d6a0',
            image: null,
            x: 212,
            y: 14,
            zIndex: 12,
            createdAt: 'Board'
        }
    ];
}

function isAccountLocked() {
    return Boolean(appState.accountLocked && appState.passwordHash && appState.passwordSalt);
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatBoardHeading(userName) {
    const cleanName = (String(userName || '').trim()) || 'C0DA';
    return `${cleanName}'s BOARD`;
}

function simpleHashHex(text) {
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    const s = String(text || '');
    for (let i = 0; i < s.length; i += 1) {
        const code = s.charCodeAt(i);
        h1 ^= code;
        h1 = Math.imul(h1, 0x01000193);
        h2 ^= (code + i * 31);
        h2 = Math.imul(h2, 0x85ebca6b);
    }
    return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

async function deriveHash(secret, salt) {
    const cleanSecret = String(secret || '');
    const cleanSalt = String(salt || 'wave-salt');
    if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
        try {
            const enc = new TextEncoder();
            const keyMaterial = await window.crypto.subtle.importKey(
                'raw',
                enc.encode(cleanSecret),
                { name: 'PBKDF2' },
                false,
                ['deriveBits']
            );
            const bits = await window.crypto.subtle.deriveBits(
                {
                    name: 'PBKDF2',
                    salt: enc.encode(cleanSalt),
                    iterations: 25000,
                    hash: 'SHA-256'
                },
                keyMaterial,
                256
            );
            return Array.from(new Uint8Array(bits)).map((b) => b.toString(16).padStart(2, '0')).join('');
        } catch (_) {}
    }
    return simpleHashHex(`${cleanSalt}:${cleanSecret}`);
}

async function saveAccountPassword() {
    const input = document.getElementById('newPasswordInput');
    const pwd = String(input?.value || '');
    if (pwd.length < 4) {
        authStatusMessage = 'Password must be at least 4 characters.';
        renderSecurityUI();
        return;
    }
    const salt = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const hash = await deriveHash(pwd, salt);
    appState.passwordSalt = salt;
    appState.passwordHash = hash;
    if (input) input.value = '';
    authStatusMessage = 'Password saved locally. Click Lock Account to lock screen.';
    saveState();
}

function handleNewPasswordKey(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        saveAccountPassword();
    }
}

function toggleAccountLock() {
    playSfx('click');
    if (!isAccountLocked()) {
        if (!appState.passwordHash || !appState.passwordSalt) {
            appState.accountLocked = false;
            authStatusMessage = 'Set a password (4+ chars) first, then click Lock Account.';
            if (activeMainTab !== 'mytide') {
                switchMainTab('mytide');
            }
            renderSecurityUI();
            const pwdInput = document.getElementById('newPasswordInput');
            pwdInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            pwdInput?.focus();
            return;
        }
        activeDrag = null;
        appState.accountLocked = true;
        authStatusMessage = 'Screen locked.';
        saveState();
        setTimeout(() => {
            document.getElementById('lockScreenPasswordInput')?.focus();
        }, 40);
    } else {
        document.getElementById('accountLockScreen')?.classList.remove('hidden');
        document.getElementById('lockScreenPasswordInput')?.focus();
    }
}

async function unlockAccountWithPassword() {
    const input = document.getElementById('lockScreenPasswordInput');
    const statusEl = document.getElementById('lockScreenStatus');
    const pwd = String(input?.value || '');

    if (!appState.passwordHash || !appState.passwordSalt) {
        appState.accountLocked = false;
        authStatusMessage = 'No password is set on this account.';
        renderSecurityUI();
        if (statusEl) {
            statusEl.textContent = 'No password set. Set a password first.';
        }
        return;
    }

    const candidateHash = await deriveHash(pwd, appState.passwordSalt);
    if (candidateHash === appState.passwordHash) {
        appState.accountLocked = false;
        if (input) input.value = '';
        if (statusEl) statusEl.textContent = '';
        authStatusMessage = 'Unlocked.';
        saveState();
    } else if (statusEl) {
        statusEl.textContent = 'Incorrect password.';
    }
}

function handleLockScreenKey(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        unlockAccountWithPassword();
    }
}

function renderSecurityUI() {
    const hasPwd = Boolean(appState.passwordHash && appState.passwordSalt);
    const locked = isAccountLocked();

    const lockBtn = document.getElementById('lockToggleBtn');
    if (lockBtn) {
        lockBtn.textContent = locked ? 'Locked' : 'Lock';
        lockBtn.classList.toggle('active-lock', locked);
        lockBtn.classList.toggle('secondary', !locked);
    }

    const badge = document.getElementById('accountSecurityBadge');
    if (badge) {
        badge.textContent = `Password: ${hasPwd ? 'Set' : 'Not Set'} | Screen: ${locked ? 'Locked' : 'Unlocked'}`;
    }

    const statusEl = document.getElementById('authStatusText');
    if (statusEl) {
        statusEl.textContent = authStatusMessage;
    }

    const lockScreen = document.getElementById('accountLockScreen');
    if (lockScreen) {
        lockScreen.classList.toggle('hidden', !locked);
    }

    const lockStatus = document.getElementById('lockScreenStatus');
    if (lockStatus && locked) {
        lockStatus.textContent = authStatusMessage;
    }
}

function getCurrentTidePhase(now = new Date()) {
    const hour = now.getHours();
    if (hour >= 5 && hour < 11) return TIDE_BLUE_PHASES[0];
    if (hour >= 11 && hour < 17) return TIDE_BLUE_PHASES[1];
    if (hour >= 17 && hour < 21) return TIDE_BLUE_PHASES[2];
    return TIDE_BLUE_PHASES[3];
}

function updateTidePhaseBadge() {
    const badge = document.getElementById('timePhaseLabel');
    const phase = getCurrentTidePhase();
    if (badge) badge.textContent = phase.label;
}

function buildWaveWavBlobUrl(seconds = 6, sampleRate = 22050) {
    const numSamples = seconds * sampleRate;
    const dataBytes = numSamples * 2;
    const buffer = new ArrayBuffer(44 + dataBytes);
    const view = new DataView(buffer);

    const writeStr = (offset, s) => {
        for (let i = 0; i < s.length; i += 1) view.setUint8(offset + i, s.charCodeAt(i));
    };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + dataBytes, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, dataBytes, true);

    let lp = 0;
    for (let i = 0; i < numSamples; i += 1) {
        const t = i / sampleRate;
        const swell = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.16 * t);
        const white = Math.random() * 2 - 1;
        lp = (lp + (0.04 + 0.14 * swell) * white) / (1.04 + 0.14 * swell);
        const sample = Math.max(-1, Math.min(1, lp * 4.5 * (0.35 + 0.65 * swell)));
        view.setInt16(44 + i * 2, sample * 32767, true);
    }

    return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

async function startFallbackWaveElement() {
    const el = document.getElementById('fallbackWaveAudio');
    if (!el) return false;
    try {
        if (!fallbackWaveUrl) {
            fallbackWaveUrl = buildWaveWavBlobUrl(6, 22050);
        }
        if (el.src !== fallbackWaveUrl) {
            el.src = fallbackWaveUrl;
        }
        el.muted = false;
        el.volume = Math.max(0, Math.min(1, audioVolume));
        await el.play();
        return true;
    } catch (_) {
        return false;
    }
}

function stopFallbackWaveElement() {
    const el = document.getElementById('fallbackWaveAudio');
    if (!el) return;
    try {
        el.pause();
    } catch (_) {}
}

async function ensureAudioContext() {
    try {
        if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return null;
            audioCtx = new Ctx();
        }
        if (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted') {
            await audioCtx.resume();
        }
        return audioCtx;
    } catch (_) {
        return null;
    }
}

function computeWaveGainValue() {
    return audioVolume <= 0.001 ? 0 : Math.min(0.95, audioVolume * 0.85);
}

async function startOceanAmbience() {
    const ctx = await ensureAudioContext();
    if (ctx && ctx.state === 'running') {
        stopFallbackWaveElement();
        if (oceanNodes) {
            oceanNodes.masterWaveGain.gain.setTargetAtTime(computeWaveGainValue(), ctx.currentTime, 0.05);
            return;
        }
        try {
            const bufferSize = ctx.sampleRate * 5;
            const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = noiseBuffer.getChannelData(0);
            let lastOut = 0;
            for (let i = 0; i < bufferSize; i += 1) {
                const white = Math.random() * 2 - 1;
                data[i] = (lastOut + 0.04 * white) / 1.04;
                lastOut = data[i];
                data[i] *= 3.8;
            }

            const noiseSource = ctx.createBufferSource();
            noiseSource.buffer = noiseBuffer;
            noiseSource.loop = true;

            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 720;
            filter.Q.value = 0.5;

            const lfo = ctx.createOscillator();
            lfo.type = 'sine';
            lfo.frequency.value = 0.16;

            const lfoGain = ctx.createGain();
            lfoGain.gain.value = 340;

            const masterWaveGain = ctx.createGain();
            masterWaveGain.gain.setValueAtTime(computeWaveGainValue(), ctx.currentTime);

            lfo.connect(lfoGain);
            lfoGain.connect(filter.frequency);
            noiseSource.connect(filter);
            filter.connect(masterWaveGain);
            masterWaveGain.connect(ctx.destination);

            noiseSource.start();
            lfo.start();

            oceanNodes = { noiseSource, lfo, masterWaveGain };
            return;
        } catch (_) {}
    }

    await startFallbackWaveElement();
}

function stopOceanAmbience() {
    stopFallbackWaveElement();
    if (oceanNodes) {
        try {
            oceanNodes.noiseSource.stop();
            oceanNodes.lfo.stop();
            oceanNodes.noiseSource.disconnect();
            oceanNodes.lfo.disconnect();
            oceanNodes.masterWaveGain.disconnect();
        } catch (_) {}
        oceanNodes = null;
    }
}

function playSfx(type) {
    if (!audioEnabled || !audioCtx || audioCtx.state !== 'running') return;
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type === 'chime' ? 'sine' : 'triangle';
        osc.frequency.value = type === 'chime' ? 587.33 : 440;
        gain.gain.value = Math.max(0.01, audioVolume * 0.08);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.08);
    } catch (_) {}
}

async function toggleAudio() {
    audioEnabled = !audioEnabled;
    const btn = document.getElementById('audioToggleBtn');
    if (btn) btn.textContent = audioEnabled ? 'Audio: On' : 'Audio: Off';
    if (audioEnabled) {
        await startOceanAmbience();
    } else {
        stopOceanAmbience();
    }
}

function updateVolume(val) {
    const parsed = parseFloat(val);
    audioVolume = Number.isNaN(parsed) ? 0.65 : parsed;
    if (oceanNodes && oceanNodes.masterWaveGain && audioCtx) {
        oceanNodes.masterWaveGain.gain.setTargetAtTime(computeWaveGainValue(), audioCtx.currentTime, 0.05);
    }
    const fallbackEl = document.getElementById('fallbackWaveAudio');
    if (fallbackEl) {
        fallbackEl.volume = Math.max(0, Math.min(1, audioVolume));
    }
}

function toggleICE() {
    playSfx('click');
    const drawer = document.getElementById('iceDrawer');
    if (drawer) drawer.classList.toggle('hidden');
    syncHeaderBodyOffset();
}

function toggleVisitorMode() {
    if (isAccountLocked()) return;
    playSfx('click');
    if (activeMainTab !== 'mytide') {
        switchMainTab('mytide');
    }
    isVisitorMode = !isVisitorMode;
    const section = document.getElementById('swimmerSearchSection');
    const btn = document.getElementById('visitorToggleBtn');
    if (section) {
        section.classList.toggle('hidden', !isVisitorMode);
        section.classList.toggle('is-swimming-visible', isVisitorMode);
    }
    if (btn) {
        btn.textContent = isVisitorMode ? 'My Tide' : 'Swimming';
    }
    if (!isVisitorMode && viewingPreviewSwimmer) {
        exitRemoteCeiling();
    }
}

function applyAvatarSlot(imgId, fallbackId, src) {
    const imgEl = document.getElementById(imgId);
    const fallbackEl = document.getElementById(fallbackId);
    if (!imgEl || !fallbackEl) return;

    if (src) {
        imgEl.src = src;
        imgEl.classList.remove('hidden');
        fallbackEl.classList.add('hidden');
    } else {
        imgEl.removeAttribute('src');
        imgEl.classList.add('hidden');
        fallbackEl.classList.remove('hidden');
    }
}

function syncAllProfileAvatars() {
    const pic = appState.profilePicture || null;
    applyAvatarSlot('cardAvatarImg', 'cardAvatarFallback', pic);
    applyAvatarSlot('headerAvatarImg', 'headerAvatarFallback', pic);
}

function openProfilePicModal(event, source = 'self') {
    if (isAccountLocked()) return;
    if (event) event.stopPropagation();
    playSfx('chime');
    const overlay = document.getElementById('profilePicModalOverlay');
    const nameEl = document.getElementById('expandedProfileName');
    const imgEl = document.getElementById('expandedProfilePicImg');
    const fallbackEl = document.getElementById('expandedProfilePicFallback');
    const captionEl = document.getElementById('expandedProfileCaption');
    if (!overlay || !imgEl || !fallbackEl) return;

    const isSearch = source === 'search';
    const displayName = isSearch
        ? (document.getElementById('profileResultUsername')?.textContent || 'Swimmer')
        : (appState.userName || 'C0DA');
    const picSrc = isSearch
        ? (document.getElementById('searchResultAvatarImg')?.getAttribute('src') || null)
        : (appState.profilePicture || null);

    if (nameEl) nameEl.textContent = displayName;

    if (picSrc) {
        imgEl.src = picSrc;
        imgEl.classList.remove('hidden');
        fallbackEl.classList.add('hidden');
    } else {
        imgEl.removeAttribute('src');
        imgEl.classList.add('hidden');
        fallbackEl.classList.remove('hidden');
    }

    if (captionEl) {
        captionEl.textContent = picSrc
            ? `Expanded Profile Picture • ${displayName}`
            : `Default Surfer Avatar • ${displayName}`;
    }

    overlay.classList.remove('hidden');
}

function closeProfilePicModal(event) {
    if (event && event.target !== document.getElementById('profilePicModalOverlay')) return;
    document.getElementById('profilePicModalOverlay')?.classList.add('hidden');
}

function applyReefColor(color) {
    const chosen = color || DEFAULT_REEF_COLOR;
    document.documentElement.style.setProperty('--reef-bg', chosen);
    const reefEl = document.getElementById('reefWindow');
    if (reefEl) {
        reefEl.style.background = chosen;
    }
    const picker = document.getElementById('reefColorPicker');
    if (picker && /^#[0-9a-fA-F]{6}$/.test(chosen)) {
        picker.value = chosen;
    }
}

function setReefColor(color) {
    if (isAccountLocked() || !color) return;
    appState.reefColor = color;
    applyReefColor(color);
    try {
        window.localStorage.setItem(REEF_COLOR_STORAGE_KEY, color);
    } catch (e) {
        console.log('Reef color save error:', e);
    }
    saveState();
}

function applyStickyBoardColor(color) {
    const chosen = color || DEFAULT_STICKY_BOARD_COLOR;
    const boardEl = document.getElementById('stickyBoard');
    if (boardEl) {
        boardEl.style.backgroundImage = 'none';
        boardEl.style.backgroundColor = chosen;
        boardEl.style.background = chosen;
    }
    const picker = document.getElementById('stickyBoardColorPicker');
    if (picker && /^#[0-9a-fA-F]{6}$/.test(chosen)) {
        picker.value = chosen;
    }
}

function setStickyBoardColor(color) {
    if (isAccountLocked() || !color) return;
    appState.stickyBoardColor = color;
    applyStickyBoardColor(color);
    saveState();
}

function getUserCeilingMap() {
    if (!appState.userCeilingColors || typeof appState.userCeilingColors !== 'object') {
        appState.userCeilingColors = {};
    }
    return appState.userCeilingColors;
}

function getActiveCeilingColor() {
    const userKey = (appState.userName || 'C0DA').trim() || 'C0DA';
    const map = getUserCeilingMap();
    return map[userKey] || appState.ceilingColor || '';
}

function applyCeilingColor(color) {
    const tidePhase = getCurrentTidePhase();
    const ceilingEl = document.getElementById('appCeiling');
    const picker = document.getElementById('ceilingColorPicker');

    if (color && /^#[0-9a-fA-F]{6}$/.test(color)) {
        document.documentElement.style.setProperty('--ceiling-bg', color);
        if (ceilingEl) {
            ceilingEl.style.backgroundImage = 'none';
            ceilingEl.style.backgroundColor = color;
            ceilingEl.style.background = color;
        }
        if (picker) picker.value = color;
    } else {
        document.documentElement.style.setProperty('--ceiling-bg', tidePhase.gradient);
        if (ceilingEl) {
            ceilingEl.style.backgroundImage = tidePhase.gradient;
            ceilingEl.style.background = tidePhase.gradient;
        }
        if (picker) picker.value = tidePhase.hex;
    }
    updateTidePhaseBadge();
    syncHeaderBodyOffset();
}

function setCeilingColor(color) {
    if (isAccountLocked() || !color) return;
    const userKey = (appState.userName || 'C0DA').trim() || 'C0DA';
    const map = getUserCeilingMap();
    map[userKey] = color;
    appState.ceilingColor = color;
    applyCeilingColor(color);
    saveState();
}

function formatIsoDate(year, monthIndex, day) {
    const m = String(monthIndex + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
}

function syncCalendarMonthToStartDate() {
    const parts = String(appState.startDate || '').split('-');
    if (parts.length === 3) {
        const y = Number(parts[0]);
        const m = Number(parts[1]) - 1;
        if (!Number.isNaN(y) && !Number.isNaN(m) && m >= 0 && m <= 11) {
            calendarViewDate = new Date(y, m, 1);
        }
    }
}

function changeCalendarMonth(delta) {
    if (isAccountLocked()) return;
    playSfx('click');
    calendarViewDate = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() + delta, 1);
    renderMilestoneCalendar(appState.startDate);
}

function selectCalendarDay(isoDateStr) {
    if (isAccountLocked()) return;
    playSfx('chime');
    updateStartDate(isoDateStr);
}

function renderMilestoneCalendar(selectedIso) {
    const labelEl = document.getElementById('calendarMonthLabel');
    const gridEl = document.getElementById('milestoneCalendarGrid');
    const badgeEl = document.getElementById('selectedStartDateBadge');
    if (!labelEl || !gridEl) return;

    const year = calendarViewDate.getFullYear();
    const month = calendarViewDate.getMonth();
    labelEl.textContent = calendarViewDate.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
    });
    if (badgeEl) badgeEl.textContent = selectedIso || appState.startDate;

    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstWeekday; i += 1) {
        cells.push('<span class="calendar-day-btn is-empty" aria-hidden="true"></span>');
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
        const iso = formatIsoDate(year, month, day);
        const isSelected = iso === selectedIso;
        cells.push(
            `<button type="button" class="calendar-day-btn ${isSelected ? 'is-selected' : ''}" onclick="selectCalendarDay('${iso}')">${day}</button>`
        );
    }

    gridEl.innerHTML = cells.join('');
}

function handleProfilePicSelect(event) {
    if (isAccountLocked()) return;
    playSfx('click');
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        event.target.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        appState.profilePicture = e.target.result;
        syncAllProfileAvatars();
        saveState();
        syncAllProfileAvatars();
    };
    reader.readAsDataURL(file);
    event.target.value = '';
}

function clearProfilePic() {
    if (isAccountLocked()) return;
    playSfx('click');
    appState.profilePicture = null;
    const input = document.getElementById('profilePicInput');
    if (input) input.value = '';
    syncAllProfileAvatars();
    saveState();
    syncAllProfileAvatars();
}

function handleFileSelect(event) {
    if (isAccountLocked()) return;
    const file = event.target.files?.[0];
    const label = document.getElementById('fileLabelText');
    if (!file) {
        pendingNoteImage = null;
        if (label) label.textContent = 'Attach Photo from Device';
        return;
    }
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        event.target.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
        pendingNoteImage = e.target.result;
        if (label) label.textContent = file.name.slice(0, 22);
    };
    reader.readAsDataURL(file);
}

function computeDefaultNotePosition(index) {
    const boardEl = document.getElementById('stickyBoard');
    const boardWidth = boardEl ? Math.max(240, boardEl.clientWidth - 28) : 560;
    const colWidth = 198;
    const rowHeight = 124;
    const cols = Math.max(1, Math.floor(boardWidth / colWidth));
    const col = index % cols;
    const row = Math.floor(index / cols);
    return {
        x: 14 + col * colWidth,
        y: 14 + row * rowHeight
    };
}

function clampNoteCoords(noteEl, boardEl, rawX, rawY) {
    const pad = 10;
    const maxX = Math.max(pad, boardEl.clientWidth - (noteEl.offsetWidth || 185) - pad);
    const maxY = Math.max(pad, boardEl.clientHeight - (noteEl.offsetHeight || 104) - pad);
    return {
        x: Math.round(Math.min(maxX, Math.max(pad, rawX))),
        y: Math.round(Math.min(maxY, Math.max(pad, rawY)))
    };
}

function ensureBoardHeightForNotes(notesList = appState.notes) {
    const boardEl = document.getElementById('stickyBoard');
    if (!boardEl) return;
    let maxBottom = 320;
    notesList.forEach((n, idx) => {
        const pos = (typeof n.x === 'number' && typeof n.y === 'number')
            ? { x: n.x, y: n.y }
            : computeDefaultNotePosition(idx);
        maxBottom = Math.max(maxBottom, pos.y + 150);
    });
    boardEl.style.minHeight = `${maxBottom}px`;
}

function onNotePointerDown(event, noteId) {
    if (isAccountLocked()) return;
    if (event.button !== undefined && event.button !== 0) return;
    if (event.target && event.target.closest('.sticky-delete')) return;

    const noteEl = event.currentTarget;
    const boardEl = document.getElementById('stickyBoard');
    const activeNotes = viewingPreviewSwimmer ? viewingPreviewSwimmer.notes : appState.notes;
    const noteObj = activeNotes.find((n) => String(n.id) === String(noteId));
    if (!noteEl || !boardEl || !noteObj) return;

    const boardRect = boardEl.getBoundingClientRect();
    const currentLeft = parseFloat(noteEl.style.left) || noteObj.x || 14;
    const currentTop = parseFloat(noteEl.style.top) || noteObj.y || 14;
    const pointerBoardX = event.clientX - boardRect.left;
    const pointerBoardY = event.clientY - boardRect.top;

    nextZIndex += 1;
    noteObj.zIndex = nextZIndex;
    noteEl.style.zIndex = String(nextZIndex);

    activeDrag = {
        noteId: String(noteId),
        noteEl,
        boardEl,
        noteObj,
        startClientX: event.clientX,
        startClientY: event.clientY,
        offsetX: pointerBoardX - currentLeft,
        offsetY: pointerBoardY - currentTop,
        moved: false
    };

    noteEl.classList.add('is-dragging');
    try {
        noteEl.setPointerCapture(event.pointerId);
    } catch (_) {}
}

function handleGlobalPointerMove(event) {
    if (!activeDrag || isAccountLocked()) return;
    const dx = event.clientX - activeDrag.startClientX;
    const dy = event.clientY - activeDrag.startClientY;
    if (!activeDrag.moved && Math.hypot(dx, dy) >= 6) {
        activeDrag.moved = true;
    }
    if (!activeDrag.moved) return;

    const boardRect = activeDrag.boardEl.getBoundingClientRect();
    const rawX = (event.clientX - boardRect.left) - activeDrag.offsetX;
    const rawY = (event.clientY - boardRect.top) - activeDrag.offsetY;
    const clamped = clampNoteCoords(activeDrag.noteEl, activeDrag.boardEl, rawX, rawY);

    activeDrag.noteEl.style.left = `${clamped.x}px`;
    activeDrag.noteEl.style.top = `${clamped.y}px`;
    activeDrag.noteObj.x = clamped.x;
    activeDrag.noteObj.y = clamped.y;
}

function handleGlobalPointerUp(event) {
    if (!activeDrag) return;
    const finished = activeDrag;
    activeDrag = null;

    finished.noteEl.classList.remove('is-dragging');
    if (event && event.pointerId !== undefined) {
        try {
            finished.noteEl.releasePointerCapture(event.pointerId);
        } catch (_) {}
    }

    if (isAccountLocked()) return;

    if (finished.moved) {
        ensureBoardHeightForNotes(viewingPreviewSwimmer ? viewingPreviewSwimmer.notes : appState.notes);
        if (!viewingPreviewSwimmer) {
            saveState();
        }
    } else {
        openNoteModal(finished.noteId);
    }
}

function addStickyNote() {
    if (isAccountLocked()) return;
    if (viewingPreviewSwimmer) {
        exitRemoteCeiling();
    }
    playSfx('chime');
    const input = document.getElementById('stickyInput');
    const authorInput = document.getElementById('stickyAuthorInput');
    const emojiSelect = document.getElementById('stickyEmojiSelect');
    const colorSelect = document.getElementById('stickyColorSelect');

    const text = (input?.value || '').trim();
    if (!text && !pendingNoteImage) return;

    const spawnPos = computeDefaultNotePosition(0);
    nextZIndex += 1;

    appState.notes.unshift({
        id: Date.now(),
        text,
        author: (authorInput?.value || '').trim() || appState.userName || 'C0DA',
        emoji: emojiSelect?.value || '🌟',
        color: colorSelect?.value || '#ffd166',
        image: pendingNoteImage,
        x: spawnPos.x,
        y: spawnPos.y,
        zIndex: nextZIndex,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    if (input) input.value = '';
    pendingNoteImage = null;
    const fileInput = document.getElementById('stickyFileInput');
    const fileLabel = document.getElementById('fileLabelText');
    if (fileInput) fileInput.value = '';
    if (fileLabel) fileLabel.textContent = 'Attach Photo from Device';
    saveState();
}

function deleteStickyNote(id, event) {
    if (isAccountLocked()) return;
    if (event) event.stopPropagation();
    if (viewingPreviewSwimmer) {
        viewingPreviewSwimmer.notes = viewingPreviewSwimmer.notes.filter((n) => String(n.id) !== String(id));
        renderUI();
        return;
    }
    appState.notes = appState.notes.filter((n) => String(n.id) !== String(id));
    saveState();
}

function openNoteModal(noteId) {
    if (isAccountLocked()) return;
    const activeNotes = viewingPreviewSwimmer ? viewingPreviewSwimmer.notes : appState.notes;
    const note = activeNotes.find((n) => String(n.id) === String(noteId));
    if (!note) return;
    const overlay = document.getElementById('noteModalOverlay');
    const emojiEl = document.getElementById('expandedEmoji');
    const textEl = document.getElementById('expandedText');
    const timeEl = document.getElementById('expandedTimestamp');
    const mediaBox = document.getElementById('expandedMediaContainer');
    if (!overlay || !textEl) return;

    if (emojiEl) emojiEl.textContent = note.emoji || '🌟';
    textEl.textContent = note.text || '';
    if (timeEl) timeEl.textContent = `${note.author || 'Surfer'} • ${note.createdAt || ''}`;
    if (mediaBox) {
        mediaBox.innerHTML = note.image ? `<img src="${escapeHtml(note.image)}" class="expanded-img" alt="Attached note photo">` : '';
    }
    overlay.classList.remove('hidden');
}

function closeNoteModal(event) {
    if (event && event.target !== document.getElementById('noteModalOverlay')) return;
    document.getElementById('noteModalOverlay')?.classList.add('hidden');
}

function handleStickyKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        addStickyNote();
    }
}

function handleSearchKey(e) {
    if (e.key === 'Escape') {
        e.target.value = '';
        renderUI();
    }
}

function normalizeRecipientTag(rawRecipient) {
    const clean = String(rawRecipient || '').trim();
    if (!clean) return '@Everyone';
    return clean.startsWith('@') ? clean : `@${clean}`;
}

function addCommunityPost() {
    if (isAccountLocked()) return;
    playSfx('chime');
    const noteInput = document.getElementById('communityNoteInput');
    const recipientInput = document.getElementById('communityRecipientInput');
    const tagSelect = document.getElementById('communityTagSelect');
    const emojiSelect = document.getElementById('communityEmojiSelect');
    const colorSelect = document.getElementById('communityColorSelect');

    const text = (noteInput?.value || '').trim();
    if (!text) return;

    appState.communityPosts.unshift({
        id: `wave-${Date.now()}`,
        author: (appState.userName || 'C0DA').trim() || 'C0DA',
        recipient: normalizeRecipientTag(recipientInput?.value),
        tag: tagSelect?.value || 'Shout-Out',
        emoji: emojiSelect?.value || '🌊',
        color: colorSelect?.value || '#70d6ff',
        text,
        shakas: 0,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        replies: []
    });

    if (noteInput) noteInput.value = '';
    if (recipientInput) recipientInput.value = '';
    saveState();
}

function handleCommunityKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        addCommunityPost();
    }
}

function setCommunityFilter(mode) {
    if (isAccountLocked()) return;
    playSfx('click');
    communityFilterMode = mode === 'mentions' ? 'mentions' : 'all';
    document.getElementById('communityFilterAllBtn')?.classList.toggle('is-active', communityFilterMode === 'all');
    document.getElementById('communityFilterMentionsBtn')?.classList.toggle('is-active', communityFilterMode === 'mentions');
    renderCommunityBoard();
}

function toggleCommunityShaka(postId) {
    if (isAccountLocked()) return;
    playSfx('chime');
    const post = appState.communityPosts.find((p) => String(p.id) === String(postId));
    if (!post) return;
    post.shakas = (Number(post.shakas) || 0) + 1;
    saveState();
}

function addCommunityReply(postId) {
    if (isAccountLocked()) return;
    playSfx('click');
    const input = document.getElementById(`replyInput-${postId}`);
    const text = (input?.value || '').trim();
    if (!text) return;

    const post = appState.communityPosts.find((p) => String(p.id) === String(postId));
    if (!post) return;
    if (!Array.isArray(post.replies)) post.replies = [];

    post.replies.push({
        id: `rep-${Date.now()}`,
        author: (appState.userName || 'C0DA').trim() || 'C0DA',
        text
    });

    if (input) input.value = '';
    saveState();
}

function handleCommunityReplyKey(e, postId) {
    if (e.key === 'Enter') {
        e.preventDefault();
        addCommunityReply(postId);
    }
}

function deleteCommunityPost(postId) {
    if (isAccountLocked()) return;
    playSfx('click');
    appState.communityPosts = appState.communityPosts.filter((p) => String(p.id) !== String(postId));
    saveState();
}

function renderCommunityBoard() {
    const feedEl = document.getElementById('communityFeedList');
    const countBadge = document.getElementById('communityPostCountBadge');
    const searchInput = document.getElementById('communitySearchInput');
    if (!feedEl) return;

    const query = (searchInput?.value || '').trim().toLowerCase();
    const myHandle = `@${((appState.userName || 'C0DA').trim() || 'C0DA').toLowerCase()}`;

    const posts = Array.isArray(appState.communityPosts) ? appState.communityPosts : [];
    const filtered = posts.filter((post) => {
        if (communityFilterMode === 'mentions') {
            const rec = String(post.recipient || '').toLowerCase();
            if (rec !== myHandle && rec !== '@everyone') return false;
        }
        if (!query) return true;
        return (
            String(post.author || '').toLowerCase().includes(query) ||
            String(post.recipient || '').toLowerCase().includes(query) ||
            String(post.tag || '').toLowerCase().includes(query) ||
            String(post.text || '').toLowerCase().includes(query)
        );
    });

    if (countBadge) {
        countBadge.textContent = `${posts.length} ${posts.length === 1 ? 'Note' : 'Notes'}`;
    }

    if (!filtered.length) {
        feedEl.innerHTML = '<p class="card-muted-copy">No community notes match this filter yet. Post the first wave note above!</p>';
        return;
    }

    feedEl.innerHTML = filtered.map((post) => {
        const repliesHtml = (post.replies || []).map((rep) => `
            <div class="community-reply-item">
                <strong>${escapeHtml(rep.author)}:</strong> ${escapeHtml(rep.text)}
            </div>
        `).join('');

        return `
            <article class="community-post-card" style="background:${escapeHtml(post.color || '#70d6ff')};">
                <div class="community-post-header">
                    <div class="community-post-meta">
                        <span>${escapeHtml(post.emoji || '🌊')}</span>
                        <span>${escapeHtml(post.author || 'Swimmer')}</span>
                        <span>→</span>
                        <span>${escapeHtml(post.recipient || '@Everyone')}</span>
                        <span class="community-tag-pill">${escapeHtml(post.tag || 'Shout-Out')}</span>
                    </div>
                    <button type="button" class="sticky-delete" title="Remove post" onclick="deleteCommunityPost('${escapeHtml(post.id)}')">✕</button>
                </div>
                <div class="community-post-body">${escapeHtml(post.text || '')}</div>
                <div class="community-post-footer">
                    <span>Posted ${escapeHtml(post.createdAt || '')}</span>
                    <button type="button" class="community-mini-btn" onclick="toggleCommunityShaka('${escapeHtml(post.id)}')">🤙 Shaka (${Number(post.shakas) || 0})</button>
                </div>
                <div class="community-replies-box">
                    ${repliesHtml}
                    <div class="community-reply-form">
                        <input type="text" id="replyInput-${escapeHtml(post.id)}" class="community-reply-input" placeholder="Write a reply..." onkeydown="handleCommunityReplyKey(event, '${escapeHtml(post.id)}')">
                        <button type="button" class="community-mini-btn" onclick="addCommunityReply('${escapeHtml(post.id)}')">Reply</button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function applyCollagePatternClass(boardEl) {
    if (!boardEl) return;
    COLLAGE_PATTERNS.forEach((p) => boardEl.classList.remove(`collage-pattern-${p.key}`));
    const idx = ((Number(appState.collagePatternIndex) || 0) % COLLAGE_PATTERNS.length + COLLAGE_PATTERNS.length) % COLLAGE_PATTERNS.length;
    boardEl.classList.add(`collage-pattern-${COLLAGE_PATTERNS[idx].key}`);
    const collageBtn = document.getElementById('collageBtn');
    if (collageBtn) {
        collageBtn.textContent = `Collage: ${COLLAGE_PATTERNS[idx].label}`;
    }
}

function reassignPositionsForNotes(notes) {
    notes.forEach((n, idx) => {
        const pos = computeDefaultNotePosition(idx);
        n.x = pos.x;
        n.y = pos.y;
        n.zIndex = 10 + idx;
    });
}

function mixCardsRandomlyForPattern(notes, patternIdx, nonce) {
    if (!Array.isArray(notes) || notes.length <= 1) return notes.slice();
    const pattern = COLLAGE_PATTERNS[patternIdx % COLLAGE_PATTERNS.length] || COLLAGE_PATTERNS[0];
    const prevOrderKey = notes.map((n) => String(n.id)).join(',');
    const pool = notes.slice();

    let seed = ((patternIdx + 1) * 2654435761 + (nonce + 1) * 2246822519 + pool.length * 3266489917) >>> 0;
    const nextRand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
    };

    for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(nextRand() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
    }

    const coprimeStep = ((pattern.stride * 2 + nonce * 3) % (pool.length - 1)) + 1;
    const bigJump = ((pattern.offset * 3 + nonce * 5 + Math.floor(nextRand() * pool.length)) % pool.length);
    const arranged = [];
    const used = new Set();

    for (let k = 0; k < pool.length; k += 1) {
        let idx = (bigJump + k * coprimeStep) % pool.length;
        while (used.has(idx)) {
            idx = (idx + 1) % pool.length;
        }
        used.add(idx);
        arranged.push(pool[idx]);
    }

    if (arranged.map((n) => String(n.id)).join(',') === prevOrderKey) {
        arranged.push(arranged.shift());
    }

    reassignPositionsForNotes(arranged);
    return arranged;
}

function setCollageBoardMode() {
    if (isAccountLocked()) return;
    playSfx('click');
    const current = Number(appState.collagePatternIndex) || 0;
    const nextIdx = (current + 1) % COLLAGE_PATTERNS.length;
    appState.collagePatternIndex = nextIdx;
    collageMixNonce += 1;

    document.getElementById('collageBtn')?.classList.add('is-active');
    document.getElementById('shuffleBtn')?.classList.remove('is-active');

    if (Array.isArray(appState.notes) && appState.notes.length > 1) {
        appState.notes = mixCardsRandomlyForPattern(appState.notes, nextIdx, collageMixNonce);
    }
    saveState();
}

function getOrganizedShuffleOrder(notes, cycleNum) {
    if (!Array.isArray(notes) || notes.length <= 1) return notes.slice();
    const step = ((Number(cycleNum) || 1) % Math.max(1, notes.length - 1)) + 1;
    const indexed = notes.map((note, idx) => ({
        note,
        rank: (idx * step + notes.length) % notes.length
    }));
    indexed.sort((a, b) => a.rank - b.rank || String(a.note.id).localeCompare(String(b.note.id)));
    const ordered = indexed.map((item) => item.note);
    reassignPositionsForNotes(ordered);
    return ordered;
}

function setShuffleBoardMode() {
    if (isAccountLocked()) return;
    playSfx('click');
    document.getElementById('shuffleBtn')?.classList.add('is-active');
    document.getElementById('collageBtn')?.classList.remove('is-active');
    appState.shuffleCycle = (Number(appState.shuffleCycle) || 0) + 1;
    appState.notes = getOrganizedShuffleOrder(appState.notes, appState.shuffleCycle);
    saveState();
}

function applyNoteFontStyle(styleName) {
    const allowed = ['standard', 'typewriter', 'stencil', 'serif'];
    const chosen = allowed.includes(styleName) ? styleName : 'standard';
    appState.noteFontStyle = chosen;
    document.body.classList.remove('font-typewriter', 'font-stencil', 'font-serif');
    if (chosen !== 'standard') {
        document.body.classList.add(`font-${chosen}`);
    }
    ['typewriter', 'stencil', 'serif'].forEach((fontKey) => {
        const btn = document.getElementById(`${fontKey}Btn`);
        if (btn) btn.classList.toggle('is-font-active', chosen === fontKey);
    });
}

function setNoteFontStyle(styleName) {
    if (isAccountLocked()) return;
    playSfx('click');
    applyNoteFontStyle(styleName);
    saveState();
}

function toggleSOSInstructions() {
    playSfx('click');
    document.getElementById('sosInstructions')?.classList.toggle('hidden');
}

function renderFinnThread() {
    const box = document.getElementById('aiResponseBox');
    if (!box) return;
    if (!finnConversation.length && !finnRequestInFlight) {
        box.classList.add('hidden');
        box.style.display = 'none';
        box.innerHTML = '';
        return;
    }
    box.classList.remove('hidden');
    box.style.display = 'flex';
    box.style.flexDirection = 'column';
    box.style.gap = '8px';

    const items = finnConversation.map((msg) => {
        const isFinn = msg.role === 'assistant';
        const align = isFinn ? 'flex-start' : 'flex-end';
        const bg = isFinn ? 'rgba(0, 245, 212, 0.12)' : 'rgba(255, 255, 255, 0.12)';
        const border = isFinn ? '1px solid rgba(0, 245, 212, 0.35)' : '1px solid rgba(255, 255, 255, 0.15)';
        const label = isFinn ? 'Lifeguard Finn' : `${escapeHtml(appState.userName || 'You')}`;
        return `<div style="align-self:${align}; max-width:92%; background:${bg}; border:${border}; padding:8px 10px; border-radius:8px; white-space:pre-wrap;">
            <div style="font-size:0.72rem; font-weight:700; opacity:0.8; margin-bottom:2px;">${label}</div>
            <div>${escapeHtml(msg.content)}</div>
        </div>`;
    });

    if (finnRequestInFlight) {
        items.push(`<div style="align-self:flex-start; max-width:92%; background:rgba(0, 245, 212, 0.08); border:1px dashed rgba(0, 245, 212, 0.35); padding:8px 10px; border-radius:8px; font-style:italic;">
            Lifeguard Finn is thinking (${escapeHtml(OLLAMA_MODEL)})...
        </div>`);
    }

    box.innerHTML = items.join('');
    box.scrollTop = box.scrollHeight;
}

function resetFinnChat() {
    if (isAccountLocked()) return;
    playSfx('click');
    finnConversation = [];
    finnRequestInFlight = false;
    renderFinnThread();
}

async function runAiQuery() {
    if (isAccountLocked() || finnRequestInFlight) return;
    playSfx('chime');

    const input = document.getElementById('aiPromptInput');
    const btn = document.getElementById('consultFinnBtn');
    const q = (input?.value || '').trim();

    if (!q) {
        finnConversation.push({
            role: 'assistant',
            content: 'Tell me straight what is hitting you right now—trigger, urge strength from 1 to 10, and what is around you—so we can work through it.'
        });
        renderFinnThread();
        return;
    }

    finnConversation.push({ role: 'user', content: q });
    if (input) input.value = '';
    finnRequestInFlight = true;
    if (btn) btn.disabled = true;
    renderFinnThread();

    try {
        const res = await fetch(OLLAMA_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: OLLAMA_MODEL,
                stream: false,
                messages: [
                    { role: 'system', content: FINN_SYSTEM_PROMPT },
                    ...finnConversation
                ]
            })
        });

        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        const replyText = (data?.message?.content || '').trim() || 'No response text returned by Ollama.';
        finnConversation.push({ role: 'assistant', content: replyText });
    } catch (err) {
        finnConversation.push({
            role: 'assistant',
            content: `Could not reach Ollama at ${OLLAMA_URL} (${err.message}). While outside on mobile, use the Rip Current SOS steps and Tidal Breathwork pacer, or connect to your Ollama host when back.`
        });
    } finally {
        finnRequestInFlight = false;
        if (btn) btn.disabled = false;
        renderFinnThread();
    }
}

function handleAiKey(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        runAiQuery();
    }
}

function rotateProverb() {
    if (isAccountLocked()) return;
    playSfx('click');
    appState.proverbIndex = (appState.proverbIndex + 1) % PROVERBS.length;
    saveState();
}

function toggleBreathwork() {
    if (isAccountLocked()) return;
    playSfx('click');
    const btn = document.getElementById('breathToggleBtn');
    const orb = document.getElementById('breathOrb');
    const label = document.getElementById('breathLabel');
    if (breathRunning) {
        breathRunning = false;
        clearTimeout(breathTimer);
        if (btn) btn.textContent = 'Start Tidal Pacer';
        if (label) label.textContent = 'Ready';
        if (orb) orb.style.transform = 'scale(1)';
        return;
    }
    breathRunning = true;
    if (btn) btn.textContent = 'Stop Tidal Pacer';
    const phases = [
        { text: 'Inhale (4s)', scale: 1.45, ms: 4000 },
        { text: 'Hold (7s)', scale: 1.45, ms: 7000 },
        { text: 'Exhale (8s)', scale: 1.0, ms: 8000 }
    ];
    let idx = 0;
    const runStep = () => {
        if (!breathRunning) return;
        const p = phases[idx % phases.length];
        if (label) label.textContent = p.text;
        if (orb) orb.style.transform = `scale(${p.scale})`;
        idx += 1;
        breathTimer = setTimeout(runStep, p.ms);
    };
    runStep();
}

function switchLockerTab(tab) {
    if (isAccountLocked()) return;
    const views = {
        hub: 'lockerHubView',
        baitshop: 'lockerBaitshopView',
        aquarium: 'lockerAquariumView',
        locker: 'lockerBoxView',
        trophies: 'lockerTrophiesView',
        boredbreakers: 'lockerBoredbreakersView'
    };
    Object.entries(views).forEach(([key, id]) => {
        document.getElementById(id)?.classList.toggle('hidden', key !== tab);
        const btn = document.getElementById(`tab${key.charAt(0).toUpperCase() + key.slice(1)}Btn`);
        if (btn) btn.className = key === tab ? 'action-btn primary flex-one' : 'action-btn secondary flex-one';
    });
}

function buyOrEquipBoard(id) {
    if (isAccountLocked()) return;
    const item = BOARDS.find((b) => b.id === id);
    if (!item) return;
    if (appState.ownedBoards.includes(id)) {
        appState.equippedBoard = id;
    } else if (appState.shells >= item.cost) {
        appState.shells -= item.cost;
        appState.ownedBoards.push(id);
        appState.equippedBoard = id;
    }
    saveState();
}

function buyOrEquipLure(id) {
    if (isAccountLocked()) return;
    const item = LURES.find((l) => l.id === id);
    if (!item) return;
    if (appState.ownedLures.includes(id)) {
        appState.equippedLure = id;
    } else if (appState.shells >= item.cost) {
        appState.shells -= item.cost;
        appState.ownedLures.push(id);
        appState.equippedLure = id;
    }
    saveState();
}

function askQueryCorner() {
    if (isAccountLocked()) return;
    const q = (document.getElementById('queryCornerInput')?.value || '').trim();
    const out = document.getElementById('queryCornerAnswer');
    if (!out) return;
    if (!q) {
        out.textContent = 'Ask a yes/no question first.';
        return;
    }
    const answers = ['Yes — ride the wave.', 'Not right now — hold steady.', 'Maybe — let the tide settle.'];
    out.textContent = answers[Math.floor(Math.random() * answers.length)];
}

function startSimonGame() {
    if (isAccountLocked()) return;
    simonSeq = [Math.floor(Math.random() * 4), Math.floor(Math.random() * 4)];
    simonUserIdx = 0;
    const status = document.getElementById('simonStatus');
    const names = ['Red', 'Blue', 'Green', 'Yellow'];
    if (status) status.textContent = `Pattern: ${simonSeq.map((i) => names[i]).join(' -> ')}`;
}

function pressSimonPad(idx) {
    if (isAccountLocked()) return;
    const status = document.getElementById('simonStatus');
    if (!simonSeq.length) {
        if (status) status.textContent = 'Press Start Simon Round first.';
        return;
    }
    if (simonSeq[simonUserIdx] === idx) {
        simonUserIdx += 1;
        if (simonUserIdx === simonSeq.length) {
            simonSeq.push(Math.floor(Math.random() * 4));
            simonUserIdx = 0;
            const names = ['Red', 'Blue', 'Green', 'Yellow'];
            if (status) status.textContent = `Nice! Next pattern: ${simonSeq.map((i) => names[i]).join(' -> ')}`;
        }
    } else {
        simonSeq = [];
        simonUserIdx = 0;
        if (status) status.textContent = 'Missed pad — press Start Simon Round to try again.';
    }
}

function runProfileSearch() {
    if (isAccountLocked()) return;
    const rawInput = (document.getElementById('profileSearchInput')?.value || '').trim();
    const query = (rawInput || 'beta_surfer').toLowerCase();
    const locked = isSwimmerLocked(query);
    const status = document.getElementById('profileSearchStatus');
    const card = document.getElementById('profileResultCard');

    searchedSwimmerCandidate = {
        name: query,
        locked
    };

    document.getElementById('profileResultUsername').textContent = query;
    document.getElementById('profileResultSwimming').textContent = locked ? 'Account Locked' : 'Swimmer';
    document.getElementById('profileResultStartDate').textContent = appState.startDate;
    document.getElementById('profileResultId').textContent = locked ? 'LOCKED' : 'LOCAL-SWIMMER';
    document.getElementById('profileResultActionHint').textContent = locked
        ? 'Account locked — board cannot be viewed'
        : `Click to view ${query}'s BOARD`;

    if (card) {
        card.classList.toggle('is-locked-card', locked);
        card.classList.remove('hidden');
    }
    applyAvatarSlot('searchResultAvatarImg', 'searchResultAvatarFallback', null);
    if (status) {
        status.textContent = locked
            ? `${query} is locked — you cannot view their board.`
            : `Found ${query}. Click the card to open ${query}'s BOARD.`;
    }
}

function handleProfileSearchKey(e) {
    if (e.key === 'Enter') runProfileSearch();
}

function openSearchedProfileCeiling() {
    if (isAccountLocked()) return;
    const candidateName = (
        searchedSwimmerCandidate?.name ||
        document.getElementById('profileResultUsername')?.textContent ||
        'beta_surfer'
    ).trim() || 'beta_surfer';
    const locked = isSwimmerLocked(candidateName);
    const status = document.getElementById('profileSearchStatus');

    if (locked) {
        viewingPreviewSwimmer = null;
        document.getElementById('remoteCeilingBanner')?.classList.add('hidden');
        if (status) {
            status.textContent = `${candidateName}'s account is locked — board access blocked.`;
        }
        renderUI();
        return;
    }

    playSfx('chime');
    viewingPreviewSwimmer = {
        name: candidateName,
        notes: buildSwimmerPreviewNotes(candidateName)
    };
    const banner = document.getElementById('remoteCeilingBanner');
    const title = document.getElementById('remoteCeilingTitle');
    if (title) title.textContent = `Viewing ${candidateName}'s BOARD`;
    if (banner) banner.classList.remove('hidden');
    renderUI();
    document.getElementById('boardSectionTitle')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function exitRemoteCeiling() {
    viewingPreviewSwimmer = null;
    document.getElementById('remoteCeilingBanner')?.classList.add('hidden');
    renderUI();
}

function updateClocks() {
    const now = new Date();
    const localEl = document.getElementById('liveDigitalClock');
    const midEl = document.getElementById('midnightCountdownTimer');
    if (localEl) localEl.textContent = now.toTimeString().slice(0, 8);
    if (midEl) {
        const secLeft = Math.max(0, 86400 - (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()));
        const h = String(Math.floor(secLeft / 3600)).padStart(2, '0');
        const m = String(Math.floor((secLeft % 3600) / 60)).padStart(2, '0');
        const s = String(secLeft % 60).padStart(2, '0');
        midEl.textContent = `${h}:${m}:${s}`;
    }
    applyCeilingColor(getActiveCeilingColor());
}

function normalizeLoadedState() {
    delete appState.profiles;
    delete appState.lyrics;
    delete appState.resetWebhookUrl;
    delete appState.recoveryEmail;
    delete appState.resetTokenHash;
    delete appState.resetTokenExpiresAt;
    appState.passwordHash = typeof appState.passwordHash === 'string' && appState.passwordHash
        ? appState.passwordHash
        : null;
    appState.passwordSalt = typeof appState.passwordSalt === 'string' && appState.passwordSalt
        ? appState.passwordSalt
        : null;
    appState.accountLocked = Boolean(appState.accountLocked && appState.passwordHash && appState.passwordSalt);
    if (!appState.profilePicture) appState.profilePicture = null;
    if (!appState.userCeilingColors || typeof appState.userCeilingColors !== 'object') {
        appState.userCeilingColors = {};
    }
    if (typeof appState.ceilingColor !== 'string') appState.ceilingColor = DEFAULT_CEILING_COLOR;
    if (!appState.stickyBoardColor) appState.stickyBoardColor = DEFAULT_STICKY_BOARD_COLOR;
    appState.collagePatternIndex = Number(appState.collagePatternIndex) || 0;
    appState.shuffleCycle = Number(appState.shuffleCycle) || 0;
    if (typeof appState.noteFontStyle !== 'string') appState.noteFontStyle = 'standard';
    if (!appState.dailyPledge || typeof appState.dailyPledge !== 'object') {
        appState.dailyPledge = {
            lastPledgeDate: null,
            lastPledgeNote: '',
            lastDebriefDate: null,
            lastDebriefNote: ''
        };
    }
    if (!Array.isArray(appState.chopLogs)) {
        appState.chopLogs = [];
    }
    if (!appState.deckSavings || typeof appState.deckSavings !== 'object') {
        appState.deckSavings = {
            dailyMoney: 0,
            dailyHours: 0,
            customUnit: 'Setbacks Avoided',
            dailyCustom: 0
        };
    }
    if (!Array.isArray(appState.notes)) {
        appState.notes = [];
    } else {
        appState.notes = appState.notes
            .filter((n) => n && typeof n === 'object')
            .map((n, idx) => {
                const fallbackPos = computeDefaultNotePosition(idx);
                const z = Number(n.zIndex) || (10 + idx);
                if (z > nextZIndex) nextZIndex = z;
                return {
                    ...n,
                    x: typeof n.x === 'number' && !Number.isNaN(n.x) ? n.x : fallbackPos.x,
                    y: typeof n.y === 'number' && !Number.isNaN(n.y) ? n.y : fallbackPos.y,
                    zIndex: z
                };
            });
    }
    if (!Array.isArray(appState.communityPosts)) {
        appState.communityPosts = DEFAULT_COMMUNITY_POSTS.map((p) => ({ ...p, replies: [...p.replies] }));
    } else {
        appState.communityPosts = appState.communityPosts
            .filter((p) => p && typeof p === 'object')
            .map((p, idx) => ({
                id: p.id || `wave-${idx}-${Date.now()}`,
                author: String(p.author || 'Swimmer'),
                recipient: normalizeRecipientTag(p.recipient),
                tag: String(p.tag || 'Shout-Out'),
                emoji: String(p.emoji || '🌊'),
                color: String(p.color || '#70d6ff'),
                text: String(p.text || ''),
                shakas: Number(p.shakas) || 0,
                createdAt: String(p.createdAt || ''),
                replies: Array.isArray(p.replies)
                    ? p.replies.filter((r) => r && typeof r === 'object').map((r, rIdx) => ({
                        id: r.id || `rep-${rIdx}`,
                        author: String(r.author || 'Swimmer'),
                        text: String(r.text || '')
                    }))
                    : []
            }));
    }
    if (!Array.isArray(appState.ownedBoards) || !appState.ownedBoards.length) appState.ownedBoards = ['wood'];
    if (!Array.isArray(appState.ownedLures) || !appState.ownedLures.length) appState.ownedLures = ['worm'];
}

function loadState() {
    try {
        const raw = window.localStorage.getItem(WAVE_STORAGE_KEY);
        if (raw) {
            const saved = JSON.parse(raw);
            if (saved && typeof saved === 'object') {
                Object.assign(appState, saved);
            }
        }
    } catch (e) {
        console.log('localStorage load error:', e);
    }

    normalizeLoadedState();

    try {
        const savedReef = window.localStorage.getItem(REEF_COLOR_STORAGE_KEY);
        if (savedReef && !appState.reefColor) {
            appState.reefColor = savedReef;
        }
    } catch (e) {
        console.log('Reef color load error:', e);
    }
    if (!appState.reefColor) appState.reefColor = DEFAULT_REEF_COLOR;
    syncCalendarMonthToStartDate();
    try {
        window.localStorage.setItem(WAVE_STORAGE_KEY, JSON.stringify(appState));
    } catch (_) {}
}

function saveState() {
    normalizeLoadedState();
    let persisted = false;
    try {
        window.localStorage.setItem(WAVE_STORAGE_KEY, JSON.stringify(appState));
        persisted = true;
    } catch (e) {
        console.log('localStorage save error:', e);
        const notesWithoutImages = appState.notes.map((n) => ({ ...n, image: null }));
        try {
            window.localStorage.setItem(WAVE_STORAGE_KEY, JSON.stringify({ ...appState, notes: notesWithoutImages }));
            appState.notes = notesWithoutImages;
            persisted = true;
            alert('Storage limit reached for large photos — note text was saved without the photo.');
        } catch (retryErr) {
            console.log('localStorage retry error:', retryErr);
        }
    }
    renderUI();
    return persisted;
}

function updateUserName(val) {
    if (isAccountLocked()) return;
    playSfx('click');
    appState.userName = (val || '').trim() || 'C0DA';
    saveState();
}

function updateStartDate(explicitDate) {
    if (isAccountLocked()) return;
    const input = document.getElementById('startDateInput');
    const chosen = (typeof explicitDate === 'string' && explicitDate) || (input && input.value);
    if (!chosen) return;
    appState.startDate = chosen;
    syncCalendarMonthToStartDate();
    saveState();
}

function computeStreakDays(startDateStr) {
    const parsed = new Date(`${startDateStr}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return 1;
    const diffMs = Date.now() - parsed.getTime();
    return Math.max(1, Math.floor(diffMs / 86400000) + 1);
}

function renderUI() {
    const days = computeStreakDays(appState.startDate);
    syncAllProfileAvatars();
    renderSecurityUI();
    applyReefColor(appState.reefColor);
    applyCeilingColor(getActiveCeilingColor());
    applyStickyBoardColor(appState.stickyBoardColor);
    applyNoteFontStyle(appState.noteFontStyle);
    renderMilestoneCalendar(appState.startDate);
    renderCommunityBoard();

    const activeKey = viewingPreviewSwimmer ? viewingPreviewSwimmer.name : (appState.userName || 'C0DA');
    const boardTitleEl = document.getElementById('boardSectionTitle');
    if (boardTitleEl) boardTitleEl.textContent = formatBoardHeading(activeKey);

    document.getElementById('streakCount').textContent = days;
    document.getElementById('shellCount').textContent = appState.shells;
    document.getElementById('lifeCount').textContent = appState.extraLives;

    const userNameInput = document.getElementById('userNameInput');
    if (userNameInput && document.activeElement !== userNameInput) {
        userNameInput.value = appState.userName || 'C0DA';
    }

    const boardObj = BOARDS.find((b) => b.id === appState.equippedBoard) || BOARDS[0];
    const lureObj = LURES.find((l) => l.id === appState.equippedLure) || LURES[0];
    const creatureObj = CREATURES.slice().reverse().find((c) => days >= c.days) || CREATURES[0];

    document.getElementById('equippedBoardDisplay').textContent = boardObj.icon;
    document.getElementById('equippedLureDisplay').textContent = lureObj.icon;
    document.getElementById('creatureDisplay').textContent = creatureObj.icon;
    document.getElementById('oceanZoneBadge').textContent = creatureObj.zone;
    document.getElementById('creatureStatus').textContent = `Day ${days}: ${creatureObj.name} in ${creatureObj.zone}.`;

    const pct = Math.min(100, Math.round(((days - 1) / 30) * 100));
    document.getElementById('progressPercent').textContent = `${pct}%`;
    document.getElementById('progressBar').style.width = `${pct}%`;

    const proverbIdx = ((Number(appState.proverbIndex) || 0) % PROVERBS.length + PROVERBS.length) % PROVERBS.length;
    document.getElementById('proverbText').textContent = PROVERBS[proverbIdx];

    const sourceNotes = viewingPreviewSwimmer ? viewingPreviewSwimmer.notes : appState.notes;
    const filterText = (document.getElementById('stickySearchInput')?.value || '').trim().toLowerCase();
    const boardEl = document.getElementById('stickyBoard');
    if (boardEl) {
        applyCollagePatternClass(boardEl);
        ensureBoardHeightForNotes(sourceNotes);
        const filtered = sourceNotes.filter(
            (n) => !filterText || (n.text || '').toLowerCase().includes(filterText) || (n.author || '').toLowerCase().includes(filterText)
        );

        boardEl.innerHTML = filtered.length
            ? filtered.map((n, idx) => {
                const pos = (typeof n.x === 'number' && typeof n.y === 'number')
                    ? { x: n.x, y: n.y }
                    : computeDefaultNotePosition(idx);
                const zOrder = Number(n.zIndex) || (10 + idx);
                return `
                <div class="sticky-note" style="background:${n.color || '#ffd166'}; left:${pos.x}px; top:${pos.y}px; z-index:${zOrder};" onpointerdown="onNotePointerDown(event, '${n.id}')">
                    <div class="sticky-header">
                        <span>${n.emoji || '🌟'}</span>
                        <button type="button" class="sticky-delete" onclick="deleteStickyNote('${n.id}', event)">✕</button>
                    </div>
                    <div style="font-size:0.82rem; margin:4px 0; word-break:break-all; overflow-wrap:anywhere;">${escapeHtml(n.text || '')}</div>
                    ${n.image ? `<img src="${n.image}" class="sticky-img" alt="Note photo">` : ''}
                    <div style="font-size:0.68rem; opacity:0.75; margin-top:4px; word-break:break-word; overflow-wrap:anywhere;">— ${escapeHtml(n.author || 'C0DA')}</div>
                </div>
            `;
            }).join('')
            : '<p style="font-size:0.8rem; color:var(--text-muted);">No sticky notes pinned yet.</p>';
    }

    const trophyHtml = TROPHIES.map((t) => {
        const unlocked = days >= t.days;
        return `<div class="trophy-item ${unlocked ? 'unlocked' : ''}"><div class="trophy-icon">${t.icon}</div><div><div class="trophy-title">${t.title}</div><div class="trophy-desc">${t.desc}</div></div></div>`;
    }).join('');
    document.getElementById('trophyGrid').innerHTML = trophyHtml;
    document.getElementById('lockerTrophyGrid').innerHTML = trophyHtml;

    document.getElementById('shopGrid').innerHTML = BOARDS.map((b) => {
        const owned = appState.ownedBoards.includes(b.id);
        const equipped = appState.equippedBoard === b.id;
        const label = equipped ? 'Equipped' : owned ? 'Equip' : `Buy (${b.cost} Shells)`;
        const disabled = equipped || (!owned && appState.shells < b.cost);
        return `<div class="shop-item"><div class="shop-item-icon">${b.icon}</div><div class="shop-item-title">${b.title}</div><div class="shop-item-cost">${b.cost} Shells</div><button type="button" ${disabled ? 'disabled' : ''} onclick="buyOrEquipBoard('${b.id}')">${label}</button></div>`;
    }).join('');

    document.getElementById('tackleShopGrid').innerHTML = LURES.map((l) => {
        const owned = appState.ownedLures.includes(l.id);
        const equipped = appState.equippedLure === l.id;
        const label = equipped ? 'Equipped' : owned ? 'Equip' : `Buy (${l.cost} Shells)`;
        const disabled = equipped || (!owned && appState.shells < l.cost);
        return `<div class="shop-item"><div class="shop-item-icon">${l.icon}</div><div class="shop-item-title">${l.title}</div><div class="shop-item-cost">${l.cost} Shells</div><button type="button" ${disabled ? 'disabled' : ''} onclick="buyOrEquipLure('${l.id}')">${label}</button></div>`;
    }).join('');

    document.getElementById('tackleShowcaseBox').innerHTML = appState.ownedLures.map((id) => {
        const l = LURES.find((item) => item.id === id) || LURES[0];
        return `<button type="button" class="locker-token ${appState.equippedLure === l.id ? 'equipped' : ''}" onclick="buyOrEquipLure('${l.id}')">${l.icon} ${l.title}</button>`;
    }).join('');

    document.getElementById('lockerInventory').innerHTML = appState.ownedBoards.map((id) => {
        const b = BOARDS.find((item) => item.id === id) || BOARDS[0];
        return `<button type="button" class="locker-token ${appState.equippedBoard === b.id ? 'equipped' : ''}" onclick="buyOrEquipBoard('${b.id}')">${b.icon} ${b.title}</button>`;
    }).join('');

    document.getElementById('aquariumCreaturesList').innerHTML = CREATURES.map((c) => {
        const unlocked = days >= c.days;
        return `<div class="shop-item" style="opacity:${unlocked ? 1 : 0.45}"><div class="shop-item-icon">${c.icon}</div><div class="shop-item-title">${c.name}</div><div class="shop-item-cost">Day ${c.days}</div></div>`;
    }).join('');

    syncHeaderBodyOffset();
}

document.addEventListener('pointermove', handleGlobalPointerMove);
document.addEventListener('pointerup', handleGlobalPointerUp);
document.addEventListener('pointercancel', handleGlobalPointerUp);

window.addEventListener('resize', () => {
    syncHeaderBodyOffset();
});

document.addEventListener('pointerdown', async () => {
    if (audioEnabled) {
        if (audioCtx && (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted')) {
            try { await audioCtx.resume(); } catch (_) {}
        }
        const fallbackEl = document.getElementById('fallbackWaveAudio');
        if (fallbackEl && fallbackEl.paused && !oceanNodes) {
            try { await fallbackEl.play(); } catch (_) {}
        }
    }
}, { passive: true });

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeNoteModal();
        closeProfilePicModal();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    loadState();
    renderUI();
    updateClocks();
    setInterval(updateClocks, 1000);
});
