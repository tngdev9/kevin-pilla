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
      'demo-videos.desc': 'One narrated walkthrough of the live deployment at <code>https://4-198-105-128.sslip.io</code>, in English and Mandarin, starting on the dashboard: dashboard, a grounded chat answer, the ERP numbers behind it, a trilingual call whose own recording plays in full, the knowledge map, then a real booking written through MCP.',
      'tour-videos.title': 'Extended Tour — RAG Receptionist',
      'tour-videos.desc': 'A 4:20 narrated walkthrough of the entire app with captions in English and Mandarin. Covers calls, chat, connectors, email, calendar, metrics, sheet, MCP, escalations, and knowledge.',
      'full.en.title': 'Full Demo — English',
      'full.en.desc': 'The current deployment in one take: dashboard → a grounded chat answer → the ERP table the answer came from → a trilingual call transcript → that call\'s own recording, played from start to end → the knowledge map → a real MCP booking written while the page sat open. Captions and narration throughout.',
      'full.zh.title': '完整演示 — 中文',
      'full.zh.desc': '中文旁白与中文字幕，界面是应用现在的样子（界面文字仍为英文）。同样的顺序：仪表盘 → 带来源的问答 → 答案背后的 ERP 表 → 三语通话 → 通话本身的录音完整播放 → 知识地图 → 真实写入的 MCP 预约。',
      'tour.en.title': 'Extended Tour — English',
      'tour.en.desc': '4:21 narrated walkthrough with English captions and TTS narration.',
      'tour.zh.title': 'Extended Tour — 中文',
      'tour.zh.desc': '4:20 中文旁白漫游。通话 → 问答 → 连接器 → 邮件 → 日历 → 指标 → 表格 → MCP → 升级 → 知识库。',
      'beats.title': 'What each video shows',
      'tour.beats.title': 'Tour beats',
      'tour.kicker': 'Extended Tour',
      'more.kicker': 'More Projects',
      'more.title': 'Coming Soon',
      'more.desc': 'Additional projects will be added here as they are deployed.',
      'full.beat0': 'Dashboard — calls, escalations, bookings, corpus',
      'full.beat1': 'Question typed; retrieval before the answer',
      'full.beat2': 'The ERP table behind the answer — Cebu, October',
      'full.beat3': 'Trilingual call — English → Mandarin → Filipino',
      'full.beat4': 'That call\'s own recording, played to the end',
      'full.beat5': 'Knowledge map, grouped by the source it came from',
      'full.beat6': 'Empty week, real MCP booking, reload shows it',
      'notice.demo': '<strong>Honest notes:</strong> no live phone call — SIP is disabled and the VM has no audio device, so the call screen plays that call\'s own 61 s recording, start to end, next to its transcript. The booking at the end is a real row in Postgres written by the MCP <code>book_appointment</code> tool while the page sat open; only the narration is synthetic. Both files are H.264 + AAC, playing in every browser including Safari/iPhone.',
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
      'demo-videos.desc': '部署在 <code>https://4-198-105-128.sslip.io</code> 的一次完整旁白演示，分英文与中文两版，从仪表盘开始：仪表盘、带来源的问答、答案背后的 ERP 数据、三语通话（通话本身的录音完整播放）、知识地图，最后由 MCP 真实写入一条预约。',
      'tour-videos.title': '完整导览 — RAG 智能前台',
      'tour-videos.desc': '4 分 20 秒的全流程旁白导览，配中英字幕。涵盖通话、聊天、连接器、邮件、日历、指标、表格、MCP、升级与知识库。',
      'full.en.title': '完整演示 — 英文',
      'full.en.desc': '英文旁白与英文字幕：仪表盘 → 带来源的问答 → 答案背后的 ERP 表 → 三语通话转写 → 通话本身的录音完整播放 → 知识地图 → 页面打开时写入的真实 MCP 预约。',
      'full.zh.title': '完整演示 — 中文',
      'full.zh.desc': '中文旁白与中文字幕，界面是应用现在的样子（界面文字仍为英文）。同样的顺序：仪表盘 → 带来源的问答 → 答案背后的 ERP 表 → 三语通话 → 通话本身的录音完整播放 → 知识地图 → 真实写入的 MCP 预约。',
      'tour.en.title': 'Extended Tour — English',
      'tour.en.desc': '4:21 narrated walkthrough with English captions and TTS narration.',
      'tour.zh.title': 'Extended Tour — 中文',
      'tour.zh.desc': '4:20 中文旁白漫游。通话 → 问答 → 连接器 → 邮件 → 日历 → 指标 → 表格 → MCP → 升级 → 知识库。',
      'beats.title': '每段视频内容',
      'tour.beats.title': '导览节拍',
      'tour.kicker': '完整导览',
      'more.kicker': '更多项目',
      'more.title': '即将上线',
      'more.desc': '更多项目将在部署后陆续加入。',
      'full.beat0': '仪表盘 — 通话、升级、预约、语料库',
      'full.beat1': '输入问题；先检索再回答',
      'full.beat2': '答案背后的 ERP 表 — 宿务，十月',
      'full.beat3': '三语通话 — 英语 → 普通话 → 菲律宾语',
      'full.beat4': '通话本身的录音，完整播放',
      'full.beat5': '知识地图，按来源分组',
      'full.beat6': '日历空白 → MCP 写入预约 → 刷新可见',
      'notice.demo': '<strong>说明：</strong> 没有真实电话拨入 — SIP 未接通，虚拟机也没有音频设备，因此通话页面播放的是该通话自身的 61 秒录音（从头到尾）与转写。结尾的预约是 Postgres 中的真实记录，由页面打开期间调用的 MCP <code>book_appointment</code> 工具写入；只有旁白是合成的。两个文件均为 H.264 + AAC，可在包括 Safari/iPhone 在内的所有浏览器播放。',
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