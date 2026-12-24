// Mapping from GitHub repository name (lowercase) to DOM ID suffix
const repoMap = {
  'adaptive-brightness-linux': 'adaptive-brightness-linux',
  'leantype': 'leantype',
  'leantype-cjk-plugin': 'leantype-cjk-plugin',
  'leantype-gif-plugin': 'leantype-gif-plugin',
  'leantype-handwriting-plugin': 'leantype-handwriting-plugin',
  'leantype-ocr-plugin': 'leantype-ocr-plugin',
  'leantype-offline-ai-plugin': 'leantype-offline-ai-plugin',
  'leantype-soundpacks': 'leantype-soundpacks',
  'leantype-language-packs': 'leantype-language-packs',
  'leantype-swipe-plugin': 'leantype-swipe-plugin',
  'leantype-dictionaries': 'leantype-dictionaries',
  'leantype-translation-plugin': 'leantype-translation-plugin',
  'leantype-voice-plugin': 'leantype-voice-plugin',
  'leantype-whisper-models': 'leantype-whisper-models',
  'ltvlauncher': 'ltvlauncher',
  'l2tvlauncher': 'l2tvlauncher',
  'lwidget': 'lwidget',
  'rdtube': 'rdtube',
  'leanfiles': 'leanfiles'
};

// Database mapping of repositories to their screenshot files and raw URL paths
const repoScreenshots = {
  'leantype': {
    baseUrl: 'https://raw.githubusercontent.com/LeanBitLab/LeanType/main/docs/images/',
    files: ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png']
  },
  'ltvlauncher': {
    baseUrl: 'https://raw.githubusercontent.com/leanbitlab-org/LtvLauncher/master/docs/images/',
    files: ['screenshot_1.png', 'screenshot_2.png', 'screenshot_3.png', 'screenshot_4.png']
  },
  'l2tvlauncher': {
    baseUrl: 'https://raw.githubusercontent.com/LeanBitLab/L2TvLauncher/master/docs2/images/',
    files: ['screenshot_1.webp', 'screenshot_2.webp', 'screenshot_3.webp', 'screenshot_4.webp', 'screenshot_5.webp', 'screenshot_6.webp']
  },
  'lwidget': {
    baseUrl: 'https://raw.githubusercontent.com/LeanBitLab/Lwidget/main/docs/images/',
    files: ['1.png', '2.png', '3.png', '4.png', '5.png']
  },
  'adaptive-brightness-linux': {
    baseUrl: 'https://raw.githubusercontent.com/LeanBitLab/adaptive-brightness-linux/master/docs/screenshots/',
    files: ['1.png', '2.png']
  },
  'rdtube': {
    baseUrl: 'https://raw.githubusercontent.com/LeanBitLab/RdTube/main/docs/images/',
    files: ['R1.png', 'R2.png', 'R3.png', 'R4.png', 'R5.png']
  },
  'leanfiles': {
    baseUrl: 'https://raw.githubusercontent.com/LeanBitLab/LeanFiles/main/docs2/images/',
    files: ['home.png', 'side-panel.png', 'file-list.png', 'dual-panel.png', 'video-player.png', 'analyzer.png']
  }
};

// Config mapping of repositories to their raw README files and features section headers
const readmeConfig = {
  'leantype': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/LeanType/main/README.md',
    header: "## What's New in LeanType"
  },
  'ltvlauncher': {
    url: 'https://raw.githubusercontent.com/leanbitlab-org/LtvLauncher/master/README.md',
    header: "## Key Features & Enhancements"
  },
  'lwidget': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/Lwidget/main/README.md',
    header: "## Features"
  },
  'leantype-handwriting-plugin': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/Leantype-Handwriting-Plugin/main/README.md',
    header: "## How it works"
  },
  'leantype-translation-plugin': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/Leantype-Translation-Plugin/main/README.md',
    header: "## How it works"
  },
  'leantype-voice-plugin': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/LeanType-Voice-Plugin/master/README.md',
    header: "## Architecture"
  },
  'leantype-whisper-models': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/leantype-whisper-models/main/README.md',
    header: "## Why build the models here"
  },
  'leantype-ocr-plugin': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/LeanType-OCR-Plugin/main/README.md',
    header: "## ✨ Features"
  },
  'leantype-offline-ai-plugin': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/LeanType-Offline-AI-Plugin/main/README.md',
    header: "## ✨ Features"
  },
  'leantype-soundpacks': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/LeanType-SoundPacks/main/README.md',
    header: "## 🎵 Available Official Packs"
  },
  'leantype-language-packs': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/LeanType-Language-Packs/main/README.md',
    header: "## 📥 Getting a Language Pack"
  },
  'leantype-swipe-plugin': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/LeanType-Swipe-Plugin/main/README.md',
    header: "## Install"
  },
  'leantype-dictionaries': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/LeanType-Dictionaries/main/README.md',
    header: "## 📥 Getting a Dictionary"
  },
  'leantype-cjk-plugin': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/LeanType-CJK-Plugin/master/README.md',
    header: "### Key Highlights"
  },
  'leantype-gif-plugin': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/LeanType-Gif-Plugin/main/README.md',
    header: "## ✨ Features"
  },
  'adaptive-brightness-linux': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/adaptive-brightness-linux/master/README.md',
    header: "## 🚀 Key Features"
  },
  'rdtube': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/RdTube/main/README.md',
    header: "## Features"
  },
  // The Features sections of the next two are tables, which extractFeatures cannot read
  'l2tvlauncher': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/L2TvLauncher/master/README.md',
    header: "## Why L2TvLauncher"
  },
  'leanfiles': {
    url: 'https://raw.githubusercontent.com/LeanBitLab/LeanFiles/main/README.md',
    header: "## Why LeanFiles"
  }
};

