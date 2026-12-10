// RAG Receptionist — GitHub Pages interactivity with real i18n
(function() {
  'use strict';

  const I18N = {
    en: {
      'nav.home': 'Home',
      'nav.demo': 'Demo Videos',
      'nav.projects': 'Projects',
      'nav.docs': 'Documentation',
      'site.title': 'Kevin Uy Pilla — AI & Cloud Consultant',
      'hero.kicker': 'Kevin Uy Pilla',
      'hero.title': 'AI & Cloud Consultant',
      'hero.sub': 'I build AI voice agents, retrieval systems, and the cloud infrastructure behind them.',
      'hero.projects': 'View Projects',
      'projects.kicker': 'All Projects',
      'projects.title': 'Project List',
      'projects.desc': 'Live demos, recordings, and documentation for deployed projects.',
      'projects.soon.title': 'Coming Soon',
      'projects.soon.badge': 'Planned',
      'projects.soon.desc': 'More projects will be added here as they are deployed.',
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
      'rag.demo.en.title': 'English Demo',
      'rag.demo.en.desc': 'Full English UI. RAG question in English with citation chips, trilingual call transcript (EN → 普通话 → Filipino), share page publish, connectors, and the <code>中文</code> toggle.',
      'rag.demo.zh.title': 'Mandarin Demo',
      'rag.demo.zh.desc': 'Full Chinese UI, captions and title cards in Mandarin. RAG question asked in Chinese (<q>订单可以分批发货吗？仓库分别在哪里？</q>) with the answer coming back in Chinese from English source records.',
      'booking.kicker': 'Booking & Calendar',
      'booking.title': 'A Real Booking, End to End',
      'booking.desc': 'The agent checks the calendar while the caller is on the line, writes the appointment through the MCP <code>book_appointment</code> tool, and the reload shows it in the calendar.',
      'booking.en.title': 'Booking — English',
      'booking.en.desc': 'An empty week, a real MCP <code>book_appointment</code> call, then a reload: Ana Reyes, Friday 10:00, Confirmed.',
      'booking.zh.title': '预约演示 — 中文',
      'booking.zh.desc': '空白日历 → 真实调用 MCP <code>book_appointment</code> → 刷新后显示 Ana Reyes，周五上午 10:00，已确认。',
      'notice.booking': '<strong>Not a mock:</strong> the appointment is a real row in Postgres, written by the MCP <code>book_appointment</code> tool while the page sat open. The reload is a real reload of the live app; only the narration is synthetic.',
      'tour.en.title': 'Extended Tour — English',
      'tour.en.desc': '4:21 narrated walkthrough with English captions and TTS narration.',
      'tour.zh.title': 'Extended Tour — 中文',
      'tour.zh.desc': '4:20 中文旁白漫游。通话 → 问答 → 连接器 → 邮件 → 日历 → 指标 → 表格 → MCP → 升级 → 知识库。',
      'beats.title': 'What each video shows',
      'tour.beats.title': 'Tour beats',
      'rag.beat0': 'Title card — Pacific Bridge Trading, RAG Receptionist',
      'rag.beat1': 'Home dashboard — calls, escalations, bookings, corpus',
      'rag.beat2': 'Chat agent types a question; retrieves before answering',
      'rag.beat3': 'Grounded answer with citation chips (split policy, warehouses)',
      'rag.beat4': 'Trilingual call — English → Mandarin → Filipino',
      'rag.beat5': 'Publishes non-expiring share archive',
      'rag.beat6': 'Connectors: 17 ERP + 5 document sources',
      'rag.beat7': 'UI language toggle; transcript stays as spoken',
      'rag.beat8': 'End card — every answer from a stored record',
      'notice.demo': '<strong>Honest notes:</strong> No live phone call — SIP is disabled and the VM has no audio device. The voice segment plays the call\'s own <code>.mp3</code> recording mixed at the transcript moment. For a clean take, the demo account\'s chat history was cleared before recording, and the Share click published a real share page for that call. Both videos mux call audio as AAC inside MP4, playing in every browser including Safari/iPhone.',
      'notice.tour': '<strong>Audio mix:</strong> Narration via TTS (EN: <code>en-US-AriaNeural</code>, ZH: <code>zh-CN-XiaoxiaoNeural</code>) synced to each beat; captions on-screen matching narration; call audio from the rebuilt 42 s trilingual call mixed at the call page (agent TTS + real caller clips).',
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
      'flow.call': 'Inbound Call',
      'flow.share': 'Share Page Publish',
      'flow.lifecycle': 'Scheduled Work / Instance Lifecycle',
      'sec.kicker': 'Security Posture',
      'sec.implemented': 'Implemented',
      'cost.title': 'Cost Snapshot',
      'cost.item': 'Item',
      'cost.figure': 'Figure',
      'cost.note': 'Design stays on L4 load balancer + Caddy: WAF-capable App Gateway or Front Door would multiply the bill without changing demo capability.',
      'deploy.title': 'Deployment & Operations',
      'deploy.deploy': 'Deploy (no CI):',
      'deploy.verify': 'Verification:',
      'deploy.lifecycle': 'Start / Stop:',
      'appA.title': 'Appendix A — Named Resources',
      'appB.title': 'Appendix B — Service Map',
      'app.type': 'Type',
      'app.name': 'Name',
      'app.layer': 'Layer',
      'app.tech': 'Technology',
      'app.managed': 'Managed by',
      'res.kicker': 'Downloadable Resources',
      'res.pdf': '📄 Architecture PDF',
      'res.pdf.desc': 'Full as-built architecture document',
      'badge.live': 'Live',
      'badge.blob': 'Blob SAS',
      'badge.external': 'External',
      'footer': 'Kevin Uy Pilla · Built on Azure · Links valid until 2036',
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
      'docs.hero.title': 'Architecture & Operations',
      'docs.hero.sub': 'As-built reference for the RAG Receptionist: the edge, the single-VM runtime, the Postgres retrieval layer, blob-backed call sharing, identity, security posture and operations.',
      'docs.chip.asbuilt': 'As-built · verified live',
      'docs.chip.updated': 'Updated 19 Nov 2026',
      'docs.action.pdf': 'Download PDF (English)',
      'docs.action.print': 'Print this page',
      'docs.action.live': 'Open the live app',
      'docs.toc': 'On this page',
      'docs.s1.nav': 'What this system is',
      'docs.s2.nav': 'Architecture at a glance',
      'docs.s3.nav': 'Component inventory',
      'docs.s4.nav': 'Data flows',
      'docs.s5.nav': 'Security posture',
      'docs.s6.nav': 'Cost snapshot',
      'docs.s7.nav': 'Deployment & operations',
      'docs.apa.nav': 'Appendix A — named resources',
      'docs.apb.nav': 'Appendix B — service map',
      'docs.s1.title': 'What this system is',
      'docs.s1.lead': 'An AI voice receptionist that answers calls, talks to callers in English, Mandarin and Tagalog, retrieves answers from a company knowledge base (RAG), books appointments, escalates to humans, and publishes a shareable, playable transcript of every call.',
      'docs.s1.p2': 'The deployment is deliberately single-host: one Azure VM running the API, the voice worker, LiveKit (self-hosted), Postgres and Caddy, with Azure Blob used for anything that must outlive the VM.',
      'docs.s1.note.t': 'Secrets are not in this document.',
      'docs.s1.note.b': 'SSH keys, AUTH_SECRET, OAuth client secrets, the LiveKit API secret and storage keys live in apps/api/.env, apps/voice/.env and ~/livekit/creds.env on the VM.',
      'docs.s2.title': 'Architecture at a glance',
      'docs.s2.lead': 'Drag to pan, scroll or pinch to zoom, and click any component to read what it does and how it is configured. Edges highlight as you inspect a node.',
      'docs.s2.note.t': 'Why one host?',
      'docs.s2.note.b': 'The demo optimises for a reproducible build and a small bill, not for redundancy. Every trade-off that follows — no HA, no CI/CD, a public origin IP — is a direct consequence of that choice.',
      'docs.s3.title': 'Component inventory',
      'docs.s3.lead': 'Every moving part of the deployment, with the values actually in use. Filter by name to narrow the list.',
      'docs.s4.title': 'Data flows',
      'docs.s4.lead': 'Three paths matter: what happens on an inbound call, how a share page is published, and how the instance itself is run.',
      'docs.filter': 'Filter components — try “postgres”, “TLS”, “identity”…',
      'docs.filter.empty': 'No component matches that filter.',
      'comp.tls': 'TLS & hostnames',
      'brand.name': 'Kevin Uy Pilla',
      'footer.name': 'Kevin Uy Pilla'
    },
    zh: {
      'nav.home': '首页',
      'nav.demo': '演示视频',
      'nav.projects': '项目',
      'nav.docs': '文档',
      'site.title': 'Kevin Uy Pilla（杨松林）— AI 与云咨询顾问',
      'hero.kicker': 'Kevin Uy Pilla（杨松林）',
      'hero.title': 'AI 与云咨询顾问',
      'hero.sub': '我构建 AI 语音代理、检索系统，以及支撑它们的云基础设施。',
      'hero.projects': '查看项目',
      'projects.kicker': '所有项目',
      'projects.title': '项目列表',
      'projects.desc': '已部署项目的实时演示、录屏和文档。',
      'projects.soon.title': '即将上线',
      'projects.soon.badge': '计划中',
      'projects.soon.desc': '更多项目将在部署后陆续加入。',
      'rag.title': 'RAG 智能前台',
      'rag.desc': '一套部署在 Azure 上的多语言 AI 语音前台 — 自托管 LiveKit、Postgres RAG，通话永久归档存于 Azure Blob。',
      'rag.status': '演示中',
      'rag.link.app': '打开在线应用 →',
      'rag.link.demo': '查看视频 →',
      'rag.link.docs': '阅读文档 →',
      'demo-videos.title': '演示视频 — RAG 智能前台',
      'demo-videos.desc': '部署在 <code>https://4-198-105-128.sslip.io</code> 的实机录屏。内容展示检索代理带引用作答，随后是一通真实的三语通话，含转写、分享页与连接器清单。',
      'tour-videos.title': '完整导览 — RAG 智能前台',
      'tour-videos.desc': '4 分 20 秒的全流程旁白导览，配中英字幕。涵盖通话、聊天、连接器、邮件、日历、指标、表格、MCP、升级与知识库。',
      'rag.demo.en.title': '英文演示',
      'rag.demo.en.desc': '全英文界面。用英文提出 RAG 问题并显示引用芯片，三语通话转写（英 → 普通话 → 菲律宾语），随后发布分享页、查看连接器，并演示 <code>EN</code> 语言开关。',
      'rag.demo.zh.title': '中文演示',
      'rag.demo.zh.desc': '全中文界面，字幕与片头均为普通话。用中文提出 RAG 问题（<q>订单可以分批发货吗？仓库分别在哪里？</q>），答案基于英文源记录用中文返回。',
      'booking.kicker': '预约与日历',
      'booking.title': '一次真实的预约流程',
      'booking.desc': '通话时代理先查询日历，再通过 MCP 的 <code>book_appointment</code> 工具写入预约；刷新页面即可在日历中看到。',
      'booking.en.title': '预约演示 — 英文',
      'booking.en.desc': '空白日历 → 真实调用 MCP <code>book_appointment</code> → 刷新后显示 Ana Reyes，周五 10:00，已确认。',
      'booking.zh.title': '预约演示 — 中文',
      'booking.zh.desc': '空白日历 → 真实调用 MCP <code>book_appointment</code> → 刷新后显示 Ana Reyes，周五上午 10:00，已确认。',
      'notice.booking': '<strong>不是模拟：</strong>预约是 Postgres 中的真实记录，由页面打开期间调用的 MCP <code>book_appointment</code> 工具写入；刷新的是线上应用本身，只有旁白是合成的。',
      'tour.en.title': 'Extended Tour — English',
      'tour.en.desc': '4:21 narrated walkthrough with English captions and TTS narration.',
      'tour.zh.title': 'Extended Tour — 中文',
      'tour.zh.desc': '4:20 中文旁白漫游。通话 → 问答 → 连接器 → 邮件 → 日历 → 指标 → 表格 → MCP → 升级 → 知识库。',
      'beats.title': '每段视频内容',
      'tour.beats.title': '导览节拍',
      'rag.beat0': '标题卡 — Pacific Bridge Trading, RAG Receptionist',
      'rag.beat1': '主控制面板 — 通话、升级、预约、语料库',
      'rag.beat2': '聊天智能体输入问题；在回答前先检索',
      'rag.beat3': '有引用芯片的基础答案（拆货政策、仓库信息）',
      'rag.beat4': '三语通话 — 英语 → 普通话 → 菲律宾语',
      'rag.beat5': '发布非过期分享归档',
      'rag.beat6': '连接器：17 个 ERP + 5 个文档来源',
      'rag.beat7': 'UI 语言切换；转写保持原样',
      'rag.beat8': '结束卡 — 每个答案都来自已存储记录',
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
      'cost.title': '成本快照',
      'cost.item': '项目',
      'cost.figure': '金额',
      'cost.note': '设计刻意保留 L4 负载均衡器 + Caddy：WAF 级应用网关或 Front Door 会在不改变演示能力的前提下成倍增加月度账单。',
      'deploy.title': '部署与运维',
      'deploy.deploy': '部署 (无 CI)：',
      'deploy.verify': '验证：',
      'deploy.lifecycle': '启动 / 停止：',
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
      'badge.live': '在线',
      'badge.blob': 'Blob SAS',
      'badge.external': '外部',
      'footer': 'Kevin Uy Pilla (杨松林) · 部署于 Azure · 链接有效期至 2036 年',
      'footer.source': '仅演示数据 —— 不含生产凭据',
      'lang.en': 'EN',
      'lang.zh': '中文',
      'lang.switch': '切换语言',
      '404.kicker': '页面未找到',
      '404.title': '页面未找到',
      '404.desc': '您查找的页面不存在。正在重定向到主页&hellip;',
      '404.gohome': '返回主页',
      '404.gohomedesc': '点击下方按钮返回 tngdev9 作品集主页。',
      '404.btn.home': '主页',
      'docs.hero.title': '架构与运维',
      'docs.hero.sub': 'RAG 智能前台的实测参考：边缘层、单虚拟机运行时、Postgres 检索层、基于 Blob 的通话分享、身份、安全态势与运维。',
      'docs.chip.asbuilt': '实测 · 在线验证',
      'docs.chip.updated': '更新于 2026 年 11 月 19 日',
      'docs.action.pdf': '下载 PDF（英文）',
      'docs.action.print': '打印本页',
      'docs.action.live': '打开在线应用',
      'docs.toc': '本页目录',
      'docs.s1.nav': '系统概述',
      'docs.s2.nav': '架构总览',
      'docs.s3.nav': '组件清单',
      'docs.s4.nav': '数据流',
      'docs.s5.nav': '安全态势',
      'docs.s6.nav': '成本快照',
      'docs.s7.nav': '部署与运维',
      'docs.apa.nav': '附录 A — 资源命名',
      'docs.apb.nav': '附录 B — 服务映射',
      'docs.s1.title': '系统概述',
      'docs.s1.lead': '一套 AI 语音前台：接听来电，用英语、普通话和菲律宾语与来电者交谈，从企业知识库中检索答案（RAG），预约会面，转接人工，并为每通电话发布可分享、可播放的转写记录。',
      'docs.s1.p2': '部署刻意采用单主机：一台 Azure 虚拟机运行 API、语音 worker、自托管 LiveKit、Postgres 和 Caddy；需要比虚拟机更长寿的内容一律放进 Azure Blob。',
      'docs.s1.note.t': '本文档不含任何密钥。',
      'docs.s1.note.b': 'SSH 密钥、AUTH_SECRET、OAuth 客户端密钥、LiveKit API 密钥和存储密钥保存在虚拟机的 apps/api/.env、apps/voice/.env 和 ~/livekit/creds.env 中。',
      'docs.s2.title': '架构总览',
      'docs.s2.lead': '拖动平移，滚轮或双指缩放，点击任意组件查看它的作用与配置。查看某个节点时，与之相连的连线会高亮。',
      'docs.s2.note.t': '为什么只用一台主机？',
      'docs.s2.note.b': '本演示优先考虑可复现的构建和低廉的账单，而不是冗余。由此产生的每一项取舍——没有高可用、没有 CI/CD、源站暴露公网 IP——都直接来自这个选择。',
      'docs.s3.title': '组件清单',
      'docs.s3.lead': '部署中每一个可动部件，以及实际使用的配置值。按名称筛选即可缩小范围。',
      'docs.s4.title': '数据流',
      'docs.s4.lead': '三条关键路径：来电时发生什么、分享页如何发布、实例本身如何运行。',
      'docs.filter': '筛选组件 — 试试 “postgres”、“TLS”、“身份”…',
      'docs.filter.empty': '没有匹配该筛选条件的组件。',
      'comp.tls': 'TLS 与主机名',
      'brand.name': 'Kevin Uy Pilla (杨松林)',
      'footer.name': 'Kevin Uy Pilla (杨松林)'
    }
  };

  const themeToggle = document.getElementById('themeToggle');
  const langToggle = document.getElementById('langToggle');
  const langDropdown = document.getElementById('langDropdown');
  const htmlEl = document.documentElement;

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
  }
  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  const savedTheme = read('theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = savedTheme ? savedTheme === 'dark' : systemDark;
  htmlEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
  store('theme', isDark ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const dark = htmlEl.getAttribute('data-theme') === 'dark';
      htmlEl.setAttribute('data-theme', dark ? 'light' : 'dark');
      store('theme', dark ? 'light' : 'dark');
    });
  }

  const savedLang = read('lang');
  const navLang = navigator.language || navigator.userLanguage || 'en';
  const initialLang = savedLang || (navLang.startsWith('zh') ? 'zh' : 'en');
  let currentLang = initialLang;
  htmlEl.setAttribute('lang', currentLang);
  langToggle.textContent = currentLang === 'en' ? 'EN' : '中文';

  const langMenu = langDropdown ? langDropdown.querySelector('.dropdown-menu') : null;

  function closeLangMenu() {
    if (langMenu) langMenu.classList.remove('open');
    if (langDropdown) langDropdown.classList.remove('open');
    if (langToggle) langToggle.setAttribute('aria-expanded', 'false');
  }

  function applyLang(lang) {
    currentLang = lang;
    htmlEl.setAttribute('lang', lang);
    if (langToggle) langToggle.textContent = lang === 'en' ? 'EN' : '中文';
    try { localStorage.setItem('lang', lang); } catch (e) { /* storage blocked */ }

    const dict = I18N[lang] || I18N.en;

    closeLangMenu();

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (!dict[key]) return;
      if (el.hasAttribute('data-i18n-html')) {
        el.innerHTML = dict[key];
      } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.placeholder = dict[key];
    });

    document.querySelectorAll('.video-card').forEach(card => {
      card.style.display = card.getAttribute('data-lang') === lang ? '' : 'none';
    });

    if (langToggle) {
      langToggle.setAttribute('aria-label', lang === 'en' ? '切换到中文' : 'Switch to English');
    }
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang, dict: dict } }));
  }

  applyLang(currentLang);

  if (langToggle && langMenu) {
    langToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !langMenu.classList.contains('open');
      langMenu.classList.toggle('open', open);
      langDropdown.classList.toggle('open', open);
      langToggle.setAttribute('aria-expanded', String(open));
    });

    langMenu.querySelectorAll('[data-lang]').forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        applyLang(e.currentTarget.getAttribute('data-lang'));
      });
    });
  }

  document.addEventListener('click', closeLangMenu);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLangMenu();
  });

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

  updateCopyButtons();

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