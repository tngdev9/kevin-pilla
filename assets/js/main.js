// RAG Receptionist — GitHub Pages interactivity with real i18n
(function() {
  'use strict';

  const themeToggle = document.getElementById('themeToggle');
  const langToggle = document.getElementById('langToggle');
  const htmlEl = document.documentElement;

  // ---- i18n dictionary ----
  const I18N = {
    en: {
      'nav.home': 'Home',
      'nav.demo': 'Demo Videos',
      'nav.docs': 'Documentation',
      'nav.live': 'Live App →',
      'hero.kicker': 'DeskRoute Portfolio · Pacific Bridge Trading',
      'hero.title': 'RAG Receptionist',
      'hero.sub': 'A multilingual (EN / 中文 / Filipino) AI voice receptionist on Azure — self-hosted LiveKit, Postgres RAG, and permanent call archives served from Azure Blob.',
      'hero.demo': 'Watch Demo',
      'hero.live': 'Open Live App',
      'whats.kicker': 'What\'s here',
      'whats.title': 'Live deployment, recordings, and docs',
      'whats.desc': 'Everything you need to evaluate the deployment: the as-built Azure architecture, a downloadable PDF, two screen-recorded demo videos, and an extended tour of the live app.',
      'card.demo.title': '🎬 Demo Videos',
      'card.demo.desc': 'Two 55-second screen recordings of the live deployment: the retrieval agent answering with citations, then a real trilingual call with its transcript, share page, and connector inventory.',
      'card.demo.link': 'Watch videos →',
      'card.tour.title': '🗺️ Extended Tour',
      'card.tour.desc': 'A 4:20 narrated walkthrough of the entire app with captions in English and Mandarin. Covers calls, chat, connectors, email, calendar, metrics, MCP, and escalations.',
      'card.tour.link': 'Watch tour →',
      'card.arch.title': '📐 Architecture',
      'card.arch.desc': 'As-built Azure architecture: Load Balancer Standard, Caddy, self-hosted LiveKit, Postgres 16 RAG, Docker, and Azure Blob storage for permanent call share links.',
      'card.arch.link': 'Read docs →',
      'links.kicker': 'Live links',
      'links.title': 'Production endpoints',
      'link.app': '🌐 Live App',
      'link.app.desc': 'https://4-198-105-128.sslip.io',
      'link.livekit': '🔴 LiveKit Signalling',
      'link.livekit.desc': 'https://livekit-4-198-105-128.sslip.io',
      'link.tour.en': '🎬 Tour (EN)',
      'link.tour.en.desc': '4:20 narrated walkthrough',
      'link.tour.zh': '🎬 Tour (中文)',
      'link.tour.zh.desc': '4:20 中文旁白漫游',
      'badge.live': 'Live',
      'badge.blob': 'Blob SAS',
      'arch.kicker': 'Architecture at a glance',
      'arch.title': 'Single-VM Azure deployment',
      'arch.desc': 'Load Balancer Standard → Caddy (TLS) → SPA + API :8080 / Voice Worker :8081 → LiveKit :7880/7881 + Redis → Postgres 16 RAG → Azure Blob (calls + docs). All on one Standard_D4als_v7 VM in australiasoutheast.',
      'demo.kicker': 'Demo Recordings',
      'demo.title': 'Demo Videos',
      'demo.desc': 'Screen recordings of the live deployment at <code>https://4-198-105-128.sslip.io</code>. Each shows the retrieval agent answering with citations, then a real trilingual call with its transcript, share page, and connector inventory.',
      'demo.short': 'Short Demos (55 s each)',
      'demo.short.desc': 'Two 55-second screen recordings of the live deployment: the retrieval agent answering with citations, then a real trilingual call with its transcript, share page, and connector inventory.',
      'demo.tour': 'Extended Tour (4:20 each)',
      'demo.tour.desc': 'An extended walkthrough of the live deployment with TTS narration and captions in both languages. Covers the full app: calls, chat, connectors, email, calendar, metrics, sheet, MCP, escalations, and knowledge.',
      'video.en.title': 'English Demo',
      'video.en.desc': 'Full English UI. RAG question in English with citation chips, trilingual call transcript (EN → 普通话 → Filipino), share page publish, connectors, and the <code>中文</code> toggle.',
      'video.zh.title': 'Mandarin Demo',
      'video.zh.desc': 'Full Chinese UI, captions and title cards in Mandarin. RAG question asked in Chinese (<q>订单可以分批发货吗？仓库分别在哪里？</q>) with the answer coming back in Chinese from English source records. Ends by flipping the UI back to English.',
      'video.tour.en.title': 'Extended Tour — English',
      'video.tour.en.desc': '4:21 narrated walkthrough with English captions and TTS narration. Calls → Chat → Connectors → Email → Calendar → Metrics → Sheet → MCP → Escalations → Knowledge.',
      'video.tour.zh.title': 'Extended Tour — 中文',
      'video.tour.zh.desc': '4:20 中文旁白漫游。通话 → 问答 → 连接器 → 邮件 → 日历 → 指标 → 表格 → MCP → 升级 → 知识库。',
      'beats.title': 'What each video shows',
      'tour.beats.title': 'Tour beats',
      'notice.demo': '<strong>Honest notes:</strong> There is no live phone call — SIP is disabled and the VM has no audio device, so the voice segment plays the call\'s own <code>.mp3</code> recording mixed in at the transcript moment. For a clean take, the demo account\'s chat history was cleared before recording, and the Share click published a real share page for that call. Both videos mux the call audio as AAC inside MP4, so they play in every browser including Safari/iPhone.',
      'notice.tour': '<strong>Audio mix:</strong> Narration via TTS (EN: <code>en-US-AriaNeural</code>, ZH: <code>zh-CN-XiaoxiaoNeural</code>) synced to each beat; captions on-screen matching narration; call audio from the rebuilt 42 s trilingual call mixed in at the call page (agent TTS + real caller clips).',
      'docs.kicker': 'Documentation',
      'docs.title': 'Architecture & Operations',
      'docs.sub': 'As-built Azure architecture for the RAG Receptionist: edge, single-VM runtime, Postgres RAG, blob sharing, identity and operations.',
      'docs.pdf.kicker': 'Download',
      'docs.pdf.title': 'Architecture PDF',
      'docs.pdf.desc': 'The complete as-built architecture document as a printable PDF.',
      'docs.pdf.link': 'Download Architecture PDF',
      'docs.arch.kicker': 'Architecture at a glance',
      'docs.arch.title': 'Single-VM Azure deployment',
      'docs.arch.desc': 'Load Balancer Standard → Caddy (TLS) → SPA + API :8080 / Voice Worker :8081 → LiveKit :7880/7881 + Redis → Postgres 16 RAG → Azure Blob (calls + docs). All on one Standard_D4als_v7 VM in australiasoutheast.',
      'comp.compute': 'Compute',
      'comp.network': 'Network & Edge',
      'comp.runtime': 'VM Runtime (systemd + Docker)',
      'comp.data': 'Data Layer',
      'comp.storage': 'Storage & Call Sharing',
      'comp.model': 'Model Layer',
      'comp.identity': 'Identity & OAuth',
      'comp.telephony': 'Telephony',
      'flow.call': 'Inbound call',
      'flow.share': 'Share page publish',
      'flow.lifecycle': 'Scheduled work / instance lifecycle',
      'sec.kicker': 'Security posture',
      'sec.implemented': 'Implemented',
      'sec.risks': 'Open risks / known gaps',
      'sec.risk': 'Risk',
      'sec.impact': 'Impact',
      'sec.mitigation': 'Mitigation path',
      'cost.title': 'Cost snapshot',
      'cost.item': 'Item',
      'cost.figure': 'Figure',
      'cost.note': 'The design intentionally stays on an L4 load balancer + Caddy: a WAF-capable App Gateway or Front Door would multiply the monthly bill without changing the demo\'s capability.',
      'deploy.title': 'Deployment & operations',
      'deploy.deploy': 'Deploy (no CI):',
      'deploy.verify': 'Verification:',
      'deploy.lifecycle': 'Start / stop:',
      'notbuilt.title': 'Not built yet',
      'appA.title': 'Appendix A — Named resources',
      'appB.title': 'Appendix B — Service map',
      'app.type': 'Type',
      'app.name': 'Name',
      'app.layer': 'Layer',
      'app.tech': 'Technology',
      'app.managed': 'Managed by',
      'res.kicker': 'Downloadable resources',
      'res.pdf': '📄 Architecture PDF',
      'res.pdf.desc': 'Full as-built architecture document',
      'res.github': '🔗 GitHub Profile',
      'res.github.desc': 'tngdev9 — more projects',
      'badge.live': 'Live',
      'badge.blob': 'Blob SAS',
      'badge.external': 'External',
      'footer': 'tngdev9 · Built on Azure · Links valid until 2036',
      'footer.source': 'Demo data only — no production credentials',
      'lang.en': 'EN',
      'lang.zh': '中文',
      'lang.switch': 'Switch language',
      '404.kicker': 'Page Not Found',
      '404.title': 'Page Not Found',
      '404.desc': 'The page you\'re looking for doesn\'t exist. Redirecting to the home page&hellip;',
      '404.gohome': 'Go to Home',
      '404.gohomedesc': 'Click below to return to the tngdev9 portfolio home page.',
      '404.btn.home': 'Home Page',
      'site.kicker': 'tngdev9 · Portfolio',
      'site.title': 'Building on Azure & Beyond',
      'site.sub': 'AI voice receptionists, cloud infrastructure, RAG systems, and software engineering projects. Live demos, documentation, and open-source code.',
      'projects.kicker': 'All Projects',
      'projects.title': 'Project List',
      'projects.desc': 'Live demos, recordings, and documentation for deployed projects.',
      'rag.title': 'RAG Receptionist',
      'rag.desc': 'A multilingual AI voice receptionist on Azure — self-hosted LiveKit, Postgres RAG, and permanent call archives served from Azure Blob.',
      'rag.status': 'Live Demo',
      'rag.link.app': 'Open Live App →',
      'rag.link.demo': 'Watch Videos →',
      'rag.link.docs': 'Read Docs →',
      'demo-videos.title': 'Demo Videos — RAG Receptionist',
      'demo-videos.desc': 'Screen recordings of the live deployment at <code>https://4-198-105-128.sslip.io</code>. Each shows the retrieval agent answering with citations, then a real trilingual call with its transcript, share page, and connector inventory.',
      'tour-videos.title': 'Extended Tour — RAG Receptionist',
      'tour-videos.desc': 'A 4:20 narrated walkthrough of the entire app with captions in English and Mandarin. Covers calls, chat, connectors, email, calendar, metrics, sheet, MCP, escalations, and knowledge.',
      'footer': 'tngdev9 · Built on Azure · Links valid until 2036',
      'footer.source': 'Demo data only — no production credentials',
      'lang.en': 'EN',
      'lang.zh': '中文',
      'lang.switch': 'Switch language',
    },
    zh: {
      'nav.home': '首页',
      'nav.demo': '演示视频',
      'nav.docs': '文档',
      'nav.live': '在线应用 →',
      'hero.kicker': 'DeskRoute 作品集 · Pacific Bridge Trading',
      'hero.title': 'RAG 智能前台',
      'hero.sub': '一套部署在 Azure 上的多语言（英语 / 中文 / 菲律宾语）AI 语音前台 — 自托管 LiveKit、Postgres RAG，通话永久归档存于 Azure Blob。',
      'hero.demo': '观看演示',
      'hero.live': '打开在线应用',
      'whats.kicker': '内容概览',
      'whats.title': '在线部署、录屏与文档',
      'whats.desc': '评估部署所需的一切：实测 Azure 架构、可下载 PDF、两段 55 秒演示录屏，以及完整应用的 4 分钟导览。',
      'card.demo.title': '🎬 演示视频',
      'card.demo.desc': '两段 55 秒录屏：检索智能体引用作答，真实三语通话、转写、分享页与连接器清单。',
      'card.demo.link': '观看视频 →',
      'card.tour.title': '🗺️ 完整导览',
      'card.tour.desc': '4 分钟 20 秒中英双语旁白漫游，覆盖通话、问答、连接器、邮件、日历、指标、MCP 与升级。',
      'card.tour.link': '观看导览 →',
      'card.arch.title': '📐 架构文档',
      'card.arch.desc': '实测 Azure 架构：负载均衡器标准版、Caddy、自托管 LiveKit、Postgres 16 RAG、Docker 与 Azure Blob 永久分享链接。',
      'card.arch.link': '阅读文档 →',
      'rag.link.app': 'Open Live App →',
      'rag.link.demo': 'Watch Videos →',
      'rag.link.docs': 'Read Docs →',
      'demo-videos.title': 'Demo Videos — RAG Receptionist',
      'demo-videos.desc': 'Screen recordings of the live deployment at <code>https://4-198-105-128.sslip.io</code>. Each shows the retrieval agent answering with citations, then a real trilingual call with its transcript, share page, and connector inventory.',
      'tour-videos.title': 'Extended Tour — RAG Receptionist',
      'tour-videos.desc': 'A 4:20 narrated walkthrough of the entire app with captions in English and Mandarin. Covers calls, chat, connectors, email, calendar, metrics, sheet, MCP, escalations, and knowledge.',
      'rag.demo.en.title': 'English Demo',
      'rag.demo.en.desc': 'Full English UI. RAG question in English with citation chips, trilingual call transcript (EN → 普通话 → Filipino), share page publish, connectors, and the <code>EN</code> toggle.',
      'rag.demo.zh.title': 'Mandarin Demo',
      'rag.demo.zh.desc': 'Full Chinese UI, captions and title cards in Mandarin. RAG question asked in Chinese (<q>订单可以分批发货吗？仓库分别在哪里？</q>) with the answer coming back in Chinese from English source records.',
      'tour.en.title': 'Extended Tour — English',
      'tour.en.desc': '4:21 narrated walkthrough with English captions and TTS narration.',
      'tour.zh.title': 'Extended Tour — 中文',
      'tour.zh.desc': '4:20 中文旁白漫游。通话 → 问答 → 连接器 → 邮件 → 日历 → 指标 → 表格 → MCP → 升级 → 知识库。',
      'links.kicker': '在线链接',
      'links.title': '生产环境端点',
      'link.app': '🌐 在线应用',
      'link.app.desc': 'https://4-198-105-128.sslip.io',
      'link.livekit': '🔴 LiveKit 信令',
      'link.livekit.desc': 'https://livekit-4-198-105-128.sslip.io',
      'link.tour.en': '🎬 导览 (EN)',
      'link.tour.en.desc': '4:20 英文旁白漫游',
      'link.tour.zh': '🎬 导览 (中文)',
      'link.tour.zh.desc': '4:20 中文旁白漫游',
      'badge.live': '在线',
      'badge.blob': 'Blob SAS',
      'arch.kicker': '架构概览',
      'arch.title': '单虚拟机 Azure 部署',
      'arch.desc': '负载均衡器标准版 → Caddy (TLS) → SPA + API :8080 / 语音 Worker :8081 → LiveKit :7880/7881 + Redis → Postgres 16 RAG → Azure Blob (通话 + 文档)。全部在 australiasoutheast 的单台 Standard_D4als_v7 虚拟机上运行。',
      'demo.kicker': '演示录屏',
      'demo.title': '演示视频',
      'demo.desc': '<code>https://4-198-105-128.sslip.io</code> 在线部署的录屏。每段展示检索智能体引用作答，随后真实三语通话、转写、分享页与连接器清单。',
      'demo.short': '短演示 (各 55 秒)',
      'demo.short.desc': '两段 55 秒录屏：检索智能体引用作答，随后真实三语通话、转写、分享页与连接器清单。',
      'demo.tour': '完整导览 (各 4:20)',
      'demo.tour.desc': '完整应用的中英双语旁白漫游。覆盖通话、问答、连接器、邮件、日历、指标、MCP 与升级。',
      'video.en.title': '英文演示',
      'video.en.desc': '全英文界面。RAG 中文提问附引用芯片，三语通话转写 (英语 → 普通话 → 菲律宾语)、分享页发布、连接器与 <code>EN</code> 切换。',
      'video.zh.title': '中文演示',
      'video.zh.desc': '全中文界面、字幕与标题卡。RAG 中文提问 (<q>订单可以分批发货吗？仓库分别在哪里？</q>) 从英文来源返回中文答案。结尾切回英文界面。',
      'video.tour.en.title': '完整导览 — 英文',
      'video.tour.en.desc': '4:21 英文旁白漫游。通话 → 问答 → 连接器 → 邮件 → 日历 → 指标 → 表格 → MCP → 升级 → 知识库。',
      'video.tour.zh.title': '完整导览 — 中文',
      'video.tour.zh.desc': '4:20 中文旁白漫游。通话 → 问答 → 连接器 → 邮件 → 日历 → 指标 → 表格 → MCP → 升级 → 知识库。',
      'beats.title': '每段视频内容',
      'tour.beats.title': '导览节拍',
      'notice.demo': '<strong>说明：</strong> 无真实电话拨入 — SIP 未启用且虚拟机无音频设备，语音片段播放的是通话自身的 <code>.mp3</code> 录音。为保证演示干净，录制前清空了演示账号的聊天记录，Share 点击发布了真实分享页。两段视频均将通话音频以 AAC 封入 MP4，可在包括 Safari/iPhone 在内的所有浏览器播放。',
      'notice.tour': '<strong>音频混音：</strong> 旁白由 TTS 生成 (EN: <code>en-US-AriaNeural</code>, ZH: <code>zh-CN-XiaoxiaoNeural</code>) 并与各节拍同步；屏幕字幕与旁白同步；通话音频来自重构的 42 秒三语录音 (Agent TTS + 真实来电者片段)，在通话页面混入。',
      'docs.kicker': '文档',
      'docs.title': '架构与运维',
      'docs.sub': 'RAG 智能前台的实测 Azure 架构：边缘、单虚拟机运行时、Postgres RAG、Blob 分享、身份与运维。',
      'docs.pdf.kicker': '下载',
      'docs.pdf.title': '架构 PDF',
      'docs.pdf.desc': '完整的实测架构文档，可打印 PDF。',
      'docs.pdf.link': '下载架构 PDF',
      'docs.arch.kicker': '架构概览',
      'docs.arch.title': '单虚拟机 Azure 部署',
      'docs.arch.desc': '负载均衡器标准版 → Caddy (TLS) → SPA + API :8080 / 语音 Worker :8081 → LiveKit :7880/7881 + Redis → Postgres 16 RAG → Azure Blob (通话 + 文档)。全部在 australiasoutheast 的单台 Standard_D4als_v7 虚拟机上运行。',
      'comp.compute': '计算',
      'comp.network': '网络与边缘',
      'comp.runtime': '虚拟机运行时 (systemd + Docker)',
      'comp.data': '数据层',
      'comp.storage': '存储与通话分享',
      'comp.model': '模型层',
      'comp.identity': '身份与 OAuth',
      'comp.telephony': '电话',
      'flow.call': '来电流程',
      'flow.share': '分享页发布',
      'flow.lifecycle': '计划工作 / 实例生命周期',
      'sec.kicker': '安全态势',
      'sec.implemented': '已实施',
      'sec.risks': '已知风险与缺口',
      'sec.risk': '风险',
      'sec.impact': '影响',
      'sec.mitigation': '缓解路径',
      'cost.title': '成本快照',
      'cost.item': '项目',
      'cost.figure': '金额',
      'cost.note': '设计刻意保留 L4 负载均衡器 + Caddy：WAF 级应用网关或 Front Door 会在不改变演示能力的前提下成倍增加月度账单。',
      'deploy.title': '部署与运维',
      'deploy.deploy': '部署 (无 CI)：',
      'deploy.verify': '验证：',
      'deploy.lifecycle': '启动 / 停止：',
      'notbuilt.title': '尚未构建',
      'appA.title': '附录 A — 资源清单',
      'appB.title': '附录 B — 服务映射',
      'app.type': '类型',
      'app.name': '名称',
      'app.layer': '层级',
      'app.tech': '技术',
      'app.managed': '管理方',
      'res.kicker': '可下载资源',
      'res.pdf': '📄 架构 PDF',
      'res.pdf.desc': '完整的实测架构文档',
      'res.github': '🔗 GitHub 主页',
      'res.github.desc': 'tngdev9 — 更多项目',
      'badge.live': '在线',
      'badge.blob': 'Blob SAS',
      'badge.external': '外部',
      'footer': 'RAG Receptionist · Pacific Bridge Trading · Built on Azure · Links valid until 2036',
      'footer.source': '来源：tngdev9 · 仅演示数据 — 无生产凭据',
      'lang.en': 'EN',
      'lang.zh': '中文',
      'lang.switch': '切换语言',
      '404.kicker': '页面未找到',
      '404.title': '页面未找到',
      '404.desc': '您查找的页面不存在。正在重定向到主页&hellip;',
      '404.gohome': '返回主页',
      '404.gohomedesc': '点击下方按钮返回 tngdev9 作品集主页。',
      '404.btn.home': '主页',
    }
  };

  // ---- State ----
  const themeToggle = document.getElementById('themeToggle');
  const langToggle = document.getElementById('langToggle');
  const langDropdown = document.getElementById('langDropdown');
  const htmlEl = document.documentElement;

  // Theme
  const savedTheme = localStorage.getItem('theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = savedTheme ? savedTheme === 'dark' : systemDark;
  htmlEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggle.addEventListener('click', () => {
    const dark = htmlEl.getAttribute('data-theme') === 'dark';
    htmlEl.setAttribute('data-theme', dark ? 'light' : 'dark');
    localStorage.setItem('theme', dark ? 'light' : 'dark');
  });

  // Language — detect system on first visit
  function getInitialLang() {
    const saved = localStorage.getItem('lang');
    if (saved) return saved;
    const navLang = navigator.language || navigator.userLanguage || 'en';
    return navLang.startsWith('zh') ? 'zh' : 'en';
  }

  let currentLang = getInitialLang();
  htmlEl.setAttribute('lang', currentLang);
  langToggle.textContent = currentLang === 'en' ? 'EN' : '中文';

  function applyLang(lang) {
    currentLang = lang;
    htmlEl.setAttribute('lang', lang);
    langToggle.textContent = lang === 'en' ? 'EN' : '中文';
    localStorage.setItem('lang', lang);

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const dict = I18N[lang];
      if (dict && dict[key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = dict[key];
        } else if (el.hasAttribute('data-i18n-html')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // Filter videos by language: show only videos matching current language
    document.querySelectorAll('.video-card').forEach(card => {
      const cardLang = card.getAttribute('data-lang');
      if (cardLang === lang) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });

    // Update dropdown
    const dropdownBtn = document.getElementById('langDropdownBtn');
    if (dropdownBtn) dropdownBtn.textContent = lang === 'en' ? 'EN' : '中文';
    langToggle.setAttribute('aria-label', lang === 'en' ? '切换到中文' : 'Switch to English');
  }

  // Initialize
  const savedLang = localStorage.getItem('lang');
  const initialLang = savedLang || (navigator.language || navigator.userLanguage || 'en').startsWith('zh') ? 'zh' : 'en';
  currentLang = initialLang;
  htmlEl.setAttribute('lang', currentLang);
  langToggle.textContent = currentLang === 'en' ? 'EN' : '中文';
  applyLang(currentLang);

  // Language dropdown toggle
  langToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const dropdown = document.getElementById('langDropdown');
    dropdown.classList.toggle('open');
  });

  // Dropdown item clicks
  document.querySelectorAll('#langDropdown [data-lang]').forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const lang = e.currentTarget.getAttribute('data-lang');
      applyLang(lang);
      document.getElementById('langDropdown').classList.remove('open');
    });
  });

  // Close dropdown on outside click
  document.addEventListener('click', () => {
    document.getElementById('langDropdown').classList.remove('open');
  });

  // Theme toggle
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  themeToggle.addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'light' : 'dark');
    localStorage.setItem('theme', dark ? 'light' : 'dark');
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Copy code blocks
  function updateCopyButtons() {
    const copyText = currentLang === 'en' ? 'Copy' : '复制';
    const copiedText = currentLang === 'en' ? 'Copied!' : '已复制!';
    document.querySelectorAll('pre').forEach(pre => {
      if (pre.querySelector('.copy-btn')) return;
      const btn = document.createElement('button');
      btn.textContent = copyText;
      btn.className = 'copy-btn';
      btn.style.cssText = 'position:absolute;top:8px;right:8px;padding:4px 8px;font-size:11px;background:var(--accent-soft);color:var(--accent);border:1px solid var(--line);border-radius:4px;cursor:pointer;opacity:0;transition:opacity .2s;';
      btn.addEventListener('click', () => {
        navigator.clipboard.writeText(pre.textContent).then(() => {
          btn.textContent = copiedText;
          setTimeout(() => btn.textContent = copyText, 1500);
        });
      });
      pre.style.position = 'relative';
      pre.appendChild(btn);
      pre.addEventListener('mouseenter', () => btn.style.opacity = '1');
      pre.addEventListener('mouseleave', () => btn.style.opacity = '0');
    });
  }

  // Update copy buttons when language changes
  const origApplyLang = applyLang;
  applyLang = function(lang) {
    origApplyLang(lang);
    updateCopyButtons();
  };

  // Initialize copy buttons
  updateCopyButtons();

  // Video lazy-load
  if ('IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const video = entry.target;
          if (video.dataset.src) {
            video.src = video.dataset.src;
            video.load();
            obs.unobserve(video);
          }
        }
      });
    }, { rootMargin: '200px' });
    document.querySelectorAll('video[data-src]').forEach(v => videoObserver.observe(v));
  }

  // Smooth reveal for cards
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.card, .video-card, .link-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });
})();