// Static features backup database to serve as fallbacks in case of rate limits or offline state
const fallbackFeatures = {
  'l2tvlauncher': [
    '<strong>Ultra lightweight</strong> - A 0.5 MB download, written fully in Kotlin.',
    '<strong>Private and ad-free</strong> - No analytics, tracking or ads.',
    '<strong>Continue Watching</strong> - Resume shows and films, with their posters, on the home screen.',
    '<strong>Your layout and look</strong> - Rows, grids and categories, or a large clock, in 6 themes.',
    '<strong>Built-in updates</strong> - Check, download and install from the settings.',
    '<strong>Easy move from LTvLauncher</strong> - Installs beside it and restores its backup file.'
  ],
  'leanfiles': [
    '<strong>Native Zig core</strong> - Listing, copying, search and archives run off the UI thread.',
    '<strong>Ultra-lightweight</strong> - Under 1.8 MB for arm64-v8a.',
    '<strong>Strictly offline</strong> - No internet permission, analytics or trackers.',
    '<strong>Everything built in</strong> - Viewers, archive tools, storage analyzer and grep.',
    '<strong>Safe by default</strong> - Deletes go to a trash you can undo.'
  ],
  'leantype': [
    '<strong>🤖 Multi-Provider AI</strong> - Proofread using Gemini, Groq, or OpenAI-compatible providers.',
    '<strong>🛡️ Offline AI (GGUF)</strong> - On-device proofreading and translation with local GGUF models (Offline build with the Offline AI plugin).',
    '<strong>🌐 AI Translation</strong> - Translate selected text directly using your chosen AI provider.',
    '<strong>🧠 Custom AI Keys</strong> - Assign custom prompts, personas, and themed capsules to 10 customizable keys.',
    '<strong>🧭 Text Editing Mode</strong> - Gboard-style panel with precise DPAD navigation and editing utilities.',
    '<strong>✍️ Handwriting Input</strong> - Support handwriting recognition canvas using dynamic plugin imports.',
    '<strong>👆 Gesture Typing</strong> - Swipe typing with a separately loaded gesture typing library.',
    '<strong>🖱️ Touchpad Mode</strong> - Swipe spacebar up to toggle touchpad with custom sensitivity controls.',
    '<strong>📝 Text Expander</strong> - Built-in expansion tool supporting custom shortcuts and template variables.',
    '<strong>🪟 Floating Keyboard</strong> - Detach the keyboard into a draggable window for seamless multitasking.',
    '<strong>⌨️ Dual Toolbar / Split Suggestions</strong> - Option to split suggestions and toolbar for easier access.',
    '<strong>📥 Dynamic Downloader</strong> - The Standard version downloads dictionaries on demand.',
    '<strong>🔍 Clipboard Search & Undo</strong> - Search through clipboard history and undo accidental item deletions.',
    '<strong>📸 Screenshot Suggestion & Clipboard</strong> - Suggests recently taken screenshots for quick suggestion strip sharing.',
    '<strong>🔎 Emoji Search</strong> - Search for emojis by name.',
    '<strong>🚫 Blocked Words Blacklist</strong> - Prevent unwanted words from being suggested with regex pattern support.',
    '<strong>💾 Selective Backup & Restore</strong> - Backup and restore settings and AI configurations selectively.',
    '<strong>⌨️ Direct Switch IME</strong> - Map custom keycode to any toolbar key to switch directly to another input method.',
    '<strong>🎨 Custom Layouts</strong> - Add up to five custom secondary layouts, each with its own keycode.',
    '<strong>🔒 Privacy Choices</strong> - Choose Standard or Offline (no internet permission), each also as a smaller English-only Lite build.',
    '<strong>🎨 Modern UI</strong> - Customizable key styles, refined icons, and polished aesthetics.',
    '<strong>🕵️ Clear Incognito Mode</strong> - Distinct "Hat & Glasses" icon for clear visibility.',
    '<strong>🔄 Google Dictionary Import</strong> - Easily import your personal dictionary words.',
    '<strong>⚙️ Enhanced Customization</strong> - Force auto-capitalization toggle, reorganized settings, and more.'
  ],
  'ltvlauncher': [
    '<strong>📊 Data Usage Widget</strong> - Track WiFi, Ethernet, and Mobile consumption directly from status bar.',
    '<strong>🛡️ Inbuilt OLED Screensaver</strong> - Minimal screensaver with 30s clock position shifting to prevent burn-in.',
    '<strong>🔌 Easy WiFi Access</strong> - Network indicator doubles as a shortcut to system WiFi settings.',
    '<strong>⏱️ Quick Presets</strong> - Select Time/Date formats and Category names from a list without a keyboard.',
    '<strong>☀️ Time-Based Wallpaper</strong> - Automatically switches between custom day and night backgrounds.',
    '<strong>🌑 Pitch Black Wallpaper</strong> - Added a true black gradient background option.',
    '<strong>🔳 Focus Indicator</strong> - New double-border design ensures perfect visibility on any background.',
    '<strong>🧭 Smart Navigation</strong> - Fixed "bounce back" issues and optimized focus traversal.',
    '<strong>⚙️ Refined Settings</strong> - Reorganized menus with a new "Miscellaneous" section.',
    '<strong>🎨 Accent Color Support</strong> - Personalize the UI with multiple color presets.',
    '<strong>👕 Themes</strong> - Switch between distinct styles (Default, Premium, Classic, Capsule).',
    '<strong>🎭 Focus Customization</strong> - Toggle focus outline and transition animations.',
    '<strong>💥 Edge Bump Animation</strong> - Visual feedback when reaching the edge of a row.'
  ],
  'lwidget': [
    '<strong>📱 Unified Android Widget</strong> - Track time, calendar events, tasks, battery, and mobile data usage.',
    '<strong>🎨 Material 3 Principles</strong> - Modern components built with dynamic system coloring support.',
    '<strong>🌿 100% Free & FOSS</strong> - Bloat-free, resource-respecting, and completely open source with absolute privacy.'
  ],
  'leantype-handwriting-plugin': [
    '<strong>Dynamic Plugin loader</strong> - APK isolates Google ML Kit Digital Ink Recognition to comply with FOSS guidelines.',
    '<strong>DexClassLoader Engine</strong> - Core keyboard loads the handwriting APK dynamically only when imported by the user.'
  ],
  'leantype-translation-plugin': [
    '<strong>🌐 On-Device Translation</strong> - Google ML Kit translation inside the LeanType keyboard, with downloadable language models.',
    '<strong>Dynamic Plugin Loader</strong> - Core keyboard loads translation APK dynamically when enabled by the user.'
  ],
  'leantype-voice-plugin': [
    '<strong>🎙️ Offline Whisper Engine</strong> - Native whisper.cpp integration with ARM64 NEON optimizations.',
    '<strong>⚡ AIDL IPC Interface</strong> - Standardized IVoiceEngine contract with real-time audio streaming.',
    '<strong>📦 Async Model Management</strong> - Non-blocking background model imports and on-demand unloading.',
    '<strong>🔒 100% Private</strong> - Zero network permissions required; all voice processing stays strictly on-device.'
  ],
  'leantype-whisper-models': [
    '<strong>🗣️ 6 Official Models</strong> - Tiny, Base and Small Whisper, in English-only and 99-language multilingual versions, quantized to Q5_1.',
    '<strong>🔍 Verifiable Provenance</strong> - Pinned whisper.cpp, OpenAI Whisper and Hugging Face revisions recorded for every model.',
    '<strong>✅ Quality Gates</strong> - Word error rate and silence tests on every build, plus a recorded on-device benchmark before release.',
    '<strong>🔐 Integrity Checked</strong> - SHA-256 checksums and exact sizes in the catalog that LeanType verifies on download.'
  ],
  'leantype-ocr-plugin': [
    '<strong>🔒 100% Offline & Private</strong> - Zero network permissions; all vision and ML Kit neural models run strictly on-device.',
    '<strong>⚡ Bundled ML Kit V2</strong> - Accurate offline text recognition across Latin, Devanagari, Chinese, Japanese, and Korean scripts.',
    '<strong>🧩 Lightweight DexClassLoader</strong> - Dynamically loaded on demand with zero idle memory or background battery overhead.',
    '<strong>📱 Multi-Architecture Support</strong> - Pre-configured ABI splits (arm64-v8a, armeabi-v7a, x86, x86_64) for minimal footprint.'
  ],
  'leantype-offline-ai-plugin': [
    '<strong>🧠 100% On-Device AI</strong> - Local inference powered by optimized llama.cpp ARM64/x86_64 JNI binaries.',
    '<strong>🛡️ Zero Internet & Complete Privacy</strong> - Runs entirely offline with zero network connectivity or external telemetry.',
    '<strong>⚡ Fast Neural Proofreading & Grammar Correction</strong> - Correct spelling, fix punctuation, and refine writing with local GGUF models.',
    '<strong>🔒 Designed for Offline Editions</strong> - Built specifically for LeanType Offline and Offline Lite flavors with zero internet permissions.',
    '<strong>📦 Dynamic Isolated Architecture</strong> - Loaded on-demand via DexClassLoader with isolated native libraries and zero footprint when inactive.'
  ],
  'leantype-soundpacks': [
    '<strong>🎵 Official Sound Packs</strong> - High quality keyboard sound packs including Deep Thock, Crisp Click, Typewriter, Creamy Linear, 8-Bit Chiptune, and more.',
    '<strong>🛠️ Custom Pack Creator</strong> - Simple JSON-based format to create, customize, and import your own audio sound packs.',
    '<strong>🎛️ Dynamic Audio Engine</strong> - Full support for random pitch variation, per-key audio mapping, and volume tuning.'
  ],
  'leantype-language-packs': [
    '<strong>🌐 App UI Translations</strong> - Download your language in the app instead of shipping every translation in the APK.',
    '<strong>📦 Matched To Your Build</strong> - Each pack is built from the exact English-only (lite) release, tagged by version and resource checksum.',
    '<strong>📲 Android 11+</strong> - Loaded at runtime; also importable from a file in the offline flavor.'
  ],
  'leantype-swipe-plugin': [
    '<strong>👆 Swipe Typing</strong> - Open-source engine and a 2 MB model in a separate arm64 APK; the keyboard itself does not grow.',
    '<strong>🧠 Neural For Four Languages</strong> - English, French, German and Spanish use the neural model; every other language with a dictionary is matched by the shape of the swipe.',
    '<strong>🔐 Signed Plugin Only</strong> - LeanType 4.4.2 or newer loads it at runtime and only accepts the project release key.'
  ],
  'leantype-dictionaries': [
    '<strong>📚 71 Languages</strong> - Autocorrect, spell checking and next-word suggestions, built from openly licensed word lists and web text.',
    '<strong>😀 Emoji Dictionary Inside</strong> - Languages with emoji names include an emoji dictionary in the same zip, installed and removed with the pack.',
    '<strong>✅ Quality Checked</strong> - Every language is measured against real sentences; beta languages are marked as such.'
  ],
  'leantype-cjk-plugin': [
    '<strong>🀄 In-Process CJK Engine</strong> - Real-time Chinese Pinyin input powered by the Google Pinyin C++ engine (libjni_pinyin.so).',
    '<strong>🇯🇵 Japanese Input</strong> - Romaji to kana to kanji conversion with candidate suggestions, backed by an offline SKK-based dictionary.',
    '<strong>📚 Embedded 65,000+ Word Dictionary</strong> - Full-vocabulary offline dictionary (dict_pinyin.dat) with fast syllable splitting and N-gram matrix search.',
    '<strong>🧩 Lightweight & Modular</strong> - Loaded with DexClassLoader only when used, keeping the LeanType core small (plugin APK about 3.5 MB).',
    '<strong>🔒 100% Offline & Private</strong> - Zero network permissions, zero telemetry, and complete on-device processing.'
  ],
  'leantype-gif-plugin': [
    '<strong>🎬 Multi-Category Rich Media</strong> - Search and browse across GIFs, Stickers, Memes, and Animated Emojis.',
    '<strong>🔄 Multi-Provider Support</strong> - Seamless support for GIPHY, KLIPY, and offline Local Media with 1-tap provider switching.',
    '<strong>📁 100% Offline Local Media</strong> - Import and browse your own GIF, WebP, PNG files, and ZIP sticker packs with zero internet required.',
    '<strong>🗂️ Categories & Packs</strong> - Organize imported media into categories and named packs, rename titles and group files right inside the plugin.',
    '<strong>🛡️ Secure API Key Vault</strong> - The plugin encrypts your API keys at rest with Android Keystore keys.',
    '<strong>⚡ Zero-Memory Overhead</strong> - Direct ParcelFileDescriptor streaming ensures smooth, lag-free typing.'
  ],
  'adaptive-brightness-linux': [
    '<strong>📈 Interactive Spline Curve</strong> - Draggable spline nodes to adjust 24-hour target levels in real time.',
    '<strong>☀️ Circular Brightness Dial</strong> - Clean visual dial indicating current brightness and manual offsets.',
    '<strong>⚙️ System Control Center</strong> - Enable/disable daemon, adjust now, restart timer, and clear overrides.',
    '<strong>⏸️ Advanced Pause Controls</strong> - Temporarily pause auto adjustments for 1h, 3h, 8h, or indefinitely.',
    '<strong>🎨 Visual Profile Editor</strong> - Add, edit, or delete dynamic time blocks and target levels.',
    '<strong>💾 Force Learn Profiles</strong> - Instantly save manual override offsets into active time block memory.',
    '<strong>🔄 Restore Defaults</strong> - Instantly resets curves to factory-calibrated defaults.'
  ],
  'rdtube': [
    '<strong>🔑 No API Key Required</strong> - Works instantly right after installation with zero setup or API client registration.',
    '<strong>👤 No Account Required</strong> - 100% anonymous browsing out of the box with zero sign-in or Reddit credentials required.',
    '<strong>📱 Single-Column & Vertical Pager Feeds</strong> - Smooth vertical video scrolling with instant background prefetching.',
    '<strong>🎬 Media3 ExoPlayer Engine</strong> - Integrated video player supporting dynamic playback speed, quality selector, and automatic lifecycle pause.',
    '<strong>🔁 Auto-Play & Auto-Rotate</strong> - Toggle continuous auto-next video playback and sensor orientation lock.',
    '<strong>⬇️ Video Downloads</strong> - Save Reddit videos directly to your device storage with audio-video merging.',
    '<strong>🎛️ Volume & Brightness Gestures</strong> - Intuitive edge drag gesture controls for volume and brightness.',
    '<strong>⚡ Parallel Coroutine Fetching</strong> - High-throughput multi-subreddit API requests (3x–5x faster feed load times).',
    '<strong>🔍 Subreddit Search & Subscriptions</strong> - Search subreddits instantly and manage custom subscriptions stored 100% locally.',
    '<strong>📜 Local Persistence & History</strong> - Watch history, liked videos, and preferences stay on your device.',
    '<strong>🎨 Obsidian Dark Theme</strong> - Glassmorphism UI, vibrant crimson accents (#FF2A4B), and rounded edge styling.'
  ]
};

