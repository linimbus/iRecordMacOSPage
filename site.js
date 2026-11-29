(() => {
  const nav = document.querySelector('.nav');
  const updateNav = () => {
    if (!nav) return;
    nav.style.borderBottomColor = window.scrollY > 8
      ? 'rgba(255, 255, 255, 0.08)'
      : 'transparent';
  };
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });
})();

(() => {
  const STORAGE_KEY = 'irecord-lang';

  const translations = {
    en: {
      'meta.title': 'iRecord — Native Screen Recording & Screenshot Editing for macOS',
      'meta.description': 'iRecord is a lightweight native macOS screen recorder and screenshot editor: full screen/window/region recording, system audio and microphone, scrolling capture, shape/text/mosaic/OCR editing, and a headless CLI.',
      'meta.ogDescription': 'Record, capture, stitch scrolling pages, edit, and run OCR—one lightweight native macOS tool.',
      'nav.aria': 'Main navigation',
      'nav.features': 'Features',
      'nav.interface': 'Interface',
      'nav.download': 'Download',
      'lang.label': 'Language',
      'hero.title': 'Record and capture.<br><span class="accent">One tool is all you need.</span>',
      'hero.lead': 'iRecord is a lightweight native macOS tool: record your screen, capture screenshots, stitch scrolling pages, and annotate with shapes, text, arrows, mosaics, and numbered badges in the built-in editor.',
      'hero.download': 'Download iRecord',
      'hero.meta': 'v1.2.3 · No third-party dependencies',
      'window.title': 'Screenshot Editor',
      'highlights.1': 'Full screen / window / region recording',
      'highlights.2': 'System audio + microphone',
      'highlights.3': 'Scrolling capture with auto-stitch',
      'highlights.4': 'OCR text recognition',
      'highlights.5': 'Headless CLI',
      'features.title': 'Designed for everyday screenshots and recordings',
      'features.sub': 'Everything is processed locally, with no third-party libraries and nothing uploaded.',
      'card1.title': 'Three recording modes',
      'card1.body': 'Full screen, a specific window, or a custom region. Supports pause/resume, cursor, and click highlights.',
      'card2.title': 'Audio and formats',
      'card2.body': 'System sound, microphone, or dual tracks. Export to MP4, MOV, ProRes, and GIF.',
      'card3.title': 'Screenshots and scrolling capture',
      'card3.body': 'Full screen, region, and window capture; release the mouse over a selection to capture instantly. Scrolling capture automatically stitches long pages.',
      'card4.title': 'Screenshot editor',
      'card4.body': 'Shapes, arrows, text, mosaics, freeform shapes, and numbered circles; adjust color, fill, font, and line width.',
      'card5.title': 'Frosted-glass control bar',
      'card5.body': 'Screenshot and recording entry points in one bar; recording shows a separate timer, volume, and pause/stop HUD.',
      'card6.title': 'Global shortcuts',
      'card6.body': 'Configurable shortcuts for recording, screenshot, region, window, and scrolling capture; no accessibility permission required.',
      'card7.title': 'Seven interface languages',
      'card7.body': 'English, Simplified Chinese, Japanese, Korean, German, French, and Spanish, applied instantly.',
      'card8.title': 'Headless CLI',
      'card8.body': '<code>irecord</code> supports synchronous recording, background sessions, target enumeration, and JSON output—ideal for automation and LLM integration.',
      'interface.title': 'Clean, native, and ready to use',
      'interface.sub': 'The control bar, editor, and settings all keep the native macOS feel.',
      'fig1.title': 'Unified control bar',
      'fig1.desc': 'Screenshot and recording entry points with a recording HUD',
      'fig2.title': 'Settings',
      'fig2.desc': 'Appearance, shortcuts, language, and output',
      'fig3.title': 'About',
      'fig3.desc': 'Version and details',
      'fig4.title': 'Recording area border',
      'fig4.desc': 'Configurable color, shown on screen only',
      'download.title': 'Ready to get started?',
      'download.body': 'Requires macOS 15.0 or later, with support for Apple Silicon and Intel. If Gatekeeper prompts you on first launch, right-click the app and choose “Open”.',
      'download.button': 'Download latest version',
      'footer.tagline': 'iRecord · A tiny native screen recorder for macOS.',
      'footer.tech': 'Built with ScreenCaptureKit, AVFoundation, Vision & SwiftUI.',
      'alt.hero': 'iRecord screenshot editor interface',
      'alt.screenshotBar': 'Unified screenshot and recording control bar, plus the separate recording HUD',
      'alt.settings': 'iRecord settings interface',
      'alt.about': 'iRecord About interface',
      'alt.border': 'Full-screen recording area border'
    },
    zh: {
      'meta.title': 'iRecord — macOS 原生录屏与截图编辑工具',
      'meta.description': 'iRecord 是一款轻量的 macOS 原生录屏与截图编辑工具：全屏/窗口/区域录制、系统音频与麦克风、滚动截屏、形状/文字/马赛克/OCR 编辑、无头 CLI。',
      'meta.ogDescription': '录制、截图、滚动截屏、编辑与 OCR，一个轻量的 macOS 原生工具。',
      'nav.aria': '主导航',
      'nav.features': '功能',
      'nav.interface': '界面',
      'nav.download': '下载',
      'lang.label': '语言',
      'hero.title': '录屏与截图，<br><span class="accent">一个工具就够。</span>',
      'hero.lead': 'iRecord 是一款轻量的 macOS 原生工具：录制屏幕、捕捉截图、滚动拼接，并在内置编辑器中添加形状、文字、箭头、马赛克和编号。',
      'hero.download': '下载 iRecord',
      'hero.meta': 'v1.2.3 · 无第三方依赖',
      'window.title': '截图编辑器',
      'highlights.1': '全屏 / 窗口 / 区域录制',
      'highlights.2': '系统音频 + 麦克风',
      'highlights.3': '滚动截屏与自动拼接',
      'highlights.4': 'OCR 文字识别',
      'highlights.5': '无头 CLI',
      'features.title': '为日常截图与录屏而设计',
      'features.sub': '所有处理都在本地完成，不依赖第三方库，不上传任何内容。',
      'card1.title': '三种录制方式',
      'card1.body': '全屏、指定窗口或自定义区域。支持暂停/恢复、鼠标指针与点击高亮。',
      'card2.title': '音频与格式',
      'card2.body': '系统声音、麦克风或双音轨。输出 MP4、MOV、ProRes 与 GIF。',
      'card3.title': '截图与滚动截屏',
      'card3.body': '全屏、区域、窗口截图；选区松开鼠标即自动截图。滚动截屏自动拼接长页面。',
      'card4.title': '截图编辑器',
      'card4.body': '形状、箭头、文字、马赛克、任意形状、圆形编号；颜色、填充、字体与线宽均可调。',
      'card5.title': '毛玻璃控制栏',
      'card5.body': '截图与录屏入口合并在一栏；录制时自动显示独立的计时、音量、暂停/停止控制条。',
      'card6.title': '全局快捷键',
      'card6.body': '录制、截图、区域、窗口、滚动截屏均可配置快捷键；无需辅助功能权限。',
      'card7.title': '七种界面语言',
      'card7.body': 'English、简体中文、日本語、한국어、Deutsch、Français、Español，切换立即生效。',
      'card8.title': '无头 CLI',
      'card8.body': '<code>irecord</code> 支持同步录制、后台会话、目标枚举与 JSON 输出，适合自动化和 LLM 调用。',
      'interface.title': '干净、原生、就手',
      'interface.sub': '控制栏、编辑器和设置都保持系统原生质感。',
      'fig1.title': '统一控制栏',
      'fig1.desc': '截图、录屏入口与录制 HUD',
      'fig2.title': '设置',
      'fig2.desc': '外观、快捷键、语言与输出',
      'fig3.title': '关于',
      'fig3.desc': '版本与说明',
      'fig4.title': '录制区域边框',
      'fig4.desc': '颜色可配置，仅显示在屏幕上',
      'download.title': '准备好开始了吗？',
      'download.body': '需要 macOS 15.0 或更高版本，支持 Apple Silicon 与 Intel。首次打开如遇 Gatekeeper 提示，请右键应用并选择“打开”。',
      'download.button': '下载最新版本',
      'footer.tagline': 'iRecord · 一款轻巧的 macOS 原生录屏工具。',
      'footer.tech': '使用 ScreenCaptureKit、AVFoundation、Vision 与 SwiftUI 构建。',
      'alt.hero': 'iRecord 截图编辑器界面',
      'alt.screenshotBar': '截图与录屏合并控制栏，以及录制时的独立控制条',
      'alt.settings': 'iRecord 设置界面',
      'alt.about': 'iRecord 关于界面',
      'alt.border': '全屏录制区域边框'
    }
  };

  const normalize = (lang) => (lang === 'zh' ? 'zh' : 'en');

  const readStored = () => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  };

  const store = (lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* Storage may be unavailable; language still applies for this visit. */
    }
  };

  const apply = (lang) => {
    const dict = translations[lang];

    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = dict[el.dataset.i18n];
      if (value != null) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const value = dict[el.dataset.i18nHtml];
      if (value != null) el.innerHTML = value;
    });

    document.querySelectorAll('[data-i18n-content]').forEach((el) => {
      const value = dict[el.dataset.i18nContent];
      if (value != null) el.setAttribute('content', value);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const value = dict[el.dataset.i18nAlt];
      if (value != null) el.setAttribute('alt', value);
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const value = dict[el.dataset.i18nAriaLabel];
      if (value != null) el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('[data-set-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
    });
  };

  const params = new URLSearchParams(window.location.search);
  const requested = params.get('lang');
  const initial = requested ? normalize(requested) : normalize(readStored());

  apply(initial);

  document.querySelectorAll('[data-set-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      const lang = normalize(button.dataset.setLang);
      apply(lang);
      store(lang);

      if (params.has('lang')) {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url);
      }
    });
  });
})();
