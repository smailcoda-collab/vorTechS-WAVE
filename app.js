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
    reefColor: DEFAULT_REEF