// Memory cache to prevent duplicate fetch requests
const featuresCache = {};

// Global variables to track the active gallery context for the fullscreen lightbox
let activeCardPrevBtn = null;
let activeCardNextBtn = null;
let activeCardImgEl = null;

// Format large numbers (e.g., 32848 -> 32.8k)
function formatNumber(num) {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

// Animate count-up of stats using requestAnimationFrame
function animateStat(el, targetVal) {
  let startTimestamp = null;
  const duration = 1200; // 1.2 seconds animation
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const current = Math.floor(easeProgress * targetVal);
    el.textContent = formatNumber(current);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// Fetch pre-computed statistics from local stats.json
async function fetchGithubStats() {
  try {
    const response = await fetch('./stats.json');
    if (!response.ok) throw new Error('Failed to load stats.json');
    
    const statsData = await response.json();
    
    for (const [repoKey, data] of Object.entries(statsData)) {
      const domId = repoMap[repoKey];
      if (domId) {
        const starsEl = document.getElementById(`stars-${domId}`);
        if (starsEl) {
          animateStat(starsEl, data.stars);
        }
        
        const downloadsEl = document.getElementById(`downloads-${domId}`);
        if (downloadsEl) {
          animateStat(downloadsEl, data.downloads);
        }

        const versionEl = document.getElementById(`version-${domId}`);
        if (versionEl && data.version) {
          versionEl.textContent = data.version;
        }

        const downloadBtn = document.getElementById(`download-${domId}`);
        if (downloadBtn && data.release_url) {
          downloadBtn.href = data.release_url;
        }
      }
    }
  } catch (error) {
    console.warn('Using pre-rendered static stats for project cards:', error);
  }
}

// Filter projects by category tab
function filterProjects(category) {
  const cards = document.querySelectorAll('.project-card');
  const buttons = document.querySelectorAll('.tab-btn');
  
  buttons.forEach(btn => {
    if (btn.getAttribute('data-filter') === category) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    const matches = (category === 'all' || cardCategory === category);
    
    if (matches) {
      card.classList.remove('filtered-out');
      card.style.display = 'block';
      card.offsetHeight; 
      card.classList.add('filtered-in');
    } else {
      card.classList.remove('filtered-in');
      card.style.display = 'none';
    }
  });
}

// Fixed header scrolled styles toggler
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }
}

