<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>vorTechS WAVE</title>
    <style>
        :root {
            --reef-bg: #023e8a;
            --ceiling-bg: linear-gradient(180deg, #00b4d8, #0077b6);
            --surface-card: rgba(8, 29, 58, 0.88);
            --surface-card-alt: rgba(13, 42, 82, 0.92);
            --surface-border: rgba(144, 224, 239, 0.24);
            --text-main: #f1f8fc;
            --text-muted: #b8d8eb;
            --accent-cyan: #00b4d8;
            --accent-teal: #06d6a0;
            --accent-gold: #ffd166;
            --accent-danger: #ef476f;
            --note-font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        *,
        *::before,
        *::after {
            box-sizing: border-box;
        }

        html,
        body {
            margin: 0;
            padding: 0;
            min-height: 100%;
            background: #03152b;
            color: var(--text-main);
            font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            line-height: 1.45;
        }

        body.font-typewriter {
            --note-font-family: "Courier New", Courier, monospace;
        }

        body.font-stencil {
            --note-font-family: Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif;
        }

        body.font-serif {
            --note-font-family: Georgia, Cambria, "Times New Roman", Times, serif;
        }

        .hidden {
            display: none !important;
        }

        .flex-one {
            flex: 1 1 auto;
        }

        .card-muted-copy {
            color: var(--text-muted);
            font-size: 0.85rem;
            margin: 6px 0;
        }

        .status-text {
            color: var(--text-muted);
            font-size: 0.84rem;
            margin: 8px 0 0;
        }

        .status-badge {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 999px;
            background: rgba(0, 180, 216, 0.2);
            border: 1px solid rgba(144, 224, 239, 0.35);
            color: #caf0f8;
            font-size: 0.78rem;
            font-weight: 600;
        }

        .inline-check {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 0.82rem;
            color: var(--text-muted);
            cursor: pointer;
        }

        /* Fixed App Ceiling Header */
        .app-ceiling {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 400;
            background: var(--ceiling-bg);
            color: #ffffff;
            border-bottom: 1px solid rgba(255, 255, 255, 0.22);
            box-shadow: 0 8px 24px rgba(2, 16, 36, 0.45);
        }

        .ceiling-top-row {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 10px 14px;
            padding: 10px 16px;
        }

        .brand-cluster {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .brand-title {
            font-size: 1.05rem;
            font-weight: 800;
            letter-spacing: 0.04em;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
        }

        .tide-phase-badge {
            font-size: 0.75rem;
            color: #e0fbfc;
            opacity: 0.95;
        }

        .clock-cluster {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .clock-pill {
            display: flex;
            flex-direction: column;
            padding: 4px 10px;
            border-radius: 8px;
            background: rgba(3, 21, 43, 0.45);
            border: 1px solid rgba(255, 255, 255, 0.2);
            font-variant-numeric: tabular-nums;
        }

        .clock-label {
            font-size: 0.65rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #caf0f8;
        }

        .header-actions {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 8px;
        }

        #volumeSlider {
            width: 84px;
            accent-color: #90e0ef;
            cursor: pointer;
        }

        .ice-drawer {
            padding: 10px 16px;
            background: rgba(120, 12, 36, 0.92);
            border-top: 1px solid rgba(255, 255, 255, 0.22);
            font-size: 0.85rem;
        }

        .ice-drawer p {
            margin: 4px 0 0;
        }

        .main-nav-tabs {
            display: flex;
            gap: 6px;
            padding: 0 16px 8px;
        }

        .nav-tab-btn {
            border: 1px solid rgba(255, 255, 255, 0.25);
            background: rgba(3, 21, 43, 0.38);
            color: #ffffff;
            padding: 6px 14px;
            border-radius: 8px;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
        }

        .nav-tab-btn.is-active {
            background: #ffffff;
            color: #023e8a;
            border-color: #ffffff;
        }

        /* Main Shell & Cards */
        .app-shell {
            max-width: 1040px;
            margin: 0 auto;
            padding: 12px 14px 48px;
        }

        .view-section {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        .card {
            background: var(--surface-card);
            border: 1px solid var(--surface-border);
            border-radius: 14px;
            padding: 16px;
            box-shadow: 0 10px 24px rgba(2, 12, 27, 0.32);
        }

        .card h2 {
            margin: 0 0 10px;
            font-size: 1.15rem;
        }

        .card h3 {
            margin: 12px 0 8px;
            font-size: 0.98rem;
        }

        /* Inputs & Action Buttons */
        input[type="text"],
        input[type="password"],
        input[type="date"],
        input[type="number"],
        textarea,
        select {
            width: 100%;
            padding: 8px 10px;
            border-radius: 8px;
            border: 1px solid rgba(144, 224, 239, 0.32);
            background: rgba(4, 19, 39, 0.88);
            color: var(--text-main);
            font-family: inherit;
            font-size: 0.88rem;
        }

        input[type="number"] {
            max-width: 130px;
        }

        input[type="color"] {
            width: 44px;
            height: 30px;
            padding: 2px;
            border-radius: 6px;
            border: 1px solid rgba(255, 255, 255, 0.3);
            background: transparent;
            cursor: pointer;
        }

        textarea {
            resize: vertical;
        }

        .control-row {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 8px;
            margin-top: 8px;
        }

        .control-row > input[type="text"],
        .control-row > input[type="password"] {
            flex: 1 1 180px;
        }

        .action-btn {
            border: 1px solid transparent;
            border-radius: 8px;
            padding: 8px 12px;
            font-family: inherit;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
            transition: transform 0.1s ease, opacity 0.15s ease, background-color 0.15s ease;
        }

        .action-btn:hover:not(:disabled) {
            transform: translateY(-1px);
        }

        .action-btn:disabled {
            opacity: 0.45;
            cursor: not-allowed;
        }

        .action-btn.primary {
            background: var(--accent-cyan);
            color: #03152b;
        }

        .action-btn.secondary {
            background: rgba(144, 224, 239, 0.16);
            border-color: rgba(144, 224, 239, 0.34);
            color: var(--text-main);
        }

        .action-btn.danger {
            background: var(--accent-danger);
            color: #ffffff;
        }

        .action-btn.active-lock {
            background: var(--accent-gold);
            color: #03152b;
        }

        .action-btn.is-active,
        .action-btn.is-font-active {
            background: var(--accent-teal);
            color: #03152b;
            border-color: var(--accent-teal);
        }

        .file-label {
            display: inline-flex;
            align-items: center;
            justify-content: center;
        }

        /* Avatars & Modals */
        .avatar-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 2px solid rgba(255, 255, 255, 0.65);
            background: rgba(3, 21, 43, 0.65);
            color: #ffffff;
            font-size: 1.15rem;
            cursor: pointer;
            overflow: hidden;
            flex-shrink: 0;
        }

        .avatar-btn.large {
            width: 68px;
            height: 68px;
            font-size: 1.8rem;
        }

        .header-avatar,
        .card-avatar {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .avatar-preview-box {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 120px;
            margin: 10px 0;
        }

        .avatar-fallback-large {
            font-size: 3.4rem;
        }

        .expanded-img {
            max-width: 100%;
            max-height: 320px;
            border-radius: 10px;
            object-fit: contain;
            display: block;
        }

        .modal-overlay {
            position: fixed;
            inset: 0;
            z-index: 900;
            background: rgba(2, 10, 22, 0.78);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
        }

        .modal-card {
            width: 100%;
            max-width: 460px;
            background: #08203e;
            border: 1px solid rgba(144, 224, 239, 0.4);
            border-radius: 14px;
            padding: 18px;
            box-shadow: 0 18px 42px rgba(0, 0, 0, 0.6);
        }

        .modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-bottom: 8px;
        }

        .modal-emoji {
            font-size: 1.5rem;
        }

        .expanded-note-text {
            white-space: pre-wrap;
            word-break: break-word;
            margin: 10px 0;
        }

        /* Profile, Colors, Security, Stats, Calendar & Chop Log */
        .profile-header-row {
            display: flex;
            align-items: center;
            gap: 14px;
        }

        .profile-fields {
            flex: 1 1 auto;
        }

        .profile-fields label {
            display: block;
            font-size: 0.78rem;
            color: var(--text-muted);
            margin-bottom: 4px;
        }

        .color-picker-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 10px;
            margin-top: 14px;
            padding-top: 12px;
            border-top: 1px solid var(--surface-border);
        }

        .color-picker-grid label {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            font-size: 0.84rem;
            color: var(--text-muted);
        }

        .security-box {
            margin-top: 14px;
            padding-top: 12px;
            border-top: 1px solid var(--surface-border);
        }

        .stats-row {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 10px;
        }

        .stat-box {
            background: var(--surface-card-alt);
            border: 1px solid var(--surface-border);
            border-radius: 10px;
            padding: 10px 12px;
            text-align: center;
        }

        .stat-box span {
            display: block;
            font-size: 0.75rem;
            color: var(--text-muted);
        }

        .stat-box strong {
            font-size: 1.35rem;
            color: var(--accent-gold);
        }

        .progress-wrap {
            margin-top: 14px;
        }

        .progress-header {
            display: flex;
            justify-content: space-between;
            font-size: 0.82rem;
            color: var(--text-muted);
            margin-bottom: 6px;
        }

        .progress-track {
            width: 100%;
            height: 10px;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.12);
            overflow: hidden;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, var(--accent-cyan), var(--accent-teal));
            transition: width 0.25s ease;
        }

        .calendar-section {
            margin-top: 16px;
            padding-top: 12px;
            border-top: 1px solid var(--surface-border);
        }

        .calendar-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
        }

        .calendar-sub {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 8px;
            margin: 10px 0;
            font-size: 0.82rem;
            color: var(--text-muted);
        }

        .calendar-sub > input[type="date"] {
            width: auto;
        }

        .calendar-grid {
            display: grid;
            grid-template-columns: repeat(7, minmax(0, 1fr));
            gap: 6px;
        }

        .calendar-day-btn {
            padding: 7px 4px;
            border-radius: 8px;
            border: 1px solid rgba(144, 224, 239, 0.22);
            background: rgba(4, 19, 39, 0.72);
            color: var(--text-main);
            font-size: 0.8rem;
            cursor: pointer;
        }

        .calendar-day-btn.is-empty {
            visibility: hidden;
            pointer-events: none;
        }

        .calendar-day-btn.is-selected {
            background: var(--accent-teal);
            color: #03152b;
            font-weight: 800;
            border-color: var(--accent-teal);
        }

        .proverb-box {
            margin-top: 14px;
            padding-top: 12px;
            border-top: 1px solid var(--surface-border);
        }

        .proverb-box p {
            margin: 0 0 8px;
            font-style: italic;
            color: #e0fbfc;
        }

        .chop-log-list {
            display: flex;
            flex-direction: column;
            gap: 6px;
            margin-top: 8px;
        }

        .chop-log-item {
            font-size: 0.8rem;
            padding: 7px 10px;
            border-radius: 8px;
            background: var(--surface-card-alt);
            border: 1px solid var(--surface-border);
        }

        /* Sticky Note Board */
        .board-top-bar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
        }

        .board-controls {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
        }

        .sticky-composer {
            margin-bottom: 12px;
        }

        .sticky-composer > input[type="text"] {
            margin-top: 8px;
        }

        .sticky-board {
            position: relative;
            min-height: 320px;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.22);
            background: var(--sticky-board-bg, #023e8a);
            overflow: hidden;
        }

        .sticky-note {
            position: absolute;
            width: 185px;
            min-height: 104px;
            padding: 8px 10px;
            border-radius: 10px;
            color: #06182c;
            font-family: var(--note-font-family);
            box-shadow: 0 8px 18px rgba(0, 0, 0, 0.34);
            cursor: grab;
            user-select: none;
            touch-action: none;
        }

        .sticky-note.is-dragging {
            cursor: grabbing;
            box-shadow: 0 14px 28px rgba(0, 0, 0, 0.5);
        }

        .sticky-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 6px;
        }

        .sticky-delete {
            border: none;
            background: rgba(0, 0, 0, 0.16);
            color: #06182c;
            border-radius: 6px;
            padding: 2px 6px;
            font-size: 0.75rem;
            font-weight: 700;
            cursor: pointer;
        }

        .modal-card .sticky-delete {
            background: rgba(255, 255, 255, 0.16);
            color: #ffffff;
        }

        .sticky-img {
            width: 100%;
            max-height: 92px;
            object-fit: cover;
            border-radius: 6px;
            margin-top: 4px;
        }

        .collage-pattern-grid .sticky-note {
            border-style: solid;
        }

        .collage-pattern-wave .sticky-note {
            border-radius: 16px 6px 16px 6px;
        }

        .collage-pattern-masonry .sticky-note {
            border-left: 4px solid rgba(3, 21, 43, 0.45);
        }

        .collage-pattern-offset .sticky-note {
            border-top: 4px solid rgba(3, 21, 43, 0.45);
        }

        .collage-pattern-split .sticky-note {
            border-right: 4px solid rgba(3, 21, 43, 0.45);
        }

        .collage-pattern-cascade .sticky-note {
            border-bottom: 4px solid rgba(3, 21, 43, 0.45);
        }

        .collage-pattern-mosaic .sticky-note {
            outline: 2px solid rgba(255, 255, 255, 0.45);
        }

        /* Reef Window, Lifeguard Finn, Breathwork & Locker */
        .reef-window {
            background: var(--reef-bg);
            border-color: rgba(255, 255, 255, 0.25);
        }

        .reef-header,
        .finn-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
        }

        .reef-stage {
            display: flex;
            align-items: center;
            justify-content: space-around;
            padding: 18px 12px;
            border-radius: 10px;
            background: rgba(2, 16, 36, 0.34);
            margin: 8px 0;
        }

        .reef-sprite {
            font-size: 2.3rem;
        }

        .sos-box {
            margin: 10px 0;
            padding: 10px 12px;
            border-radius: 10px;
            background: rgba(239, 71, 111, 0.16);
            border: 1px solid rgba(239, 71, 111, 0.45);
            font-size: 0.86rem;
        }

        .sos-box ol {
            margin: 6px 0 0 18px;
            padding: 0;
        }

        .ai-response-box {
            margin: 10px 0;
            padding: 10px;
            border-radius: 10px;
            background: rgba(3, 18, 38, 0.72);
            border: 1px solid rgba(144, 224, 239, 0.28);
            max-height: 260px;
            overflow-y: auto;
            font-size: 0.86rem;
        }

        .breath-card {
            text-align: center;
        }

        .breath-stage {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
            margin: 14px 0;
        }

        .breath-orb {
            width: 72px;
            height: 72px;
            border-radius: 50%;
            background: radial-gradient(circle at 35% 35%, #90e0ef, #0077b6);
            box-shadow: 0 0 24px rgba(0, 180, 216, 0.55);
            transition: transform 0.8s ease-in-out;
        }

        .locker-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-bottom: 10px;
        }

        .shop-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 10px;
        }

        .shop-item,
        .trophy-item {
            background: var(--surface-card-alt);
            border: 1px solid var(--surface-border);
            border-radius: 10px;
            padding: 10px;
            text-align: center;
        }

        .trophy-item {
            opacity: 0.5;
        }

        .trophy-item.unlocked {
            opacity: 1;
            border-color: var(--accent-gold);
        }

        .trophy-icon,
        .shop-item-icon {
            font-size: 1.6rem;
        }

        .trophy-title,
        .shop-item-title {
            font-weight: 700;
            font-size: 0.88rem;
            margin-top: 4px;
        }

        .trophy-desc,
        .shop-item-cost {
            font-size: 0.76rem;
            color: var(--text-muted);
            margin: 2px 0 8px;
        }

        .token-row {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }

        .locker-token {
            padding: 8px 12px;
            border-radius: 8px;
            border: 1px solid var(--surface-border);
            background: var(--surface-card-alt);
            color: var(--text-main);
            font-weight: 700;
            cursor: pointer;
        }

        .locker-token.equipped {
            border-color: var(--accent-teal);
            background: rgba(6, 214, 160, 0.22);
        }

        .simon-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
            max-width: 280px;
            margin-top: 8px;
        }

        .simon-pad {
            padding: 16px;
            border: none;
            border-radius: 10px;
            font-weight: 800;
            color: #03152b;
            cursor: pointer;
        }

        .simon-pad.red { background: #ff595e; }
        .simon-pad.blue { background: #4ea8de; }
        .simon-pad.green { background: #52b788; }
        .simon-pad.yellow { background: #ffca3a; }

        /* Swimmer Search & Wave Board Community */
        .swimmer-result-card {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-top: 10px;
            padding: 10px 12px;
            border-radius: 10px;
            background: var(--surface-card-alt);
            border: 1px solid var(--surface-border);
            cursor: pointer;
        }

        .swimmer-result-card.is-locked-card {
            border-color: var(--accent-danger);
            opacity: 0.85;
        }

        .swimmer-result-meta {
            font-size: 0.84rem;
        }

        .remote-banner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            background: rgba(0, 180, 216, 0.18);
        }

        .community-feed {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-top: 12px;
        }

        .community-post-card {
            border-radius: 12px;
            padding: 12px 14px;
            color: #051629;
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
        }

        .community-post-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
        }

        .community-post-meta {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 6px;
            font-size: 0.8rem;
            font-weight: 700;
        }

        .community-tag-pill {
            padding: 2px 8px;
            border-radius: 999px;
            background: rgba(5, 22, 41, 0.14);
            font-size: 0.72rem;
        }

        .community-post-body {
            margin: 8px 0;
            font-size: 0.9rem;
            white-space: pre-wrap;
            word-break: break-word;
        }

        .community-post-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            font-size: 0.76rem;
        }

        .community-mini-btn {
            border: 1px solid rgba(5, 22, 41, 0.28);
            background: rgba(255, 255, 255, 0.78);
            color: #051629;
            border-radius: 6px;
            padding: 4px 9px;
            font-size: 0.76rem;
            font-weight: 700;
            cursor: pointer;
        }

        .community-replies-box {
            margin-top: 8px;
            padding-top: 8px;
            border-top: 1px solid rgba(5, 22, 41, 0.18);
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .community-reply-item {
            font-size: 0.8rem;
            background: rgba(255, 255, 255, 0.58);
            padding: 5px 8px;
            border-radius: 6px;
        }

        .community-reply-form {
            display: flex;
            gap: 6px;
        }

        .community-reply-input {
            flex: 1 1 auto;
            padding: 5px 8px;
            font-size: 0.8rem;
        }

        @media (max-width: 640px) {
            .stats-row {
                grid-template-columns: 1fr;
            }

            .sticky-note {
                width: 162px;
            }
        }
    </style>
</head>
<body>
    <audio id="fallbackWaveAudio" loop preload="none" class="hidden"></audio>

    <!-- Account Lock Screen Overlay -->
    <div id="accountLockScreen" class="modal-overlay hidden" role="dialog" aria-modal="true" aria-labelledby="lockScreenTitle">
        <div class="modal-card">
            <h2 id="lockScreenTitle">vorTechS WAVE Locked</h2>
            <p class="card-muted-copy">Enter your local account password to unlock your board.</p>
            <div class="control-row">
                <input type="password" id="lockScreenPasswordInput" placeholder="Enter password..." onkeydown="handleLockScreenKey(event)">
                <button type="button" class="action-btn primary" onclick="unlockAccountWithPassword()">Unlock</button>
            </div>
            <p id="lockScreenStatus" class="status-text"></p>
        </div>
    </div>

    <!-- Expanded Sticky Note Modal -->
    <div id="noteModalOverlay" class="modal-overlay hidden" onclick="closeNoteModal(event)">
        <div class="modal-card">
            <div class="modal-header">
                <span id="expandedEmoji" class="modal-emoji">🌟</span>
                <button type="button" class="sticky-delete" onclick="closeNoteModal()">✕</button>
            </div>
            <div id="expandedMediaContainer"></div>
            <p id="expandedText" class="expanded-note-text"></p>
            <div id="expandedTimestamp" class="card-muted-copy"></div>
        </div>
    </div>

    <!-- Expanded Profile Picture Modal -->
    <div id="profilePicModalOverlay" class="modal-overlay hidden" onclick="closeProfilePicModal(event)">
        <div class="modal-card">
            <div class="modal-header">
                <strong id="expandedProfileName">C0DA</strong>
                <button type="button" class="sticky-delete" onclick="closeProfilePicModal()">✕</button>
            </div>
            <div class="avatar-preview-box">
                <img id="expandedProfilePicImg" class="expanded-img hidden" alt="Expanded profile picture">
                <div id="expandedProfilePicFallback" class="avatar-fallback-large">🏄</div>
            </div>
            <p id="expandedProfileCaption" class="card-muted-copy"></p>
        </div>
    </div>

    <!-- Fixed App Ceiling Header -->
    <header id="appCeiling" class="app-ceiling">
        <div class="ceiling-top-row">
            <div class="brand-cluster">
                <button type="button" class="avatar-btn" onclick="openProfilePicModal(event, 'self')" title="View profile avatar">
                    <img id="headerAvatarImg" class="header-avatar hidden" alt="Profile avatar">
                    <span id="headerAvatarFallback">🏄</span>
                </button>
                <div>
                    <div class="brand-title">vorTechS WAVE</div>
                    <div id="timePhaseLabel" class="tide-phase-badge">Dawn Tide (Rising)</div>
                </div>
            </div>

            <div class="clock-cluster">
                <div class="clock-pill">
                    <span class="clock-label">Local</span>
                    <strong id="liveDigitalClock">00:00:00</strong>
                </div>
                <div class="clock-pill">
                    <span class="clock-label">Midnight Reset</span>
                    <strong id="midnightCountdownTimer">00:00:00</strong>
                </div>
            </div>

            <div class="header-actions">
                <button type="button" id="audioToggleBtn" class="action-btn secondary" onclick="toggleAudio()">Audio: Off</button>
                <input type="range" id="volumeSlider" min="0" max="1" step="0.05" value="0.65" aria-label="Ocean audio volume" oninput="updateVolume(this.value)">
                <button type="button" id="visitorToggleBtn" class="action-btn secondary" onclick="toggleVisitorMode()">Swimming</button>
                <button type="button" id="lockToggleBtn" class="action-btn secondary" onclick="toggleAccountLock()">Lock</button>
                <button type="button" id="iceToggleBtn" class="action-btn danger" onclick="toggleICE()">ICE</button>
            </div>
        </div>

        <!-- ICE Emergency Drawer -->
        <div id="iceDrawer" class="ice-drawer hidden">
            <strong>In Case of Emergency (ICE)</strong>
            <p>988 Suicide &amp; Crisis Lifeline (Call or Text 988) • SAMHSA Helpline: 1-800-662-4357 • Local Emergency: 911</p>
        </div>

        <!-- Primary Navigation Tabs -->
        <nav class="main-nav-tabs" aria-label="Primary Views">
            <button type="button" id="navMyTideBtn" class="nav-tab-btn is-active" onclick="switchMainTab('mytide')">My Tide</button>
            <button type="button" id="navWaveBoardBtn" class="nav-tab-btn" onclick="switchMainTab('waveboard')">Wave Board</button>
        </nav>
    </header>

    <main class="app-shell">
        <!-- MY TIDE VIEW -->
        <section id="myTideView" class="view-section">
            <!-- Swimmer Search (Swimming Mode) -->
            <div id="swimmerSearchSection" class="card hidden">
                <h2>Swimming — Find a Swimmer's Board</h2>
                <div class="control-row">
                    <input type="text" id="profileSearchInput" placeholder="Search swimmer handle (e.g. shoreline_kai, beta_surfer)..." onkeydown="handleProfileSearchKey(event)">
                    <button type="button" class="action-btn primary" onclick="runProfileSearch()">Search</button>
                </div>
                <p id="profileSearchStatus" class="status-text"></p>
                <div id="profileResultCard" class="swimmer-result-card hidden" onclick="openSearchedProfileCeiling()">
                    <div class="avatar-btn" onclick="openProfilePicModal(event, 'search')">
                        <img id="searchResultAvatarImg" class="header-avatar hidden" alt="Swimmer avatar">
                        <span id="searchResultAvatarFallback">🏄</span>
                    </div>
                    <div class="swimmer-result-meta">
                        <strong id="profileResultUsername">swimmer</strong>
                        <div>Status: <span id="profileResultSwimming">Swimmer</span> • Start: <span id="profileResultStartDate"></span> • ID: <span id="profileResultId">LOCAL-SWIMMER</span></div>
                        <small id="profileResultActionHint">Click to view BOARD</small>
                    </div>
                </div>
            </div>

            <!-- Remote Preview Banner -->
            <div id="remoteCeilingBanner" class="card remote-banner hidden">
                <strong id="remoteCeilingTitle">Viewing Swimmer's BOARD</strong>
                <button type="button" class="action-btn secondary" onclick="exitRemoteCeiling()">Return to My Board</button>
            </div>

            <!-- Profile, Appearance & Security Card -->
            <div class="card">
                <div class="profile-header-row">
                    <div class="avatar-btn large" onclick="openProfilePicModal(event, 'self')" title="Expand avatar">
                        <img id="cardAvatarImg" class="card-avatar hidden" alt="Your profile picture">
                        <span id="cardAvatarFallback">🏄</span>
                    </div>
                    <div class="profile-fields">
                        <label for="userNameInput">Surfer Handle</label>
                        <input type="text" id="userNameInput" value="C0DA" onchange="updateUserName(this.value)">
                        <div class="control-row">
                            <label class="action-btn secondary file-label">
                                Upload Avatar
                                <input type="file" id="profilePicInput" accept="image/*" class="hidden" onchange="handleProfilePicSelect(event)">
                            </label>
                            <button type="button" class="action-btn secondary" onclick="clearProfilePic()">Clear Avatar</button>
                        </div>
                    </div>
                </div>

                <!-- Color Customizers -->
                <div class="color-picker-grid">
                    <label>Ceiling Color <input type="color" id="ceilingColorPicker" value="#0096c7" onchange="setCeilingColor(this.value)"></label>
                    <label>Board Color <input type="color" id="stickyBoardColorPicker" value="#023e8a" onchange="setStickyBoardColor(this.value)"></label>
                    <label>Reef Color <input type="color" id="reefColorPicker" value="#023e8a" onchange="setReefColor(this.value)"></label>
                </div>

                <!-- Local Account Password & Lock -->
                <div class="security-box">
                    <div id="accountSecurityBadge" class="status-badge">Password: Not Set | Screen: Unlocked</div>
                    <div class="control-row">
                        <input type="password" id="newPasswordInput" placeholder="Set local password (4+ chars)..." onkeydown="handleNewPasswordKey(event)">
                        <button type="button" class="action-btn primary" onclick="saveAccountPassword()">Save Password</button>
                        <button type="button" class="action-btn secondary" onclick="toggleAccountLock()">Lock Account</button>
                    </div>
                    <p id="authStatusText" class="status-text">Unlocked.</p>
                </div>
            </div>

            <!-- Streak, Stats & Milestone Calendar -->
            <div class="card">
                <div class="stats-row">
                    <div class="stat-box">
                        <span>Days on Tide</span>
                        <strong id="streakCount">1</strong>
                    </div>
                    <div class="stat-box">
                        <span>Shells</span>
                        <strong id="shellCount">15</strong>
                    </div>
                    <div class="stat-box">
                        <span>Extra Lives</span>
                        <strong id="lifeCount">3</strong>
                    </div>
                </div>

                <div class="progress-wrap">
                    <div class="progress-header">
                        <span>30-Day Horizon Progress</span>
                        <strong id="progressPercent">0%</strong>
                    </div>
                    <div class="progress-track">
                        <div id="progressBar" class="progress-fill" style="width:0%"></div>
                    </div>
                </div>

                <div class="calendar-section">
                    <div class="calendar-header">
                        <button type="button" class="action-btn secondary" onclick="changeCalendarMonth(-1)">◀</button>
                        <strong id="calendarMonthLabel">Month Year</strong>
                        <button type="button" class="action-btn secondary" onclick="changeCalendarMonth(1)">▶</button>
                    </div>
                    <div class="calendar-sub">
                        Start Date: <strong id="selectedStartDateBadge"></strong>
                        <input type="date" id="startDateInput" aria-label="Start Date" onchange="updateStartDate()">
                    </div>
                    <div id="milestoneCalendarGrid" class="calendar-grid"></div>
                </div>

                <div class="proverb-box">
                    <p id="proverbText"></p>
                    <button type="button" class="action-btn secondary" onclick="rotateProverb()">Next Tide Proverb</button>
                </div>
            </div>

            <!-- Course Set (Tide Pledge), Evening Debrief, Chop Log & Deck Savings -->
            <div class="card">
                <h2>Course Set &amp; Evening Debrief</h2>
                <div class="control-row">
                    <input type="text" id="pledgeNoteInput" placeholder="Morning course setting (next 24h focus)...">
                    <label class="inline-check">
                        <input type="checkbox" id="pledgePostCheckbox"> Post to Wave Board
                    </label>
                    <button type="button" class="action-btn primary" onclick="logTidePledge(document.getElementById('pledgeNoteInput').value, document.getElementById('pledgePostCheckbox').checked)">Set Course</button>
                </div>
                <p id="pledgeStatusText" class="status-text">No course set yet today.</p>

                <div class="control-row">
                    <input type="text" id="debriefNoteInput" placeholder="Evening debrief (how did you hold your heading today?)...">
                    <label class="inline-check">
                        <input type="checkbox" id="debriefPostCheckbox"> Post to Wave Board
                    </label>
                    <button type="button" class="action-btn secondary" onclick="logEveningDebrief(document.getElementById('debriefNoteInput').value, document.getElementById('debriefPostCheckbox').checked)">Log Debrief</button>
                </div>
                <p id="debriefStatusText" class="status-text">No evening debrief logged yet today.</p>

                <h3>Chop &amp; Trigger Log</h3>
                <div class="control-row">
                    <input type="text" id="chopTriggerInput" placeholder="Trigger (stress, boredom, social)...">
                    <input type="number" id="chopIntensityInput" min="1" max="10" value="5" aria-label="Chop intensity 1 to 10">
                    <input type="text" id="chopCopingInput" placeholder="Coping move used...">
                    <label class="inline-check">
                        <input type="checkbox" id="chopPostCheckbox"> Post to Wave Board
                    </label>
                    <button type="button" class="action-btn primary" onclick="logChopTrigger(document.getElementById('chopTriggerInput').value, document.getElementById('chopIntensityInput').value, document.getElementById('chopCopingInput').value, document.getElementById('chopPostCheckbox').checked)">Log Chop</button>
                </div>
                <div id="chopLogList" class="chop-log-list"></div>

                <h3>Deck Savings (Daily Rate × Days on Tide)</h3>
                <div class="control-row">
                    <input type="number" id="dailyMoneyInput" min="0" step="0.01" placeholder="Daily $ saved" aria-label="Daily money saved">
                    <input type="number" id="dailyHoursInput" min="0" step="0.5" placeholder="Daily hrs reclaimed" aria-label="Daily hours reclaimed">
                    <input type="text" id="customUnitInput" placeholder="Custom counter label" aria-label="Custom counter label">
                    <input type="number" id="dailyCustomInput" min="0" step="1" placeholder="Daily custom count" aria-label="Daily custom count">
                    <button type="button" class="action-btn secondary" onclick="updateDeckSavingsConfig({ dailyMoney: document.getElementById('dailyMoneyInput').value, dailyHours: document.getElementById('dailyHoursInput').value, customUnit: document.getElementById('customUnitInput').value, dailyCustom: document.getElementById('dailyCustomInput').value })">Save Rates</button>
                </div>
                <p id="deckSavingsSummary" class="status-text">$0.00 saved • 0 hrs reclaimed • 0 Setbacks Avoided</p>
            </div>

            <!-- Sticky Note Board -->
            <div class="card">
                <div class="board-top-bar">
                    <h2 id="boardSectionTitle">C0DA's BOARD</h2>
                    <div class="board-controls">
                        <button type="button" id="collageBtn" class="action-btn secondary" onclick="setCollageBoardMode()">Collage: Grid</button>
                        <button type="button" id="shuffleBtn" class="action-btn secondary" onclick="setShuffleBoardMode()">Shuffle</button>
                        <button type="button" id="typewriterBtn" class="action-btn secondary" onclick="setNoteFontStyle('typewriter')">Typewriter</button>
                        <button type="button" id="stencilBtn" class="action-btn secondary" onclick="setNoteFontStyle('stencil')">Stencil</button>
                        <button type="button" id="serifBtn" class="action-btn secondary" onclick="setNoteFontStyle('serif')">Serif</button>
                        <button type="button" id="standardFontBtn" class="action-btn secondary" onclick="setNoteFontStyle('standard')">Default Font</button>
                    </div>
                </div>

                <div class="sticky-composer">
                    <textarea id="stickyInput" rows="2" placeholder="Pin a note to your board..." onkeydown="handleStickyKey(event)"></textarea>
                    <div class="control-row">
                        <input type="text" id="stickyAuthorInput" placeholder="Signature (optional)">
                        <select id="stickyEmojiSelect" aria-label="Note emoji">
                            <option value="🌟">🌟</option>
                            <option value="🌊">🌊</option>
                            <option value="🏄">🏄</option>
                            <option value="⚓">⚓</option>
                            <option value="🐚">🐚</option>
                        </select>
                        <select id="stickyColorSelect" aria-label="Note color">
                            <option value="#ffd166">Sun Gold</option>
                            <option value="#06d6a0">Seafoam</option>
                            <option value="#70d6ff">Sky Tide</option>
                            <option value="#ff9770">Coral</option>
                        </select>
                        <label class="action-btn secondary file-label">
                            <span id="fileLabelText">Attach Photo from Device</span>
                            <input type="file" id="stickyFileInput" accept="image/*" class="hidden" onchange="handleFileSelect(event)">
                        </label>
                        <button type="button" class="action-btn primary" onclick="addStickyNote()">Pin Note</button>
                    </div>
                    <input type="text" id="stickySearchInput" placeholder="Filter board notes (Esc to clear)..." oninput="renderUI()" onkeydown="handleSearchKey(event)">
                </div>

                <div id="stickyBoard" class="sticky-board"></div>
            </div>

            <!-- Reef Window -->
            <div id="reefWindow" class="card reef-window">
                <div class="reef-header">
                    <h2>Reef Window</h2>
                    <span id="oceanZoneBadge" class="status-badge">Sunlight Zone</span>
                </div>
                <div class="reef-stage">
                    <span id="equippedBoardDisplay" class="reef-sprite">🪵</span>
                    <span id="creatureDisplay" class="reef-sprite">🐠</span>
                    <span id="equippedLureDisplay" class="reef-sprite">🪱</span>
                </div>
                <p id="creatureStatus" class="status-text"></p>
            </div>

            <!-- Lifeguard Finn & Rip Current SOS -->
            <div class="card">
                <div class="finn-header">
                    <h2>Lifeguard Finn — Craving Coach</h2>
                    <button type="button" class="action-btn danger" onclick="toggleSOSInstructions()">Rip Current SOS</button>
                </div>

                <div id="sosInstructions" class="sos-box hidden">
                    <strong>Rip Current SOS Protocol:</strong>
                    <ol>
                        <li>Stop fighting the current — don't panic or argue with the urge.</li>
                        <li>Change your physical state right now (cold water on face, step outside, move rooms).</li>
                        <li>Run one full cycle of the Tidal Breathwork Pacer below.</li>
                        <li>Message a trusted anchor or talk it through with Lifeguard Finn.</li>
                    </ol>
                </div>

                <div id="aiResponseBox" class="ai-response-box hidden"></div>

                <div class="control-row">
                    <input type="text" id="aiPromptInput" placeholder="Talk straight to Lifeguard Finn (trigger, urge 1-10)..." onkeydown="handleAiKey(event)">
                    <button type="button" id="consultFinnBtn" class="action-btn primary" onclick="runAiQuery()">Ask Finn</button>
                    <button type="button" class="action-btn secondary" onclick="resetFinnChat()">Reset</button>
                </div>
            </div>

            <!-- Tidal Breathwork Pacer -->
            <div class="card breath-card">
                <h2>Tidal Breathwork (4-7-8 Pacer)</h2>
                <div class="breath-stage">
                    <div id="breathOrb" class="breath-orb"></div>
                    <strong id="breathLabel">Ready</strong>
                </div>
                <button type="button" id="breathToggleBtn" class="action-btn primary" onclick="toggleBreathwork()">Start Tidal Pacer</button>
            </div>

            <!-- Locker, Bait Shop, Aquarium, Trophies & Bored Breakers -->
            <div class="card">
                <h2>Tide Locker &amp; Bored Breakers</h2>
                <div class="locker-tabs">
                    <button type="button" id="tabHubBtn" class="action-btn primary flex-one" onclick="switchLockerTab('hub')">Hub</button>
                    <button type="button" id="tabBaitshopBtn" class="action-btn secondary flex-one" onclick="switchLockerTab('baitshop')">Bait Shop</button>
                    <button type="button" id="tabAquariumBtn" class="action-btn secondary flex-one" onclick="switchLockerTab('aquarium')">Aquarium</button>
                    <button type="button" id="tabLockerBtn" class="action-btn secondary flex-one" onclick="switchLockerTab('locker')">Gear</button>
                    <button type="button" id="tabTrophiesBtn" class="action-btn secondary flex-one" onclick="switchLockerTab('trophies')">Trophies</button>
                    <button type="button" id="tabBoredbreakersBtn" class="action-btn secondary flex-one" onclick="switchLockerTab('boredbreakers')">Bored Breakers</button>
                </div>

                <div id="lockerHubView">
                    <p class="card-muted-copy">Earn Shells by holding your course and check your boards, aquariums, trophies, or quick grounders.</p>
                </div>

                <div id="lockerBaitshopView" class="hidden">
                    <h3>Boards</h3>
                    <div id="boardShopGrid" class="shop-grid"></div>
                    <h3>Lures</h3>
                    <div id="lureShopGrid" class="shop-grid"></div>
                </div>

                <div id="lockerAquariumView" class="hidden">
                    <div id="aquariumList" class="shop-grid"></div>
                </div>

                <div id="lockerBoxView" class="hidden">
                    <h3>Equipped Boards</h3>
                    <div id="ownedBoardsRow" class="token-row"></div>
                    <h3>Equipped Lures</h3>
                    <div id="ownedLuresRow" class="token-row"></div>
                </div>

                <div id="lockerTrophiesView" class="hidden">
                    <div id="trophyGrid" class="shop-grid"></div>
                </div>

                <div id="lockerBoredbreakersView" class="hidden">
                    <h3>Tide Coin Flip / Compass Check</h3>
                    <div class="control-row">
                        <input type="text" id="queryCornerInput" placeholder="Ask a yes/no check...">
                        <button type="button" class="action-btn primary" onclick="askQueryCorner()">Ask</button>
                    </div>
                    <p id="queryCornerAnswer" class="status-text"></p>

                    <h3>Swell Simon</h3>
                    <button type="button" class="action-btn secondary" onclick="startSimonGame()">Start Simon Round</button>
                    <p id="simonStatus" class="status-text">Press Start Simon Round to begin.</p>
                    <div class="simon-grid">
                        <button type="button" class="simon-pad red" onclick="pressSimonPad(0)">Red</button>
                        <button type="button" class="simon-pad blue" onclick="pressSimonPad(1)">Blue</button>
                        <button type="button" class="simon-pad green" onclick="pressSimonPad(2)">Green</button>
                        <button type="button" class="simon-pad yellow" onclick="pressSimonPad(3)">Yellow</button>
                    </div>
                </div>
            </div>
        </section>

        <!-- WAVE BOARD COMMUNITY VIEW -->
        <section id="waveBoardView" class="view-section hidden">
            <div class="card">
                <div class="board-top-bar">
                    <h2>Wave Board — Swimmer Feed</h2>
                    <span id="communityPostCountBadge" class="status-badge">0 Notes</span>
                </div>
                <textarea id="communityNoteInput" rows="2" placeholder="Share a tide check-in, shout-out, or anchor request..." onkeydown="handleCommunityKey(event)"></textarea>
                <div class="control-row">
                    <input type="text" id="communityRecipientInput" placeholder="To (@Everyone or @handle)">
                    <select id="communityTagSelect" aria-label="Post tag">
                        <option value="Shout-Out">Shout-Out</option>
                        <option value="Check-In">Check-In</option>
                        <option value="Anchor">Anchor</option>
                        <option value="Tide Pledge">Tide Pledge</option>
                        <option value="Evening Debrief">Evening Debrief</option>
                        <option value="Chop Log">Chop Log</option>
                    </select>
                    <select id="communityEmojiSelect" aria-label="Post emoji">
                        <option value="🌊">🌊</option>
                        <option value="🤙">🤙</option>
                        <option value="🏄">🏄</option>
                        <option value="⚓">⚓</option>
                    </select>
                    <select id="communityColorSelect" aria-label="Post card color">
                        <option value="#70d6ff">Sky Tide</option>
                        <option value="#06d6a0">Seafoam</option>
                        <option value="#ffd166">Sun Gold</option>
                        <option value="#ff9770">Coral</option>
                    </select>
                    <button type="button" class="action-btn primary" onclick="addCommunityPost()">Post Note</button>
                </div>
                <div class="control-row">
                    <button type="button" id="communityFilterAllBtn" class="action-btn secondary is-active" onclick="setCommunityFilter('all')">All Notes</button>
                    <button type="button" id="communityFilterMentionsBtn" class="action-btn secondary" onclick="setCommunityFilter('mentions')">For Me &amp; Everyone</button>
                    <input type="text" id="communitySearchInput" placeholder="Search community notes..." oninput="renderCommunityBoard()">
                </div>
                <div id="communityFeedList" class="community-feed"></div>
            </div>
        </section>
    </main>

    <script>
        const WAVE_STORAGE_KEY = 'vortechs_wave_state_v1';
        const REEF_COLOR_STORAGE_KEY = 'vortechs_wave_reef_color_v1';
        const DEFAULT_REEF_COLOR = '#023e8a';
        const DEFAULT_CEILING_COLOR = '#0096c7';
        const DEFAULT_STICKY_BOARD_COLOR = '#023e8a';
        const OLLAMA_URL = 'http://localhost:11434/api/chat';
        const OLLAMA_MODEL = 'llama3.2';

        const FINN_SYSTEM_PROMPT = [
            'You are Lifeguard Finn, a direct, grounded local craving coach inside vorTechS WAVE.',
            'Help users talk through cravings step by step.',
            'Be positive and encouraging about real effort and honesty, but never be a yes-bot or kiss-up.',
            'Push back calmly when someone rationalizes or tries to excuse a craving.',
            'Include factual, plain-spoken downsides and risks of drug use (such as tolerance, rebound anxiety/mood/sleep disruption, impaired judgment, financial/relationship strain, or medical/overdose risk) without lecturing or shaming.',
            'Give concrete, practical next steps to ride out the urge right now.'
        ].join(' ');

        function makeSeedAvatarDataUri(bgTop, bgBottom, accent, glyph, visorColor) {
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bgTop}"/><stop offset="100%" stop-color="${bgBottom}"/></linearGradient></defs><rect width="64" height="64" rx="32" fill="url(#g)"/><circle cx="32" cy="25" r="11" fill="#ffe0bd"/><path d="M14 54c2-11 10-17 18-17s16 6 18 17" fill="${accent}"/><rect x="22" y="21" width="20" height="6" rx="3" fill="${visorColor}" opacity="0.9"/><text x="50" y="18" font-size="13">${glyph}</text></svg>`;
            return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
        }

        const SEED_AVATAR_KAI = makeSeedAvatarDataUri('#00b4d8', '#023e8a', '#ffd166', '🌅', '#03152b');
        const SEED_AVATAR_MAYA = makeSeedAvatarDataUri('#06d6a0', '#0077b6', '#ff9770', '🐚', '#1d3557');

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
                authorAvatar: SEED_AVATAR_KAI,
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
                authorAvatar: SEED_AVATAR_MAYA,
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

        function getSeedAvatarForAuthor(authorName) {
            const clean = String(authorName || '').trim().toLowerCase();
            if (clean === 'shoreline_kai') return SEED_AVATAR_KAI;
            if (clean === 'reef_maya') return SEED_AVATAR_MAYA;
            return null;
        }

        function logTidePledge(noteText = '', postToWaveBoard = false) {
            if (isAccountLocked()) return;
            playSfx('chime');
            const cleanNote = String(noteText || '').trim() || 'Setting my course for the next 24 hours on the water.';
            const today = todayIsoDate();
            appState.dailyPledge.lastPledgeDate = today;
            appState.dailyPledge.lastPledgeNote = cleanNote;

            if (postToWaveBoard) {
                const author = (appState.userName || 'C0DA').trim() || 'C0DA';
                appState.communityPosts.unshift({
                    id: `wave-${Date.now()}`,
                    author,
                    authorAvatar: appState.profilePicture || null,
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
                const author = (appState.userName || 'C0DA').trim() || 'C0DA';
                appState.communityPosts.unshift({
                    id: `wave-${Date.now()}`,
                    author,
                    authorAvatar: appState.profilePicture || null,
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
                const author = (appState.userName || 'C0DA').trim() || 'C0DA';
                appState.communityPosts.unshift({
                    id: `wave-${Date.now()}`,
                    author,
                    authorAvatar: appState.profilePicture || null,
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
                reefEl.style.backgroundImage = 'none';
                reefEl.style.backgroundColor = chosen;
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
            try {
                window.localStorage.setItem(REEF_COLOR_STORAGE_KEY, color);
            } catch (_) {}
            applyReefColor(color);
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

            const author = (appState.userName || 'C0DA').trim() || 'C0DA';
            appState.communityPosts.unshift({
                id: `wave-${Date.now()}`,
                author,
                authorAvatar: appState.profilePicture || null,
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
                const avatarSrc = post.authorAvatar || getSeedAvatarForAuthor(post.author);
                const avatarHtml = avatarSrc
                    ? `<img src="${escapeHtml(avatarSrc)}" alt="${escapeHtml(post.author || 'Swimmer')} avatar" style="width:28px;height:28px;border-radius:50%;object-fit:cover;border:2px solid rgba(5,22,41,0.35);">`
                    : `<span style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:rgba(5,22,41,0.16);font-size:0.9rem;">${escapeHtml(post.emoji || '🌊')}</span>`;

                const repliesHtml = (post.replies || []).map((rep) => `
                    <div class="community-reply-item">
                        <strong>${escapeHtml(rep.author)}:</strong> ${escapeHtml(rep.text)}
                    </div>
                `).join('');

                return `
                    <article class="community-post-card" style="background:${escapeHtml(post.color || '#70d6ff')};">
                        <div class="community-post-header">
                            <div class="community-post-meta">
                                ${avatarHtml}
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
            applyAvatarSlot('searchResultAvatarImg', 'searchResultAvatarFallback', getSeedAvatarForAuthor(query));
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
            appState.accountLocked = false;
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
                        authorAvatar: p.authorAvatar || getSeedAvatarForAuthor(p.author),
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

        function renderPledgeChopAndSavings(days) {
            const pledgeStatusEl = document.getElementById('pledgeStatusText');
            if (pledgeStatusEl) {
                if (appState.dailyPledge?.lastPledgeDate) {
                    pledgeStatusEl.textContent = `Course set (${appState.dailyPledge.lastPledgeDate}): "${appState.dailyPledge.lastPledgeNote}"`;
                } else {
                    pledgeStatusEl.textContent = 'No course set yet today.';
                }
            }

            const debriefStatusEl = document.getElementById('debriefStatusText');
            if (debriefStatusEl) {
                if (appState.dailyPledge?.lastDebriefDate) {
                    debriefStatusEl.textContent = `Debrief logged (${appState.dailyPledge.lastDebriefDate}): "${appState.dailyPledge.lastDebriefNote}"`;
                } else {
                    debriefStatusEl.textContent = 'No evening debrief logged yet today.';
                }
            }

            const chopListEl = document.getElementById('chopLogList');
            if (chopListEl) {
                const logs = Array.isArray(appState.chopLogs) ? appState.chopLogs.slice(0, 6) : [];
                chopListEl.innerHTML = logs.length
                    ? logs.map((item) => `
                        <div class="chop-log-item">
                            <strong>${escapeHtml(item.trigger)}</strong> (${Number(item.intensity) || 5}/10) • ${escapeHtml(item.at || '')} — <em>${escapeHtml(item.coping)}</em>
                        </div>
                    `).join('')
                    : '<p class="card-muted-copy">No chop logs recorded yet.</p>';
            }

            const moneyInput = document.getElementById('dailyMoneyInput');
            if (moneyInput && document.activeElement !== moneyInput && appState.deckSavings?.dailyMoney) {
                moneyInput.value = appState.deckSavings.dailyMoney;
            }
            const hoursInput = document.getElementById('dailyHoursInput');
            if (hoursInput && document.activeElement !== hoursInput && appState.deckSavings?.dailyHours) {
                hoursInput.value = appState.deckSavings.dailyHours;
            }
            const unitInput = document.getElementById('customUnitInput');
            if (unitInput && document.activeElement !== unitInput && appState.deckSavings?.customUnit) {
                unitInput.value = appState.deckSavings.customUnit;
            }
            const customInput = document.getElementById('dailyCustomInput');
            if (customInput && document.activeElement !== customInput && appState.deckSavings?.dailyCustom) {
                customInput.value = appState.deckSavings.dailyCustom;
            }

            const savingsSummaryEl = document.getElementById('deckSavingsSummary');
            if (savingsSummaryEl) {
                const totals = computeDeckSavings(days);
                savingsSummaryEl.textContent = `$${totals.moneySaved.toFixed(2)} saved • ${totals.hoursSaved} hrs reclaimed • ${totals.customSaved} ${totals.customUnit}`;
            }
        }

        function renderLockerViews(days) {
            const boardShopGrid = document.getElementById('boardShopGrid');
            if (boardShopGrid) {
                boardShopGrid.innerHTML = BOARDS.map((b) => {
                    const owned = appState.ownedBoards.includes(b.id);
                    const equipped = appState.equippedBoard === b.id;
                    const label = equipped ? 'Equipped' : owned ? 'Equip' : `Buy (${b.cost})`;
                    const disabled = !owned && appState.shells < b.cost;
                    return `<div class="shop-item">
                        <div class="shop-item-icon">${escapeHtml(b.icon)}</div>
                        <div class="shop-item-title">${escapeHtml(b.title)}</div>
                        <div class="shop-item-cost">${owned ? 'Owned' : `${b.cost} Shells`}</div>
                        <button type="button" class="action-btn ${equipped ? 'is-active' : 'primary'}" ${disabled ? 'disabled' : ''} onclick="buyOrEquipBoard('${escapeHtml(b.id)}')">${label}</button>
                    </div>`;
                }).join('');
            }

            const lureShopGrid = document.getElementById('lureShopGrid');
            if (lureShopGrid) {
                lureShopGrid.innerHTML = LURES.map((l) => {
                    const owned = appState.ownedLures.includes(l.id);
                    const equipped = appState.equippedLure === l.id;
                    const label = equipped ? 'Equipped' : owned ? 'Equip' : `Buy (${l.cost})`;
                    const disabled = !owned && appState.shells < l.cost;
                    return `<div class="shop-item">
                        <div class="shop-item-icon">${escapeHtml(l.icon)}</div>
                        <div class="shop-item-title">${escapeHtml(l.title)}</div>
                        <div class="shop-item-cost">${owned ? 'Owned' : `${l.cost} Shells`}</div>
                        <button type="button" class="action-btn ${equipped ? 'is-active' : 'primary'}" ${disabled ? 'disabled' : ''} onclick="buyOrEquipLure('${escapeHtml(l.id)}')">${label}</button>
                    </div>`;
                }).join('');
            }

            const aquariumList = document.getElementById('aquariumList');
            if (aquariumList) {
                aquariumList.innerHTML = CREATURES.map((c) => {
                    const unlocked = days >= c.days;
                    return `<div class="trophy-item ${unlocked ? 'unlocked' : ''}">
                        <div class="trophy-icon">${unlocked ? escapeHtml(c.icon) : '🔒'}</div>
                        <div class="trophy-title">${escapeHtml(c.name)}</div>
                        <div class="trophy-desc">${escapeHtml(c.zone)} • Day ${c.days}</div>
                    </div>`;
                }).join('');
            }

            const ownedBoardsRow = document.getElementById('ownedBoardsRow');
            if (ownedBoardsRow) {
                ownedBoardsRow.innerHTML = appState.ownedBoards.map((id) => {
                    const b = BOARDS.find((item) => item.id === id) || BOARDS[0];
                    const equipped = appState.equippedBoard === b.id;
                    return `<button type="button" class="locker-token ${equipped ? 'equipped' : ''}" onclick="buyOrEquipBoard('${escapeHtml(b.id)}')">${escapeHtml(b.icon)} ${escapeHtml(b.title)}</button>`;
                }).join('');
            }

            const ownedLuresRow = document.getElementById('ownedLuresRow');
            if (ownedLuresRow) {
                ownedLuresRow.innerHTML = appState.ownedLures.map((id) => {
                    const l = LURES.find((item) => item.id === id) || LURES[0];
                    const equipped = appState.equippedLure === l.id;
                    return `<button type="button" class="locker-token ${equipped ? 'equipped' : ''}" onclick="buyOrEquipLure('${escapeHtml(l.id)}')">${escapeHtml(l.icon)} ${escapeHtml(l.title)}</button>`;
                }).join('');
            }

            const trophyGrid = document.getElementById('trophyGrid');
            if (trophyGrid) {
                trophyGrid.innerHTML = TROPHIES.map((t) => {
                    const unlocked = days >= t.days;
                    return `<div class="trophy-item ${unlocked ? 'unlocked' : ''}">
                        <div class="trophy-icon">${escapeHtml(t.icon)}</div>
                        <div class="trophy-title">${escapeHtml(t.title)}</div>
                        <div class="trophy-desc">${escapeHtml(t.desc)}</div>
                    </div>`;
                }).join('');
            }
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
            renderPledgeChopAndSavings(days);
            renderLockerViews(days);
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

            const startDateInput = document.getElementById('startDateInput');
            if (startDateInput && document.activeElement !== startDateInput && appState.startDate) {
                startDateInput.value = appState.startDate;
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
                const filtered = sourceNotes.filter((n) => {
                    if (!filterText) return true;
                    return (
                        String(n.text || '').toLowerCase().includes(filterText) ||
                        String(n.author || '').toLowerCase().includes(filterText)
                    );
                });

                boardEl.innerHTML = filtered.map((n, idx) => {
                    const pos = (typeof n.x === 'number' && typeof n.y === 'number')
                        ? { x: n.x, y: n.y }
                        : computeDefaultNotePosition(idx);
                    const z = Number(n.zIndex) || (10 + idx);
                    return `<div class="sticky-note" style="left:${pos.x}px;top:${pos.y}px;z-index:${z};background:${escapeHtml(n.color || '#ffd166')};" onpointerdown="onNotePointerDown(event, '${escapeHtml(n.id)}')">
                        <div class="sticky-header">
                            <span>${escapeHtml(n.emoji || '🌟')} <strong>${escapeHtml(n.author || 'Surfer')}</strong></span>
                            <button type="button" class="sticky-delete" title="Delete note" onclick="deleteStickyNote('${escapeHtml(n.id)}', event)">✕</button>
                        </div>
                        ${n.image ? `<img src="${escapeHtml(n.image)}" class="sticky-img" alt="Attached note image">` : ''}
                        <div style="margin-top:6px;white-space:pre-wrap;word-break:break-word;font-size:0.84rem;">${escapeHtml(n.text || '')}</div>
                    </div>`;
                }).join('');
            }
        }

        document.addEventListener('pointermove', handleGlobalPointerMove);
        document.addEventListener('pointerup', handleGlobalPointerUp);
        window.addEventListener('resize', syncHeaderBodyOffset);

        document.addEventListener('DOMContentLoaded', () => {
            loadState();
            updateClocks();
            renderUI();
            renderFinnThread();
            syncHeaderBodyOffset();
            setInterval(updateClocks, 1000);
        });
    </script>
</body>
</html>
