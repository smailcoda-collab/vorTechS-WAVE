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
    { key: 'half-split', label: 'Half & Half' },
    { key: 'top-bottom', label: 'Top & Bottom' },
    { key: 'four-corners', label: '4 Corners' },
    { key: 'diagonal', label: 'Diagonal' },
    { key: 'twin-cols', label: 'Twin Lanes' },
    { key: 'outer-rim', label: 'Outer Rim' },
    { key: 'zigzag', label: 'Zig-Zag' }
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

const appState = {
    userName: 'C0DA',
    passwordHash: null,
    passwordSalt: null,
    accountLocked: false,
    startDate: new Date().toISOString().slice(0, 10),
    shells: 15,
    extraLives: 3,
    highClickerScore: 0,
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
    proverbIndex: 0
};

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
let nextZIndex = 10;
let activeDrag = null;
let authStatusMessage = 'Ready.';

// 5-second clicker state
let clickerActive = false;
let clickerClicks = 0;
let clickerEndTime = 0;
let clickerInterval = null;

function hasReachedMilestone(streakDays, targetDays) {
    const current = Math.max(1, Number(streakDays) || 1);
    const target = Number(targetDays);
    if (!Number.isFinite(target) || target <= 0) return false;
    return current >= target;
}

function formatShortNoteDate(d = new Date()) {
    return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

function isSwimmerLocked(name) {
    const clean = String(name || '').trim().toLowerCase();
    return LOCKED_SWIMMER_NAMES.has(clean) || clean.includes('locked');
}

function buildSwimmerPreviewNotes(swimmerName) {
    const clean = String(swimmerName || 'beta_surfer').trim() || 'beta_surfer';
    const todayLabel = formatShortNoteDate();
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
            dateStr: todayLabel,
            createdAt: 'Board'
        },
        {
            id: `preview-${clean}-2`,
            text: 'Stepped back from noise for 20 minutes and let the swell pass.',
            author: clean,
            emoji: '🌊',
            color: '#06d6a0',
            image: null,
            x: 240,
            y: 14,
            zIndex: 12,
            dateStr: todayLabel,
            createdAt: 'Board'
        }
    ];
}

function isAccountLocked() {
    return Boolean(appState.accountLocked);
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
    if (!appState.accountLocked) {
        if (!appState.passwordHash) {
            authStatusMessage = 'Set a password (4+ chars) first, then click Lock Account.';
            renderSecurityUI();
            document.getElementById('newPasswordInput')?.focus();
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

    if (!appState.passwordHash) {
        appState.accountLocked = false;
        if (input) input.value = '';
        authStatusMessage = 'Unlocked.';
        saveState();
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
    const hasPwd = Boolean(appState.passwordHash);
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
    const fallbackEl = document.getElementById('fallback