// IntersectionObserver fallback for scroll reveal animations
function initScrollRevealFallback() {
  if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-visible');
          }
        });
      },
      { 
        root: null,
        threshold: 0.1 
      }
    );

    const animatedElements = document.querySelectorAll(
      '.projects-grid > *, .media-card, .phil-card, .section-header'
    );
    
    animatedElements.forEach(el => {
      el.classList.add('scroll-hidden');
      observer.observe(el);
    });
  }
}

// Lazy create the inline screenshot gallery overlay container inside a card
function createScreenshotOverlay(card, repoName) {
  const overlay = document.createElement('div');
  overlay.className = 'screenshot-preview-overlay';
  overlay.innerHTML = `
    <button class="screenshot-close-btn" aria-label="Close Preview">&times;</button>
    <button class="screenshot-expand-btn" aria-label="Larger View">&#x2922;</button>
    <div class="screenshot-spinner"></div>
    <div class="screenshot-img-wrapper">
      <button class="screenshot-nav-btn screenshot-nav-prev" aria-label="Previous image">&lsaquo;</button>
      <img class="screenshot-img" alt="${repoName} screenshot" style="opacity: 0;">
      <button class="screenshot-nav-btn screenshot-nav-next" aria-label="Next image">&rsaquo;</button>
    </div>
    <div class="screenshot-indicators"></div>
  `;
  card.appendChild(overlay);
  
  initOverlayNav(overlay, repoName);
  return overlay;
}

