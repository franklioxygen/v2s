(function (global) {
  const STORAGE_KEY = "v2s-home-lang";

  const strings = {
    en: {
      meta: {
        title: "v2s — Live bilingual subtitles for macOS",
        description:
          "v2s — live bilingual subtitles for meetings, calls, streams, and videos on macOS. Local-first speech, on-device translation, and a lightweight menu bar workflow.",
      },
      a11y: {
        skip: "Skip to content",
        brand: "v2s home",
        nav: "Primary",
        menuOpen: "Open menu",
        menuClose: "Close menu",
        langSwitch: "Language",
      },
      nav: {
        features: "Features",
        howItWorks: "How it works",
        languages: "Languages",
        privacy: "Privacy",
        getStarted: "Get started",
        github: "GitHub",
        download: "Download",
      },
      hero: {
        title: "Live bilingual subtitles, private by design.",
        lead:
          "v2s turns your microphone or any app's audio into a two‑line subtitle bar at the top of your screen. Hear the original, read the translation, and stay in the window you are using.",
        storeBadge: "assets/mac-app-store-badge-en.svg",
        storeBadgeAlt: "Download on the Mac App Store",
        ctaDownload: "Download from GitHub",
        facts: "Free and open source. Requires macOS 15 or later.",
        storeNote: "In mainland China, download from GitHub.",
        shot: "images/subtitles.en.webp",
        shotAlt: "The v2s subtitle bar above a video call, with the translation over the original speech",
      },
      highlights: {
        h1Title: "Private by design",
        h1Body:
          "No account, analytics, or v2s cloud backend. Translation is on-device; speech stays local whenever the selected language supports it.",
        h2Title: "Menu bar first",
        h2Body:
          "Always one click away. Start, stop, and tune languages without leaving your meeting or player fullscreen.",
        h3Title: "Pick your audio",
        h3Body:
          "Capture your microphone or audio from a specific running app — not the whole system mix.",
      },
      features: {
        eyebrow: "Features",
        title: "Built for real-time conversations, not post-production.",
        lead:
          "Everything you need to follow live speech in another language, without juggling browser tabs or heavyweight caption apps.",
        f1Title: "Live overlay",
        f1Body:
          "Translated line on top, original speech below — both visible so you can switch context instantly.",
        f2Title: "Per-app capture",
        f2Body:
          "Route Zoom, Teams, browsers, or players as the input source while the rest of your desktop stays quiet.",
        f3Title: "Apple SpeechAnalyzer",
        f3Body: "On-device transcription tuned for the languages Apple supports on your Mac.",
        f4Title: "Apple Translation",
        f4Body:
          "On-device translation with language packs managed through System Settings when needed.",
        f5Title: "AI summaries",
        f5Body:
          "Apple Intelligence can summarize your transcript when you need a quick recap after a long call.",
        f6Title: "Readable styling",
        f6Body:
          "Adjust overlay appearance so subtitles stay legible on top of slides, code, or dark video.",
      },
      howItWorks: {
        eyebrow: "How it works",
        title: "Three steps from download to subtitles.",
        step1Title: "Install",
        step1Body: "Get v2s from the Mac App Store, Homebrew or GitHub.",
        step2Title: "Configure",
        step2Body:
          "Choose mic or app audio, set input and subtitle languages, grant permissions once.",
        step3Title: "Start",
        step3Body:
          "Click Start in the v2s menu. Subtitles appear at the top of your screen in real time.",
        shot: "images/menu.en.webp",
        shotAlt: "The v2s menu with the audio source, languages and Start button",
      },
      inputLangs: {
        eyebrow: "Input and subtitle languages",
        title: "Language choices matched to your Mac.",
        lead:
          "v2s asks Apple's Speech and Translation frameworks what your current Mac supports. Available choices vary by macOS version, hardware, and installed or downloadable Apple language models.",
        inputExamples: "Common speech-input examples:",
        outputExamples: "Additional subtitle-output examples:",
        noteBefore: "The app shows the exact choices available on your Mac and validates each translation pair before starting. ",
        readmeLink: "Read the full README →",
        readmeHref: "https://github.com/franklioxygen/v2s/blob/main/README.md",
        chipCantonese: "Cantonese",
        chipZh: "Chinese (Simplified)",
        chipZhHant: "Chinese (Traditional)",
        chipEn: "English",
        chipFr: "French",
        chipDe: "German",
        chipAr: "Arabic",
        chipNl: "Dutch",
        chipHi: "Hindi",
        chipId: "Indonesian",
        chipIt: "Italian",
        chipJa: "Japanese",
        chipKo: "Korean",
        chipPt: "Portuguese",
        chipRu: "Russian",
        chipEs: "Spanish",
        chipTh: "Thai",
        chipTr: "Turkish",
        chipUk: "Ukrainian",
        chipVi: "Vietnamese",
      },
      privacy: {
        eyebrow: "Privacy",
        title: "Local-first, with transparent fallbacks.",
        li1: "No account, cloud backend, analytics, or telemetry",
        li2: "v2s never sends audio or subtitle text to its own servers",
        li3: "Translation is on-device; speech uses Apple's service only for languages with no local model",
        li4: "Permissions requested only for speech, mic, or app audio capture",
      },
      quickStart: {
        eyebrow: "Quick start",
        title: "Three ways to install v2s.",
        storeBody: "Installs and updates v2s for you. Not available in mainland China yet.",
        storeLink: "Open the App Store",
        brewBody: "Run this command in Terminal.",
        directTitle: "Direct download",
        directBody:
          "Get the <code>.app.zip</code>, unzip it and drag <code>v2s.app</code> into Applications.",
        directLink: "Go to the latest release",
        sourceNote:
          'Prefer to build it yourself? Clone the <a href="https://github.com/franklioxygen/v2s" target="_blank" rel="noopener noreferrer">source</a> and open <code>v2s.xcodeproj</code> in Xcode 26 or newer.',
        copy: "Copy",
        copied: "Copied",
        copyFailed: "Failed",
        copyCmd: "Copy command",
        permsTitle: "First-run permissions",
        perm1Title: "Speech Recognition",
        perm1Body: "transcribe audio to text",
        perm2Title: "Microphone",
        perm2Body: "when using mic as input",
        perm3Title: "Audio Capture",
        perm3Body: "when capturing another app's audio",
      },
      cta: {
        title: "Ready to follow every word?",
        body: "Free, open source, and built for macOS. Download v2s and keep your conversations accessible.",
        download: "Get it from the Mac App Store",
        star: "Star on GitHub",
      },
      footer: {
        trademarks:
          "Apple, the Apple logo, Mac, and macOS are trademarks of Apple Inc., registered in the U.S. and other countries and regions. App Store is a service mark of Apple Inc.",
        license: "MIT License · ",
        docLink: "中文文档",
        docHref: "https://github.com/franklioxygen/v2s/blob/main/README.zh-CN.md",
        privacy: "Privacy Policy",
        privacyHref: "privacy.html",
      },
    },
    zh: {
      meta: {
        title: "v2s — macOS 实时双语字幕",
        description:
          "v2s — 适用于会议、通话、直播和视频的 macOS 实时双语字幕。本地优先语音识别、本地翻译与轻量菜单栏工作流。",
      },
      a11y: {
        skip: "跳到正文",
        brand: "v2s 首页",
        nav: "主导航",
        menuOpen: "打开菜单",
        menuClose: "关闭菜单",
        langSwitch: "语言",
      },
      nav: {
        features: "功能",
        howItWorks: "使用方式",
        languages: "语言",
        privacy: "隐私",
        getStarted: "快速开始",
        github: "GitHub",
        download: "下载",
      },
      hero: {
        title: '<span class="nowrap">重视隐私的</span><wbr /><span class="nowrap">实时双语字幕</span>',
        lead:
          "v2s 把麦克风或任意 App 的声音变成双行字幕，显示在屏幕顶部。听原话，看译文，不用离开正在用的窗口。",
        storeBadge: "assets/mac-app-store-badge-zh-CN.svg",
        storeBadgeAlt: "Mac App Store 下载",
        ctaDownload: "从 GitHub 下载",
        facts: "免费开源，需要 macOS 15 或更高版本。",
        storeNote: "中国大陆请从 GitHub 下载。",
        shot: "images/subtitles.zh-CN.webp",
        shotAlt: "v2s 字幕条显示在视频会议上方，译文在上，原文在下",
      },
      highlights: {
        h1Title: "隐私优先",
        h1Body: "无需账号、分析或 v2s 云端后台。翻译在本地完成；所选语言支持时，语音识别也在本地完成。",
        h2Title: "菜单栏即用",
        h2Body: "始终一键可达。开始、停止与语言设置，无需离开会议或播放器全屏。",
        h3Title: "自选音频源",
        h3Body: "捕获麦克风或指定运行中应用的音频 — 而非整个系统混音。",
      },
      features: {
        eyebrow: "功能特性",
        title: "为实时对话而生，而非后期制作。",
        lead: "跟随另一种语言的现场语音所需的一切，无需在浏览器标签与笨重字幕应用之间来回切换。",
        f1Title: "实时悬浮字幕",
        f1Body: "第一行显示翻译，第二行显示原文 — 便于即时对照。",
        f2Title: "按应用捕获",
        f2Body: "将 Zoom、Teams、浏览器或播放器设为输入源，桌面其余部分保持安静。",
        f3Title: "Apple SpeechAnalyzer",
        f3Body: "基于 Apple 本地语音识别，适配 Mac 支持的语言。",
        f4Title: "Apple Translation",
        f4Body: "本地翻译；部分语言包可在系统设置中按需下载。",
        f5Title: "AI 摘要",
        f5Body: "长会后可用 Apple Intelligence 快速回顾字幕记录要点。",
        f6Title: "可读样式",
        f6Body: "调节悬浮条外观，在幻灯片、代码或深色视频上保持清晰可读。",
      },
      howItWorks: {
        eyebrow: "使用方式",
        title: "三步：从下载到字幕。",
        step1Title: "安装",
        step1Body: "从 Mac App Store、Homebrew 或 GitHub 获取 v2s。",
        step2Title: "配置",
        step2Body: "选择麦克风或应用音频，设置输入与字幕语言，首次使用时授予权限。",
        step3Title: "开始",
        step3Body: "在 v2s 菜单里点击「开始」，字幕就会实时出现在屏幕顶部。",
        shot: "images/menu.zh-CN.webp",
        shotAlt: "v2s 菜单，包含声音来源、语言和「开始」按钮",
      },
      inputLangs: {
        eyebrow: "输入与字幕语言",
        title: "语言选项与你的 Mac 相匹配。",
        lead: "v2s 会向 Apple 的 Speech 与 Translation 框架查询当前 Mac 的实际支持情况。可用选项会因 macOS 版本、硬件以及已安装或可下载的 Apple 语言模型而异。",
        inputExamples: "常见语音输入语言示例：",
        outputExamples: "其他字幕输出语言示例：",
        noteBefore: "应用会显示当前 Mac 上实际可用的选项，并在开始前验证所选翻译语言组合。 ",
        readmeLink: "阅读完整 README →",
        readmeHref: "https://github.com/franklioxygen/v2s/blob/main/README.zh-CN.md",
        chipCantonese: "粤语",
        chipZh: "简体中文",
        chipZhHant: "繁体中文",
        chipEn: "英语",
        chipFr: "法语",
        chipDe: "德语",
        chipAr: "阿拉伯语",
        chipNl: "荷兰语",
        chipHi: "印地语",
        chipId: "印度尼西亚语",
        chipIt: "意大利语",
        chipJa: "日语",
        chipKo: "韩语",
        chipPt: "葡萄牙语",
        chipRu: "俄语",
        chipEs: "西班牙语",
        chipTh: "泰语",
        chipTr: "土耳其语",
        chipUk: "乌克兰语",
        chipVi: "越南语",
      },
      privacy: {
        eyebrow: "隐私保护",
        title: "本地优先，回退逻辑透明。",
        li1: "无需账号、云端后台、分析或遥测",
        li2: "v2s 不会把音频或字幕文本发送到自己的服务器",
        li3: "翻译在本地完成；只有在语言没有本地模型时，语音识别才会使用 Apple 服务",
        li4: "仅在需要时请求语音、麦克风或应用音频捕获权限",
      },
      quickStart: {
        eyebrow: "快速开始",
        title: "三种安装方式，任选一种",
        storeBody: "自动安装和更新。暂未在中国大陆上架。",
        storeLink: "打开 App Store",
        brewBody: "在终端里运行这条命令。",
        directTitle: "直接下载",
        directBody: "下载 <code>.app.zip</code>，解压后把 <code>v2s.app</code> 拖到「应用程序」。",
        directLink: "前往最新版本",
        sourceNote:
          '想自己编译？下载<a href="https://github.com/franklioxygen/v2s" target="_blank" rel="noopener noreferrer">源代码</a>，用 Xcode 26 或更高版本打开 <code>v2s.xcodeproj</code>。',
        copy: "复制",
        copied: "已复制",
        copyFailed: "失败",
        copyCmd: "复制命令",
        permsTitle: "首次运行权限",
        perm1Title: "语音识别",
        perm1Body: "将音频转写为文本",
        perm2Title: "麦克风",
        perm2Body: "使用麦克风作为输入时",
        perm3Title: "音频捕获",
        perm3Body: "捕获其他应用音频时",
      },
      cta: {
        title: "准备好听懂每一句话？",
        body: "免费开源，为 macOS 打造。下载 v2s，让对话更易理解。",
        download: "从 Mac App Store 获取",
        star: "在 GitHub 标星",
      },
      footer: {
        trademarks:
          "Apple、Apple 标志、Mac 和 macOS 是 Apple Inc. 在美国及其他国家和地区注册的商标。App Store 是 Apple Inc. 的服务标记。",
        license: "MIT 许可证 · ",
        docLink: "English Doc",
        docHref: "https://github.com/franklioxygen/v2s/blob/main/README.md",
        privacy: "隐私政策",
        privacyHref: "privacy.html#zh",
      },
    },
  };

  function getNested(obj, path) {
    return path.split(".").reduce((o, k) => (o && o[k] !== undefined ? o[k] : null), obj);
  }

  function detectLang() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "zh") return stored;
    const browser = (navigator.language || "").toLowerCase();
    return browser.startsWith("zh") ? "zh" : "en";
  }

  // Use the first Chinese locale in browser preference order. A Simplified locale
  // takes precedence over any later Traditional locale. Never persisted in localStorage.
  function detectTraditionalVariant() {
    const candidates = (navigator.languages && navigator.languages.length)
      ? Array.prototype.slice.call(navigator.languages)
      : [navigator.language];
    for (const tag of candidates) {
      try {
        const locale = new Intl.Locale(tag);
        if (locale.language !== "zh") continue;
        const resolved = locale.maximize();
        if (resolved.script !== "Hant") return null;
        return resolved.region === "HK" || resolved.region === "MO" ? "hk" : "tw";
      } catch (err) {
        // Ignore malformed locale tags and continue through browser preferences.
      }
    }
    return null;
  }

  let currentLang = detectLang();

  // OpenCC runtime conversion (Simplified -> Traditional), loaded lazily from CDN.
  let converter = null;
  let converterRequested = false;
  const targetVariant = detectTraditionalVariant();

  function loadConverter() {
    if (!targetVariant || converterRequested || typeof document === "undefined") return;
    converterRequested = true;
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/opencc-js@1.0.5/dist/umd/full.js";
    script.async = true;
    script.onload = () => {
      try {
        converter = window.OpenCC.Converter({
          from: "cn",
          to: targetVariant === "hk" ? "hk" : "twp",
        });
      } catch (err) {
        converter = null;
        return;
      }
      // Re-render already-rendered text in Traditional.
      applyLang(currentLang);
    };
    script.onerror = () => {
      // OpenCC failed to load: page keeps working with Simplified.
      converter = null;
    };
    document.head.appendChild(script);
  }

  function t(key) {
    const localizedStrings = currentLang === "zh" ? strings.zh : strings.en;
    const value = getNested(localizedStrings, key) ?? getNested(strings.en, key) ?? "";
    // All translated output (title, meta, text, attrs, hrefs) passes through here,
    // so converting at this single point covers everything uniformly.
    return converter && currentLang === "zh" ? converter(value) : value;
  }

  function applyLang(lang) {
    currentLang = lang === "zh" ? "zh" : "en";
    localStorage.setItem(STORAGE_KEY, currentLang);

    const htmlLang = currentLang === "zh" && converter
      ? (targetVariant === "hk" ? "zh-HK" : "zh-TW")
      : currentLang === "zh" ? "zh-CN" : "en";
    document.documentElement.lang = htmlLang;
    document.documentElement.dataset.lang = currentLang;

    document.title = t("meta.title");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = t(key);
      if (value == null || value === "") return;
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const spec = el.getAttribute("data-i18n-attr");
      if (!spec) return;
      spec.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        const value = key ? t(key) : "";
        // A missing string keeps what the page already has. An empty src would make the badge vanish.
        if (attr && value) el.setAttribute(attr, value);
      });
    });

    // Converting text to Traditional cannot change a picture, so it names its own Traditional file.
    if (htmlLang === "zh-TW" || htmlLang === "zh-HK") {
      document.querySelectorAll("[data-src-hant]").forEach((el) => {
        el.setAttribute("src", el.getAttribute("data-src-hant"));
      });
    }

    document.querySelectorAll("[data-i18n-href]").forEach((el) => {
      const key = el.getAttribute("data-i18n-href");
      const value = key ? t(key) : "";
      if (value) el.setAttribute("href", value);
    });

    document.querySelectorAll(".lang-option").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.dispatchEvent(new CustomEvent("v2s:langchange", { detail: { lang: currentLang } }));
  }

  function initLangToggle() {
    document.querySelectorAll(".lang-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (lang && lang !== currentLang) applyLang(lang);
      });
    });
  }

  global.V2sI18n = {
    t,
    applyLang,
    initLangToggle,
    getLang: () => currentLang,
    detectLang,
  };

  applyLang(currentLang);
  loadConverter();
})(window);