// Set up gallery navigation logic for the screenshot overlay
function initOverlayNav(overlay, repoName) {
  const repoData = repoScreenshots[repoName];
  if (!repoData) return;
  
  let currentIndex = 0;
  const imgEl = overlay.querySelector('.screenshot-img');
  const spinnerEl = overlay.querySelector('.screenshot-spinner');
  const indicatorsContainer = overlay.querySelector('.screenshot-indicators');
  
  // Build dot indicators
  repoData.files.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.className = 'screenshot-indicator-dot' + (idx === 0 ? ' active' : '');
    indicatorsContainer.appendChild(dot);
  });
  
  const updateImage = (index) => {
    currentIndex = index;
    spinnerEl.style.display = 'block';
    imgEl.style.opacity = '0';
    
    // Update dots
    const dots = indicatorsContainer.querySelectorAll('.screenshot-indicator-dot');
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
    
    // Set raw image source from GitHub CDN
    const filename = repoData.files[currentIndex];
    imgEl.src = repoData.baseUrl + filename;
  };
  
  // Fade in image when loaded and hide spinner
  imgEl.addEventListener('load', () => {
    spinnerEl.style.display = 'none';
    imgEl.style.opacity = '1';
    
    // If fullscreen lightbox is open, synchronize its image source as well
    const lightbox = document.getElementById('screenshot-lightbox');
    if (lightbox && lightbox.classList.contains('active') && activeCardImgEl === imgEl) {
      const lightboxImg = lightbox.querySelector('.screenshot-lightbox-img');
      if (lightboxImg) {
        lightboxImg.src = imgEl.src;
      }
    }
  });
  
  // Prev navigation
  overlay.querySelector('.screenshot-nav-prev').addEventListener('click', (e) => {
    e.stopPropagation();
    let prevIdx = currentIndex - 1;
    if (prevIdx < 0) prevIdx = repoData.files.length - 1;
    updateImage(prevIdx);
  });
  
  // Next navigation
  overlay.querySelector('.screenshot-nav-next').addEventListener('click', (e) => {
    e.stopPropagation();
    let nextIdx = (currentIndex + 1) % repoData.files.length;
    updateImage(nextIdx);
  });
  
  // Close overlay
  overlay.querySelector('.screenshot-close-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    overlay.classList.remove('active');
  });

  // Expand (Larger View) handler
  overlay.querySelector('.screenshot-expand-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const lightbox = document.getElementById('screenshot-lightbox');
    const lightboxImg = lightbox.querySelector('.screenshot-lightbox-img');
    if (lightbox && lightboxImg) {
      // Store references to this card's controllers for fullscreen navigation
      activeCardPrevBtn = overlay.querySelector('.screenshot-nav-prev');
      activeCardNextBtn = overlay.querySelector('.screenshot-nav-next');
      activeCardImgEl = imgEl;
      
      lightboxImg.src = imgEl.src;
      lightbox.classList.add('active');
    }
  });

  // Touch swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  const imgWrapper = overlay.querySelector('.screenshot-img-wrapper');
  if (imgWrapper) {
    imgWrapper.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    imgWrapper.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const swipeThreshold = 35;
      if (touchEndX < touchStartX - swipeThreshold) {
        // Swiped left -> Next
        let nextIdx = (currentIndex + 1) % repoData.files.length;
        updateImage(nextIdx);
      } else if (touchEndX > touchStartX + swipeThreshold) {
        // Swiped right -> Prev
        let prevIdx = currentIndex - 1;
        if (prevIdx < 0) prevIdx = repoData.files.length - 1;
        updateImage(prevIdx);
      }
    }, { passive: true });
  }
  
  // Prevent click propagation within the overlay to keep the repository link safe
  overlay.addEventListener('click', (e) => {
    e.stopPropagation();
  });
  
  // Display initial image
  updateImage(0);
}

// Helper to extract feature bullets under a specific heading inside README markdown text
function extractFeatures(markdownText, repoName) {
  const config = readmeConfig[repoName];
  if (!config) return null;

  const targetHeader = config.header;
  const headerIdx = markdownText.indexOf(targetHeader);
  if (headerIdx === -1) return null;

  const contentStart = headerIdx + targetHeader.length;
  let contentEnd = markdownText.length;
  const nextHeaderRegex = /\n##[#]?\s+/g;
  nextHeaderRegex.lastIndex = contentStart;
  
  const nextHeaderMatch = nextHeaderRegex.exec(markdownText);
  if (nextHeaderMatch) {
    contentEnd = nextHeaderMatch.index;
  }

  const sectionContent = markdownText.substring(contentStart, contentEnd).trim();
  const lines = sectionContent.split('\n');
  const items = [];

  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
      let bullet = trimmed.substring(1).trim();
      // Replace bold markdown formatting
      bullet = bullet.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      // Replace italics markdown formatting
      bullet = bullet.replace(/\*([^*]+)\*/g, '<em>$1</em>');
      // Replace markdown links with secure HTML links
      bullet = bullet.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
      items.push(bullet);
    } else if (repoName === 'leantype-handwriting-plugin' && trimmed.length > 0) {
      let para = trimmed;
      para = para.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      para = para.replace(/\*([^*]+)\*/g, '<em>$1</em>');
      para = para.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
      items.push(para);
    }
  });

  return items.length > 0 ? items : null;
}

// Lazy create the inline scrollable features list overlay container inside a card
function createFeaturesOverlay(card, repoName) {
  const overlay = document.createElement('div');
  overlay.className = 'features-preview-overlay';
  overlay.innerHTML = `
    <button class="screenshot-close-btn" aria-label="Close Features">&times;</button>
    <button class="screenshot-expand-btn" aria-label="Expand Features View">&#x2922;</button>
    
    <button class="features-scroll-btn features-scroll-up" aria-label="Scroll Up">&#x25B2;</button>
    <div class="features-title">Features</div>
    <div class="features-viewport">
      <div class="screenshot-spinner" style="position: static; margin: 30px auto;"></div>
      <ul class="features-list"></ul>
    </div>
    <button class="features-scroll-btn features-scroll-down" aria-label="Scroll Down">&#x25BC;</button>
  `;
  card.appendChild(overlay);

  initFeaturesNav(overlay, repoName);
  return overlay;
}

// Fetch features list and bind the scroll up/down buttons
async function initFeaturesNav(overlay, repoName) {
  const closeBtn = overlay.querySelector('.screenshot-close-btn');
  const expandBtn = overlay.querySelector('.screenshot-expand-btn');
  const viewport = overlay.querySelector('.features-viewport');
  const listEl = overlay.querySelector('.features-list');
  const spinnerEl = overlay.querySelector('.screenshot-spinner');
  
  const scrollUpBtn = overlay.querySelector('.features-scroll-up');
  const scrollDownBtn = overlay.querySelector('.features-scroll-down');

  // Close overlay handler
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    overlay.classList.remove('active');
  });

  // Expand features fullscreen handler
  expandBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const lightbox = document.getElementById('features-lightbox');
    const lightboxList = lightbox.querySelector('.features-lightbox-list');
    if (lightbox && lightboxList) {
      lightboxList.innerHTML = listEl.innerHTML;
      lightbox.classList.add('active');
    }
  });

  // Scroll controls (up & down) click triggers
  scrollUpBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    viewport.scrollBy({ top: -80, behavior: 'smooth' });
  });

  scrollDownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    viewport.scrollBy({ top: 80, behavior: 'smooth' });
  });

  // Block clicks propagating to card content
  overlay.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  const renderFeatures = (features) => {
    if (spinnerEl) spinnerEl.remove();
    listEl.innerHTML = '';
    features.forEach(feat => {
      const li = document.createElement('li');
      li.innerHTML = feat;
      listEl.appendChild(li);
    });
  };

  // Serve cache if already fetched
  if (featuresCache[repoName]) {
    renderFeatures(featuresCache[repoName]);
    return;
  }

  const config = readmeConfig[repoName];
  if (!config) {
    renderFeatures(fallbackFeatures[repoName] || ['No features list available.']);
    return;
  }

  try {
    const response = await fetch(config.url);
    if (!response.ok) throw new Error('Network error');
    const text = await response.text();
    const extracted = extractFeatures(text, repoName);
    if (extracted) {
      featuresCache[repoName] = extracted;
      renderFeatures(extracted);
    } else {
      throw new Error('Parsing failed');
    }
  } catch (err) {
    console.warn(`Failed to fetch features for ${repoName}, loading fallback data:`, err);
    featuresCache[repoName] = fallbackFeatures[repoName];
    renderFeatures(fallbackFeatures[repoName]);
  }
}

// Dismiss all open card overlays (screenshots and features)
function closeAllOverlays() {
  const activeOverlays = document.querySelectorAll('.screenshot-preview-overlay.active, .features-preview-overlay.active');
  activeOverlays.forEach(overlay => {
    overlay.classList.remove('active');
  });
}

// Shuffle array using Fisher-Yates
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Sponsor pill sizing helpers
const SPONSOR_GAP = 4;
const SPONSOR_PACKING = 0.46; // fraction of the pill area allocated to the balls
const SPONSOR_FILL_LIMIT = 0.62; // the balls (with gaps) may cover at most this much of the pill

function stadiumArea(w, h) {
  return (w - h) * h + Math.PI * Math.pow(h / 2, 2);
}

// Radius per sponsor from its contribution share; scale < 1 also lowers the minimum radius
function sponsorRadii(list, w, h, isMobile, scale) {
  const area = stadiumArea(w, h);
  const minR = Math.max(5, (isMobile ? 9 : 13) * scale);
  const maxR = h / 2 - 12;
  return list.map(sponsor => {
    const rVal = sponsor.ratio || 0.001;
    const effectiveRatio = Math.pow(rVal / 0.50, 0.85) * 0.50;
    const rawR = Math.sqrt((effectiveRatio * area * SPONSOR_PACKING) / Math.PI) * scale;
    return Math.max(minR, Math.min(maxR, rawR));
  });
}

function usedFraction(radii, area) {
  return radii.reduce((sum, r) => sum + Math.PI * Math.pow(r + SPONSOR_GAP / 2, 2), 0) / area;
}

// Smallest pill height in which the bubbles fit at full size. The stadium shape needs height <= width,
// so the pill tops out as a circle; beyond that the bubbles shrink instead.
function fitSponsorHeight(list, w, baseHeight, isMobile) {
  const maxHeight = Math.max(baseHeight, Math.min(baseHeight * 3, w));
  for (let h = baseHeight; h < maxHeight; h += 40) {
    if (usedFraction(sponsorRadii(list, w, h, isMobile, 1), stadiumArea(w, h)) <= SPONSOR_FILL_LIMIT) return h;
  }
  return maxHeight;
}

// Render sponsor bubbles packed inside a pill like balls resting at the bottom of a container
function renderSponsors(view, containerId = 'sponsors-bubbles', source = (typeof sponsorData === 'undefined' ? null : sponsorData), countId = 'sponsors-count') {
  const container = document.getElementById(containerId);
  if (!container || !source) return;

  const data = source[view];
  const countEl = document.getElementById(countId);
  if (countEl) {
    const n = data ? data.length : 0;
    countEl.textContent = `${n} ${n === 1 ? 'supporter' : 'supporters'}`;
  }
  if (!data || data.length === 0) {
    container.style.width = '';
    container.style.height = '';
    container.innerHTML = '<p style="color: var(--text-secondary); font-size: 14px;">No sponsors this month yet.</p>';
    return;
  }

  container.innerHTML = '';

  const isMobile = window.innerWidth < 768;
  const GAP = 4;

  // Fixed-size pill: the same look for every view and both groups. Bubble sizes carry the amounts.
  const ocGroup = document.getElementById('oc-group');
  const sideBySide = !isMobile && window.innerWidth >= 1100 && ocGroup && !ocGroup.hidden;
  const columnWidth = Math.floor(container.parentElement.clientWidth) || 280;
  const pillWidth = sideBySide ? columnWidth : Math.min(840, columnWidth);

  // When there are many supporters the pill grows taller (both pills together when side by side),
  // and as a last resort the bubbles shrink, so every supporter always stays inside the container.
  const baseHeight = isMobile ? 230 : 300;
  const lists = [source.allTime, source.thisMonth];
  if (sideBySide) {
    const other = source === sponsorData ? openCollectiveData : (typeof sponsorData === 'undefined' ? null : sponsorData);
    if (other) lists.push(other.allTime, other.thisMonth);
  }
  const pillHeight = Math.max(...lists.filter(Boolean).map(list => fitSponsorHeight(list, pillWidth, baseHeight, isMobile)));
  const pillR = pillHeight / 2;

  container.style.width = pillWidth + 'px';
  container.style.maxWidth = '100%';
  container.style.height = pillHeight + 'px';

  const pillArea = stadiumArea(pillWidth, pillHeight);
  const shuffled = shuffleArray(data);
  let scale = 1;
  let radii = sponsorRadii(shuffled, pillWidth, pillHeight, isMobile, scale);
  const used = usedFraction(radii, pillArea);
  if (used > SPONSOR_FILL_LIMIT) {
    scale = Math.sqrt(SPONSOR_FILL_LIMIT / used);
    radii = sponsorRadii(shuffled, pillWidth, pillHeight, isMobile, scale);
  }

  const totalCount = shuffled.length;
  const circles = shuffled.map((sponsor, i) => {
    const radius = radii[i];

    // Distribute initial X evenly across the pill width
    const margin = radius + 10;
    const x = margin + (i / Math.max(1, totalCount - 1)) * (pillWidth - 2 * margin);
    const y = radius + 10 + Math.random() * (pillHeight * 0.25);
    return {
      sponsor,
      r: Math.round(radius),
      x,
      y
    };
  });

  // Sort largest first for priority placement
  circles.sort((a, b) => b.r - a.r);

  // Constrain circle center strictly inside stadium pill
  function constrainToPill(c) {
    const pad = c.r + 4;
    const maxR = pillR - pad;
    if (maxR <= 0) return;

    // Left cap
    if (c.x < pillR) {
      const dx = c.x - pillR;
      const dy = c.y - pillR;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > maxR && dist > 0) {
        c.x = pillR + (dx / dist) * maxR;
        c.y = pillR + (dy / dist) * maxR;
      }
    }
    // Right cap
    else if (c.x > pillWidth - pillR) {
      const dx = c.x - (pillWidth - pillR);
      const dy = c.y - pillR;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > maxR && dist > 0) {
        c.x = (pillWidth - pillR) + (dx / dist) * maxR;
        c.y = pillR + (dy / dist) * maxR;
      }
    }
    // Center rectangle section
    else {
      c.y = Math.max(pad, Math.min(pillHeight - pad, c.y));
    }
    c.x = Math.max(pad, Math.min(pillWidth - pad, c.x));
  }

  // Physics simulation steps (downward gravity + collision separation + wall bounds)
  const ITERATIONS = 450;

  for (let iter = 0; iter < ITERATIONS; iter++) {
    // 1. Downward gravity
    for (const c of circles) {
      c.y += 0.5;
    }

    // 2. Collision resolution between overlapping balls
    for (let i = 0; i < circles.length; i++) {
      for (let j = i + 1; j < circles.length; j++) {
        const a = circles[i];
        const b = circles[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist === 0) {
          dx = (Math.random() - 0.5) * 2;
          dy = (Math.random() - 0.5) * 2;
          dist = Math.sqrt(dx * dx + dy * dy);
        }
        const minDist = a.r + b.r + GAP;
        if (dist < minDist) {
          const overlap = (minDist - dist) / 2;
          const nx = dx / dist;
          const ny = dy / dist;
          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;
        }
      }
    }

    // 3. Wall constraint
    for (const c of circles) {
      constrainToPill(c);
    }
  }

  // Helper to compute visual width of text taking uppercase and wide glyphs (W, M) into account
  const computeVisualLength = (str) => {
    let len = 0;
    for (const char of str) {
      if (/[WMwm]/.test(char)) len += 1.35;
      else if (/[A-Z]/.test(char)) len += 1.15;
      else if (/[ijl1\.\-]/.test(char)) len += 0.55;
      else len += 0.9;
    }
    return len;
  };

  // Render the settled balls inside container
  circles.forEach((c) => {
    const baseWidth = Math.round(c.r * 2);
    const name = c.sponsor.name;
    const isMultiWord = name.includes(' ');
    const subTierClass = (c.sponsor.subTier || '').toLowerCase().replace(/\s+/g, '-');

    const maxWordVisualLength = isMultiWord
      ? Math.max(...name.split(' ').map(w => computeVisualLength(w)))
      : computeVisualLength(name);

    // Compute proportional font size clamped per circle diameter
    const targetFontSize = (baseWidth * 0.76) / Math.max(3, maxWordVisualLength);
    const maxAllowedFont = Math.min(14.5, baseWidth * 0.15 + 4);
    const fontSize = Math.max(7.5, Math.min(maxAllowedFont, targetFontSize));

    const x = c.x - c.r;
    const y = c.y - c.r;

    // Calculate text width needed at standard hover font size (11.5px on mobile, 13px on desktop)
    const hoverFontSize = isMobile ? 11.5 : 13;
    const hoverTextWidth = maxWordVisualLength * (hoverFontSize * 0.65);
    const availableWidthAtHoverFont = baseWidth * 0.72;

    let hoverWidth = baseWidth;
    if (hoverTextWidth > availableWidthAtHoverFont) {
      // Expand circle diameter so hover font fits comfortably inside with padding
      const maxAllowedHoverWidth = isMobile ? (pillWidth - 16) : (pillWidth - 24);
      const computedHoverWidth = Math.ceil((hoverTextWidth / 0.66) + 18);
      hoverWidth = Math.min(maxAllowedHoverWidth, computedHoverWidth);
    }

    const offsetX = -Math.round((hoverWidth - baseWidth) / 2);
    const offsetY = -Math.round((hoverWidth - baseWidth) / 2);

    const href = c.sponsor.url || (c.sponsor.github ? `https://github.com/${c.sponsor.github}` : null);
    const isLink = !!href;
    const el = document.createElement(isLink ? 'a' : 'div');
    el.className = `sponsor-bubble tier-${c.sponsor.tier} subtier-${subTierClass} ${isMultiWord ? 'multi-word' : 'single-word'}`;
    el.title = `${name} (${c.sponsor.subTier || c.sponsor.tier})`;
    el.style.setProperty('--base-width', `${baseWidth}px`);
    el.style.setProperty('--hover-width', `${hoverWidth}px`);
    el.style.setProperty('--offset-x', `${offsetX}px`);
    el.style.setProperty('--offset-y', `${offsetY}px`);
    el.style.setProperty('--font-size', `${fontSize}px`);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;

    if (isLink) {
      el.href = href;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    }

    const nameSpanEl = document.createElement('span');
    nameSpanEl.className = 'sponsor-bubble-name';
    nameSpanEl.textContent = name;
    el.appendChild(nameSpanEl);

    container.appendChild(el);
  });
}

// Open Collective backers come from their own file (opencollective-data.json), kept fresh by the daily stats workflow
let openCollectiveData = null;

function currentSponsorView() {
  const active = document.querySelector('.sponsor-toggle-btn.active');
  return active ? active.getAttribute('data-view') : 'allTime';
}

function renderOpenCollective(view) {
  const group = document.getElementById('oc-group');
  if (!group || !openCollectiveData) return;
  const wasHidden = group.hidden;
  group.hidden = false;
  if (wasHidden) renderSponsors(view); // the GitHub pill narrows once it shares the row
  renderSponsors(view, 'oc-bubbles', openCollectiveData, 'oc-count');
}

async function loadOpenCollective() {
  try {
    const res = await fetch('opencollective-data.json', { cache: 'no-cache' });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || !Array.isArray(data.allTime)) return;
    openCollectiveData = data;
    renderOpenCollective(currentSponsorView());
  } catch (e) {
    // The group stays hidden when the file is missing or invalid
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  fetchGithubStats();
  initHeaderScroll();
  initScrollRevealFallback();

  // Render sponsor bubbles
  renderSponsors('allTime');
  loadOpenCollective();

  // Sponsor view toggle
  const toggleBtns = document.querySelectorAll('.sponsor-toggle-btn');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSponsors(btn.getAttribute('data-view'));
      renderOpenCollective(btn.getAttribute('data-view'));
      const groups = document.querySelector('.sponsors-groups');
      if (groups) groups.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'ease-out' });
    });
  });

  // Many visitors never notice the "This Month" tab: 3 seconds after the section is in view, switch to it once
  let sponsorViewTouched = false;
  toggleBtns.forEach(btn => btn.addEventListener('click', e => { if (e.isTrusted) sponsorViewTouched = true; }));
  const monthBtn = document.querySelector('.sponsor-toggle-btn[data-view="thisMonth"]');
  const sponsorsSection = document.getElementById('sponsors');
  if (monthBtn && sponsorsSection && 'IntersectionObserver' in window) {
    let timer;
    const io = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (!entry.isIntersecting) return;
      timer = setTimeout(() => {
        if (!sponsorViewTouched) monthBtn.click();
        io.disconnect();
      }, 3000);
    }, { threshold: 0.4 });
    io.observe(sponsorsSection);
  }

  // Set up tab button listeners
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');
      filterProjects(category);
    });
  });

  // Set up screenshot buttons click listeners
  const screenshotButtons = document.querySelectorAll('.btn-screenshot');
  screenshotButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const repoName = btn.getAttribute('data-repo');
      const card = btn.closest('.project-card');
      if (!card) return;
      
      // Close other active card overlays first
      closeAllOverlays();
      
      let overlay = card.querySelector('.screenshot-preview-overlay');
      if (!overlay) {
        overlay = createScreenshotOverlay(card, repoName);
      }
      
      overlay.offsetHeight;
      overlay.classList.add('active');
    });
  });

  // Set up features buttons click listeners
  const featuresButtons = document.querySelectorAll('.btn-features');
  featuresButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const repoName = btn.getAttribute('data-repo');
      const card = btn.closest('.project-card');
      if (!card) return;

      // Close other active card overlays first
      closeAllOverlays();

      let overlay = card.querySelector('.features-preview-overlay');
      if (!overlay) {
        overlay = createFeaturesOverlay(card, repoName);
      }

      overlay.offsetHeight;
      overlay.classList.add('active');
    });
  });

  // Fullscreen Lightbox setup and close listeners
  const lightbox = document.getElementById('screenshot-lightbox');
  if (lightbox) {
    const closeLightbox = () => {
      lightbox.classList.remove('active');
      activeCardPrevBtn = null;
      activeCardNextBtn = null;
      activeCardImgEl = null;
    };
    
    lightbox.querySelector('.screenshot-lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', closeLightbox);
    lightbox.querySelector('.screenshot-lightbox-img').addEventListener('click', (e) => {
      e.stopPropagation();
    });

    // Lightbox navigation bindings (synchronizes with card indices)
    const prevLightboxBtn = lightbox.querySelector('.screenshot-lightbox-nav-prev');
    if (prevLightboxBtn) {
      prevLightboxBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (activeCardPrevBtn) {
          activeCardPrevBtn.click();
        }
      });
    }

    const nextLightboxBtn = lightbox.querySelector('.screenshot-lightbox-nav-next');
    if (nextLightboxBtn) {
      nextLightboxBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (activeCardNextBtn) {
          activeCardNextBtn.click();
        }
      });
    }

    // Touch swipe support for fullscreen lightbox
    let lbTouchStartX = 0;
    let lbTouchEndX = 0;
    lightbox.addEventListener('touchstart', (e) => {
      lbTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    lightbox.addEventListener('touchend', (e) => {
      lbTouchEndX = e.changedTouches[0].screenX;
      const threshold = 40;
      if (lbTouchEndX < lbTouchStartX - threshold && activeCardNextBtn) {
        activeCardNextBtn.click();
      } else if (lbTouchEndX > lbTouchStartX + threshold && activeCardPrevBtn) {
        activeCardPrevBtn.click();
      }
    }, { passive: true });
  }

  // Fullscreen Features Lightbox close and scroll listeners
  const featuresLightbox = document.getElementById('features-lightbox');
  if (featuresLightbox) {
    const closeFeatures = () => {
      featuresLightbox.classList.remove('active');
    };
    featuresLightbox.querySelector('.features-lightbox-close').addEventListener('click', closeFeatures);
    featuresLightbox.addEventListener('click', closeFeatures);
    
    const lightboxContent = featuresLightbox.querySelector('.features-lightbox-content');
    lightboxContent.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    // Lightbox Scroll Up / Down clicks
    const upBtn = featuresLightbox.querySelector('.features-lightbox-scroll-up');
    if (upBtn) {
      upBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxContent.scrollBy({ top: -150, behavior: 'smooth' });
      });
    }

    const downBtn = featuresLightbox.querySelector('.features-lightbox-scroll-down');
    if (downBtn) {
      downBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxContent.scrollBy({ top: 150, behavior: 'smooth' });
      });
    }
  }

  // Mobile navigation drawer toggle with scroll lock and outside-click dismissal
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  if (mobileToggle && navMenu) {
    const closeMenu = () => {
      mobileToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.classList.remove('menu-open');
    };

    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = navMenu.classList.toggle('active');
      mobileToggle.classList.toggle('active', isActive);
      document.body.classList.toggle('menu-open', isActive);
    });
    
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        closeMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMenu();
      }
    });
  }

  // Active scroll-spy for desktop and mobile navigation links
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinksAll = document.querySelectorAll('.nav-link');

  const onScrollSpy = () => {
    // Check if user has scrolled to the bottom of the page
    const isAtBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 60);

    if (isAtBottom) {
      navLinksAll.forEach(link => {
        if (link.getAttribute('href') === '#contact') {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
      return;
    }

    const scrollPos = window.scrollY + 140;
    let currentId = '';

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinksAll.forEach(link => {
      const href = link.getAttribute('href');
      if (href === '#' + currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', onScrollSpy, { passive: true });
  onScrollSpy();

  // Handle window resize dynamically for sponsor bubbles
  let resizeDebounce;
  window.addEventListener('resize', () => {
    clearTimeout(resizeDebounce);
    resizeDebounce = setTimeout(() => {
      const activeToggle = document.querySelector('.sponsor-toggle-btn.active');
      const view = activeToggle ? activeToggle.getAttribute('data-view') : 'allTime';
      renderSponsors(view);
      renderOpenCollective(view);
      onScrollSpy();
    }, 150);
  });

  // --- Theme Toggle Logic ---
  const themeToggle = document.getElementById('theme-toggle');
  
  const getPreferredTheme = () => {
    const stored = localStorage.getItem('leanbitlab-theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  };

  const applyTheme = (theme, save = false) => {
    document.documentElement.setAttribute('data-theme', theme);
    if (save) {
      try {
        localStorage.setItem('leanbitlab-theme', theme);
      } catch (e) {}
    }
    if (themeToggle) {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
      themeToggle.setAttribute('title', `Switch to ${nextTheme} theme`);
    }
  };

  if (themeToggle) {
    const currentTheme = document.documentElement.getAttribute('data-theme') || getPreferredTheme();
    applyTheme(currentTheme, false);

    themeToggle.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme') || getPreferredTheme();
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme, true);
    });
  }

  // React to OS-level theme changes when user has not explicitly set a manual preference
  try {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e) => {
      if (!localStorage.getItem('leanbitlab-theme')) {
        applyTheme(e.matches ? 'dark' : 'light', false);
      }
    };
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleSystemThemeChange);
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(handleSystemThemeChange);
    }
  } catch (e) {}
});

