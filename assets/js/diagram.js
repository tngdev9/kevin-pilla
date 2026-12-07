/* Interactive architecture diagram — pan, zoom, clickable components.
   No dependencies. Renders one SVG from a declarative spec. */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';

  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
      }
    }
    return n;
  }

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  /* ---------------------------------------------------------------- spec */

  var SPEC = {
    width: 1180,
    height: 690,
    groups: [
      { id: 'g-internet', x: 20, y: 10, w: 1140, h: 76, label: 'Public internet', kind: 'g-ext' },
      { id: 'g-edge', x: 20, y: 94, w: 1140, h: 84, label: 'Azure edge', kind: 'g-azure' },
      { id: 'g-vm', x: 20, y: 186, w: 1140, h: 300, label: 'VM · LIVEKIT-RECEPTIONALIST · 172.16.0.4 · Standard_D4als_v7 · Debian 12', kind: 'g-vm' },
      { id: 'g-blob', x: 20, y: 504, w: 1140, h: 84, label: 'Azure Blob Storage', kind: 'g-azure' },
      { id: 'g-providers', x: 20, y: 596, w: 1140, h: 84, label: 'External providers', kind: 'g-ext' }
    ],
    nodes: [
      {
        id: 'users', group: 'g-internet', kind: 'external',
        x: 430, y: 26, w: 320, h: 44,
        title: 'Callers & browsers',
        sub: ['Inbound calls · web app'],
        details: [
          'Every request enters here — a phone call, or a browser opening the SPA.',
          'There is no public marketing site on this host; both surfaces are authenticated demo traffic.',
          'Calls terminate in a LiveKit room. Until a SIP trunk exists, calls are joined from the browser.'
        ]
      },
      {
        id: 'lb', group: 'g-edge', kind: 'azure',
        x: 420, y: 110, w: 340, h: 52,
        title: 'Load Balancer Standard',
        sub: ['deskroute-lb · 4.198.105.128', 'TCP 80 → 80 · TCP 443 → 443'],
        details: [
          'Public frontend deskroute-agw-ip = 4.198.105.128, backend pool lbBackend → 172.16.0.4.',
          'Health probes tcp80 and tcp443 run on a 15 s interval.',
          'Layer 4 only: it preserves the client source IP, so the origin cannot be locked to the LB address.',
          'NSG LIVEKIT-RECEPTIONALIST-nsg allows 80/443 (priority 200), 7881 + UDP 50000-50100 (210), SSH 22 from three /32 addresses (300), deny everything else.'
        ]
      },
      {
        id: 'caddy', group: 'g-vm', kind: 'proxy',
        x: 450, y: 204, w: 280, h: 46,
        title: 'Caddy 2.6.2',
        sub: ['TLS · Let’s Encrypt HTTP-01'],
        details: [
          'Terminates TLS and reverse-proxies /api to 127.0.0.1:8080.',
          'Runs with admin off, so systemctl reload is unavailable — restart the unit instead.',
          'Certificates are issued through the load balancer via HTTP-01 for the sslip.io hostnames.',
          'sslip.io is used because no custom domain is owned, and Google OAuth rejects http://<ip> redirect URIs.'
        ]
      },
      {
        id: 'api', group: 'g-vm', kind: 'app',
        x: 40, y: 268, w: 300, h: 58,
        title: 'deskroute-api',
        sub: ['systemd · :8080 · Node + pnpm'],
        details: [
          'HTTP API for calls, chat, bookings, connectors, metrics and knowledge.',
          'Loads secrets from apps/api/.env via EnvironmentFile.',
          'Publishes share artifacts to Blob and returns a SAS URL.',
          'Data mutations are queued in pending_changes for in-app human confirmation.'
        ]
      },
      {
        id: 'voice', group: 'g-vm', kind: 'app',
        x: 440, y: 268, w: 300, h: 58,
        title: 'deskroute-voice',
        sub: ['systemd · :8081 worker', 'agentName: receptionist'],
        details: [
          'LiveKit Agents worker that joins the room, speaks the trilingual disclosure and handles turns.',
          'Pipeline: speech → text (AssemblyAI) → LLM turn (OpenRouter) → speech (Cartesia).',
          'Exposes searchCompanyData as a tool so answers are grounded in stored records.',
          'Must re-register with LiveKit after every configuration change.'
        ]
      },
      {
        id: 'spa', group: 'g-vm', kind: 'app',
        x: 840, y: 268, w: 300, h: 58,
        title: 'SPA (static build)',
        sub: ['Vite build · VITE_API_URL=/api', 'Served by Caddy file_server'],
        details: [
          'Single-page app built from apps/web and served as flat files by Caddy.',
          'Talks to the API on the same origin, so there is no CORS surface.',
          'UI language toggle is chrome-level: call transcripts always keep the language that was spoken.'
        ]
      },
      {
        id: 'pg', group: 'g-vm', kind: 'data',
        x: 40, y: 344, w: 300, h: 58,
        title: 'PostgreSQL 16',
        sub: ['Docker · 127.0.0.1:5432', 'volume deskroute-pgdata'],
        details: [
          'Single instance, local volume, migrations 0000–0006 via Drizzle.',
          'Identity: users, user_connections, agents, phone_numbers.',
          'Calls: callers, calls, escalations. Scheduling: appointments, appointment_events.',
          'Knowledge: knowledge_items, knowledge_documents, services with a tsvector + GIN index.',
          'ERP replicas: erp_orders, erp_shipments, erp_inventory, erp_vendors, erp_quotations.'
        ]
      },
      {
        id: 'livekit', group: 'g-vm', kind: 'media',
        x: 440, y: 344, w: 300, h: 58,
        title: 'LiveKit Server',
        sub: ['v1.13.11 · :7880 / :7881', 'UDP 50000-50100'],
        details: [
          'Self-hosted SFU, no SIP block installed — therefore no trunk and no routable number.',
          'rtc.tcp_port 7881, rtc.port_range 50000-50100, use_external_ip true.',
          'Rooms are where the voice worker and the caller actually meet.',
          'API keys live in creds.env, never in this document.'
        ]
      },
      {
        id: 'egress', group: 'g-vm', kind: 'media',
        x: 840, y: 344, w: 300, h: 58,
        title: 'LiveKit Egress',
        sub: ['--network host · SYS_ADMIN', 'audio-only recorder'],
        details: [
          'Joins the room as an audio-only participant before the agent speaks, so nothing is clipped.',
          'Writes recordings/{callId}.mp3 straight to Azure Blob.',
          'On hang-up the recording key is stored on the calls row.',
          'Configured in ~/livekit/egress.yaml.'
        ]
      },
      {
        id: 'redis', group: 'g-vm', kind: 'data',
        x: 440, y: 418, w: 300, h: 46,
        title: 'Redis 7',
        sub: ['Docker · :6379 · job coordination'],
        details: [
          'Backs LiveKit worker registration and job dispatch.',
          'Reached at 172.17.0.1:6379 from the LiveKit container.',
          'Losing it stops new room jobs but preserves recordings already written to Blob.'
        ]
      },
      {
        id: 'blob', group: 'g-blob', kind: 'azure',
        x: 390, y: 520, w: 400, h: 52,
        title: 'Azure Blob · ragrecepshare7054',
        sub: ['Standard_LRS · StorageV2 · anonymous access off'],
        details: [
          'Container calls holds both the media and the share pages.',
          'Self-contained HTML per call at calls/{callId}.html, recording at recordings/{callId}.mp3.',
          'Access is SAS-only. SHARE_LINK_DAYS=0 sets expiry about 100 years out.',
          'Revocation is only possible by deleting the blob or rotating the storage key.'
        ]
      },
      {
        id: 'llm', group: 'g-providers', kind: 'external',
        x: 40, y: 628, w: 270, h: 58,
        title: 'OpenRouter',
        sub: ['LLM_MODEL=deepseek-v4.1-flash'],
        details: [
          'Serves the voice agent’s reasoning turn and the summary model.',
          'Called at publish time for chapters and per-line translation.',
          'Open risk: third-party data processing. Mitigation path is Azure OpenAI / Foundry once quota allows.'
        ]
      },
      {
        id: 'stt', group: 'g-providers', kind: 'external',
        x: 320, y: 628, w: 270, h: 58,
        title: 'AssemblyAI',
        sub: ['universal-3-5-pro'],
        details: [
          'Streaming speech-to-text for the live call.',
          'Emits partial and final transcripts; finals are what get stored and later translated.'
        ]
      },
      {
        id: 'tts', group: 'g-providers', kind: 'external',
        x: 600, y: 628, w: 270, h: 58,
        title: 'Cartesia',
        sub: ['sonic-3.5'],
        details: [
          'Text-to-speech for the agent’s replies.',
          'Voice choice is what makes the receptionist sound consistent across English, Mandarin and Tagalog.'
        ]
      },
      {
        id: 'idp', group: 'g-providers', kind: 'external',
        x: 880, y: 628, w: 280, h: 58,
        title: 'Entra ID + Google',
        sub: ['OAuth · one account ↔ many providers'],
        details: [
          'Microsoft app “RAG Receptionist”, audience AzureADandPersonalMicrosoftAccount, delegated User.Read, Calendars.ReadWrite, OnlineMeetings.ReadWrite, ChannelMessage.Send, offline_access.',
          'Google OAuth client 359283971936-…, consent screen “Kevin_Reception”, app still in Testing.',
          'Account model is one account to many providers via user_connections; an identity already owned elsewhere is refused with identity_linked_elsewhere.',
          'Provider tokens are encrypted at rest with AES-256-GCM, key derived from AUTH_SECRET.'
        ]
      }
    ],
    edges: [
      { from: 'users', to: 'lb', label: 'HTTPS / calls' },
      { from: 'lb', to: 'caddy', label: 'TCP 80 / 443' },
      { from: 'caddy', to: 'spa' },
      { from: 'caddy', to: 'api', label: '/api' },
      { from: 'api', to: 'pg', label: 'SQL' },
      { from: 'voice', to: 'pg', label: 'SQL' },
      { from: 'voice', to: 'livekit', label: 'joins room' },
      { from: 'livekit', to: 'redis', label: 'jobs' },
      { from: 'livekit', to: 'egress', label: 'audio' },
      { from: 'egress', to: 'blob', label: 'recordings' },
      { from: 'api', to: 'blob', label: 'share pages' },
      { from: 'voice', to: 'llm', label: 'turn' },
      { from: 'voice', to: 'stt', label: 'speech' },
      { from: 'voice', to: 'tts', label: 'reply' },
      { from: 'api', to: 'idp', label: 'OAuth' }
    ]
  };

  var KIND_LABEL = {
    external: 'External',
    azure: 'Azure managed',
    proxy: 'TLS / proxy',
    app: 'Application',
    data: 'Data store',
    media: 'Media plane'
  };

  var KIND_LABEL_ZH = {
    external: '外部',
    azure: 'Azure 托管',
    proxy: 'TLS / 代理',
    app: '应用',
    data: '数据存储',
    media: '媒体平面'
  };

  var UI = {
    en: {
      diagram: 'Interactive architecture diagram',
      hint: 'Drag to pan · scroll to zoom · click a component',
      empty: 'Select a component in the diagram to see what it does.',
      close: 'Close details',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      fit: 'Fit',
      fitTitle: 'Fit to view',
      fullscreen: 'Toggle fullscreen',
      fullscreenTitle: 'Fullscreen'
    },
    zh: {
      diagram: '交互式架构图',
      hint: '拖动平移 · 滚轮缩放 · 点击组件',
      empty: '在图中选择一个组件，查看它的作用。',
      close: '关闭详情',
      zoomIn: '放大',
      zoomOut: '缩小',
      fit: '适应',
      fitTitle: '适应视图',
      fullscreen: '切换全屏',
      fullscreenTitle: '全屏'
    }
  };

  function isZh() {
    return document.documentElement.lang === 'zh';
  }

  function ui() { return UI[isZh() ? 'zh' : 'en']; }

  function kindLabel(kind) {
    return (isZh() ? KIND_LABEL_ZH[kind] : KIND_LABEL[kind]) || kind;
  }

  /* --------------------------------------------------- Mandarin overlay */

  var ZH = {
    groups: {
      'g-internet': '公网',
      'g-edge': 'Azure 边缘',
      'g-vm': '虚拟机 · LIVEKIT-RECEPTIONALIST · 172.16.0.4 · Standard_D4als_v7 · Debian 12',
      'g-blob': 'Azure Blob 存储',
      'g-providers': '外部服务商'
    },
    nodes: {
      users: {
        title: '来电者与浏览器',
        sub: ['来电 · Web 应用'],
        details: [
          '所有请求都从这里进入——一通电话，或浏览器打开单页应用。',
          '该主机上没有公开的宣传站点；两种入口都是需要认证的演示流量。',
          '通话在 LiveKit 房间中落地。在接入 SIP 中继之前，通话由浏览器加入。'
        ]
      },
      lb: {
        title: '负载均衡 Standard',
        sub: ['deskroute-lb · 4.198.105.128', 'TCP 80 → 80 · TCP 443 → 443'],
        details: [
          '公网前端 deskroute-agw-ip = 4.198.105.128，后端池 lbBackend → 172.16.0.4。',
          '健康探测 tcp80 与 tcp443 每 15 秒执行一次。',
          '仅四层：它保留客户端源 IP，因此无法把源站锁定为负载均衡地址。',
          '网络安全组 LIVEKIT-RECEPTIONALIST-nsg 允许 80/443（优先级 200）、7881 与 UDP 50000-50100（210）、来自三个 /32 地址的 SSH 22（300），其余一律拒绝。'
        ]
      },
      caddy: {
        title: 'Caddy 2.6.2',
        sub: ['TLS · Let’s Encrypt HTTP-01'],
        details: [
          '终止 TLS，并把 /api 反向代理到 127.0.0.1:8080。',
          '以 admin off 运行，因此无法使用 systemctl reload——改为重启服务单元。',
          '证书通过负载均衡走 HTTP-01，为 sslip.io 主机名签发。',
          '使用 sslip.io 是因为没有自有域名，而 Google OAuth 不接受 http://<ip> 形式的重定向 URI。'
        ]
      },
      api: {
        title: 'deskroute-api',
        sub: ['systemd · :8080 · Node + pnpm'],
        details: [
          '面向通话、聊天、预约、连接器、指标与知识的 HTTP API。',
          '通过 EnvironmentFile 从 apps/api/.env 加载密钥。',
          '把分享产物发布到 Blob 并返回 SAS URL。',
          '数据变更进入 pending_changes 队列，等待应用内人工确认。'
        ]
      },
      voice: {
        title: 'deskroute-voice',
        sub: ['systemd · :8081 worker', 'agentName: receptionist'],
        details: [
          'LiveKit Agents worker：加入房间、播放三语告知语并处理对话回合。',
          '链路：语音 → 文本（AssemblyAI）→ LLM 回合（OpenRouter）→ 语音（Cartesia）。',
          '把 searchCompanyData 暴露为工具，使回答基于已存记录。',
          '每次配置变更后都必须向 LiveKit 重新注册。'
        ]
      },
      spa: {
        title: '单页应用（静态构建）',
        sub: ['Vite 构建 · VITE_API_URL=/api', '由 Caddy file_server 提供'],
        details: [
          '由 apps/web 构建的单页应用，以静态文件形式由 Caddy 提供。',
          '与 API 同源通信，因此没有 CORS 暴露面。',
          '界面语言开关只影响界面文案：通话记录始终保留实际所说的语言。'
        ]
      },
      pg: {
        title: 'PostgreSQL 16',
        sub: ['Docker · 127.0.0.1:5432', '数据卷 deskroute-pgdata'],
        details: [
          '单实例，本地数据卷，通过 Drizzle 执行迁移 0000–0006。',
          '身份：users、user_connections、agents、phone_numbers。',
          '通话：callers、calls、escalations。排程：appointments、appointment_events。',
          '知识：knowledge_items、knowledge_documents、services，带 tsvector + GIN 索引。',
          'ERP 副本：erp_orders、erp_shipments、erp_inventory、erp_vendors、erp_quotations。'
        ]
      },
      livekit: {
        title: 'LiveKit Server',
        sub: ['v1.13.11 · :7880 / :7881', 'UDP 50000-50100'],
        details: [
          '自托管 SFU，未安装 SIP 模块——因此没有中继，也没有可拨打的号码。',
          'rtc.tcp_port 7881，rtc.port_range 50000-50100，use_external_ip true。',
          '房间是语音 worker 与主叫真正相遇的地方。',
          'API 密钥保存在 creds.env，绝不写入本文档。'
        ]
      },
      egress: {
        title: 'LiveKit Egress',
        sub: ['--network host · SYS_ADMIN', '纯音频录制器'],
        details: [
          '在代理开口前以纯音频参与者身份加入房间，避免录音被截断。',
          '把 recordings/{callId}.mp3 直接写入 Azure Blob。',
          '挂断后，录音键写入 calls 行。',
          '配置位于 ~/livekit/egress.yaml。'
        ]
      },
      redis: {
        title: 'Redis 7',
        sub: ['Docker · :6379 · 任务调度'],
        details: [
          '支撑 LiveKit worker 注册与任务分发。',
          'LiveKit 容器通过 172.17.0.1:6379 访问。',
          '丢失它只会停止新的房间任务，已写入 Blob 的录音不受影响。'
        ]
      },
      blob: {
        title: 'Azure Blob · ragrecepshare7054',
        sub: ['Standard_LRS · StorageV2 · 已关闭匿名访问'],
        details: [
          '容器 calls 同时存放媒体与分享页面。',
          '每次通话一个自包含 HTML：calls/{callId}.html；录音：recordings/{callId}.mp3。',
          '仅通过 SAS 访问。SHARE_LINK_DAYS=0 将到期时间设为约 100 年后。',
          '只能通过删除 blob 或轮换存储密钥来撤销。'
        ]
      },
      llm: {
        title: 'OpenRouter',
        sub: ['LLM_MODEL=deepseek-v4.1-flash'],
        details: [
          '提供语音代理的推理回合与摘要模型。',
          '发布时用于生成章节与逐句翻译。',
          '未解风险：第三方数据处理。缓解路径是配额允许后迁移到 Azure OpenAI / Foundry。'
        ]
      },
      stt: {
        title: 'AssemblyAI',
        sub: ['universal-3-5-pro'],
        details: [
          '实时通话的流式语音识别。',
          '输出中间与最终转写；只有最终结果会被保存并在之后翻译。'
        ]
      },
      tts: {
        title: 'Cartesia',
        sub: ['sonic-3.5'],
        details: [
          '为代理回复提供语音合成。',
          '音色选择让前台在英语、普通话和他加禄语之间保持一致。'
        ]
      },
      idp: {
        title: 'Entra ID + Google',
        sub: ['OAuth · 一个账户 ↔ 多个服务商'],
        details: [
          'Microsoft 应用「RAG Receptionist」，受众 AzureADandPersonalMicrosoftAccount，委托权限 User.Read、Calendars.ReadWrite、OnlineMeetings.ReadWrite、ChannelMessage.Send、offline_access。',
          'Google OAuth 客户端 359283971936-…，同意屏幕「Kevin_Reception」，应用仍处于 Testing。',
          '账户模型通过 user_connections 实现一个账户对应多个服务商；已归属他处的身份会以 identity_linked_elsewhere 拒绝。',
          '服务商令牌使用 AES-256-GCM 静态加密，密钥由 AUTH_SECRET 派生。'
        ]
      }
    },
    edges: {
      'users->lb': 'HTTPS / 通话',
      'lb->caddy': 'TCP 80 / 443',
      'caddy->spa': '',
      'caddy->api': '/api',
      'api->pg': 'SQL',
      'voice->pg': 'SQL',
      'voice->livekit': '加入房间',
      'livekit->redis': '任务',
      'livekit->egress': '音频',
      'egress->blob': '录音',
      'api->blob': '分享页',
      'voice->llm': '回合',
      'voice->stt': '语音',
      'voice->tts': '回复',
      'api->idp': 'OAuth'
    }
  };

  function copy(obj) {
    var out = {};
    for (var k in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, k)) out[k] = obj[k];
    }
    return out;
  }

  /* Returns a shallow copy of the spec with Mandarin strings where known. */
  function localized(spec) {
    if (!isZh()) return spec;
    return {
      width: spec.width,
      height: spec.height,
      groups: spec.groups.map(function (g) {
        var c = copy(g);
        if (ZH.groups[g.id]) c.label = ZH.groups[g.id];
        return c;
      }),
      nodes: spec.nodes.map(function (n) {
        var c = copy(n);
        var z = ZH.nodes[n.id];
        if (z) {
          if (z.title) c.title = z.title;
          if (z.sub) c.sub = z.sub;
          if (z.details) c.details = z.details;
        }
        return c;
      }),
      edges: spec.edges.map(function (e) {
        var c = copy(e);
        var z = ZH.edges[e.from + '->' + e.to];
        if (e.label && z) c.label = z;
        return c;
      })
    };
  }

  /* ------------------------------------------------------------- geometry */

  function center(n) { return { x: n.x + n.w / 2, y: n.y + n.h / 2 }; }

  function link(a, b) {
    var ac = center(a), bc = center(b);
    var dx = bc.x - ac.x, dy = bc.y - ac.y;
    var x1, y1, x2, y2, cx1, cy1, cx2, cy2;

    if (Math.abs(dy) > Math.abs(dx) * 0.9) {
      x1 = ac.x; x2 = bc.x;
      if (dy > 0) { y1 = a.y + a.h; y2 = b.y; } else { y1 = a.y; y2 = b.y + b.h; }
      var k = clamp(Math.abs(y2 - y1) * 0.45, 20, 80);
      cy1 = y1 + (dy > 0 ? k : -k);
      cy2 = y2 + (dy > 0 ? -k : k);
      cx1 = x1; cx2 = x2;
    } else {
      y1 = ac.y; y2 = bc.y;
      if (dx > 0) { x1 = a.x + a.w; x2 = b.x; } else { x1 = a.x; x2 = b.x + b.w; }
      var kk = clamp(Math.abs(x2 - x1) * 0.45, 20, 90);
      cx1 = x1 + (dx > 0 ? kk : -kk);
      cx2 = x2 + (dx > 0 ? -kk : kk);
      cy1 = y1; cy2 = y2;
    }
    return {
      d: 'M' + x1 + ' ' + y1 + ' C' + cx1 + ' ' + cy1 + ' ' + cx2 + ' ' + cy2 + ' ' + x2 + ' ' + y2
    };
  }

  /* ---------------------------------------------------------------- build */

  function build(root, spec) {
    var state = { scale: 1, tx: 0, ty: 0, selected: null, nodes: {} };
    var t = ui();

    root.classList.add('diagram');
    root.innerHTML = '';

    var toolbar = document.createElement('div');
    toolbar.className = 'diagram-toolbar';

    var hint = document.createElement('span');
    hint.className = 'diagram-hint';
    hint.textContent = t.hint;

    var tools = document.createElement('div');
    tools.className = 'diagram-tools';

    function tool(label, aria, title, fn) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'diagram-btn';
      b.setAttribute('aria-label', aria);
      b.title = title || aria;
      b.innerHTML = label;
      b.addEventListener('click', fn);
      tools.appendChild(b);
      return b;
    }

    var stage = document.createElement('div');
    stage.className = 'diagram-stage';

    var svg = el('svg', {
      width: '100%',
      height: '100%',
      role: 'group',
      'aria-label': t.diagram
    });

    var defs = el('defs');
    var marker = el('marker', {
      id: 'arrow', viewBox: '0 0 10 10', refX: '9', refY: '5',
      markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse'
    });
    marker.appendChild(el('path', { d: 'M0 0 L10 5 L0 10 z', class: 'diagram-arrowhead' }));
    defs.appendChild(marker);
    svg.appendChild(defs);

    var viewport = el('g', { class: 'diagram-viewport' });
    svg.appendChild(viewport);

    /* zones */
    spec.groups.forEach(function (g) {
      viewport.appendChild(el('rect', {
        x: g.x, y: g.y, width: g.w, height: g.h, rx: 14,
        class: 'diagram-zone ' + g.kind
      }));
      var t = el('text', { x: g.x + 16, y: g.y + 20, class: 'diagram-zone-label' });
      t.textContent = g.label;
      viewport.appendChild(t);
    });

    /* edges */
    var edgeLayer = el('g', { class: 'diagram-edges' });
    viewport.appendChild(edgeLayer);
    var edgeEls = {};

    spec.edges.forEach(function (e) {
      var a = spec.nodes.find(function (n) { return n.id === e.from; });
      var b = spec.nodes.find(function (n) { return n.id === e.to; });
      if (!a || !b) return;
      var geo = link(a, b);

      var path = el('path', {
        d: geo.d, class: 'diagram-edge', 'marker-end': 'url(#arrow)',
        'data-from': e.from, 'data-to': e.to
      });
      edgeLayer.appendChild(path);

      var entry = { path: path, label: null };

      if (e.label) {
        var mid = path.getPointAtLength(path.getTotalLength() * 0.5);
        var lg = el('g', { class: 'diagram-edge-label' });
        var bg = el('rect', { rx: 4, ry: 4, class: 'diagram-edge-label-bg' });
        var txt = el('text', { 'text-anchor': 'middle', y: 4 });
        txt.textContent = e.label;
        lg.appendChild(bg); lg.appendChild(txt);
        var box = txt.getBBox();
        bg.setAttribute('x', box.x - 6);
        bg.setAttribute('y', box.y - 3);
        bg.setAttribute('width', box.width + 12);
        bg.setAttribute('height', box.height + 6);
        lg.setAttribute('transform', 'translate(' + mid.x + ',' + mid.y + ')');
        edgeLayer.appendChild(lg);
        entry.label = lg;
      }
      edgeEls[e.from + '->' + e.to] = entry;
    });

    /* nodes */
    var nodeLayer = el('g', { class: 'diagram-nodes' });
    viewport.appendChild(nodeLayer);

    spec.nodes.forEach(function (n) {
      var g = el('g', {
        class: 'diagram-node kind-' + n.kind,
        'data-id': n.id,
        tabindex: '0',
        role: 'button',
        'aria-label': n.title + '. ' + (n.sub ? n.sub.join('. ') : '')
      });

      g.appendChild(el('rect', {
        x: n.x, y: n.y, width: n.w, height: n.h, rx: 9, class: 'diagram-node-box'
      }));
      g.appendChild(el('rect', {
        x: n.x, y: n.y, width: 4, height: n.h, rx: 2, class: 'diagram-node-accent'
      }));

      var subs = n.sub || [];
      var total = 18 + subs.length * 14;
      var startY = n.y + n.h / 2 - total / 2 + 13;

      var title = el('text', {
        x: n.x + n.w / 2, y: startY, 'text-anchor': 'middle', class: 'diagram-node-title'
      });
      title.textContent = n.title;
      g.appendChild(title);

      subs.forEach(function (s, i) {
        var st = el('text', {
          x: n.x + n.w / 2, y: startY + 15 + i * 14,
          'text-anchor': 'middle', class: 'diagram-node-sub'
        });
        st.textContent = s;
        g.appendChild(st);
      });

      function select() { selectNode(n.id); }
      g.addEventListener('click', function (ev) { ev.stopPropagation(); select(); });
      g.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); select(); }
      });
      g.addEventListener('mouseenter', function () { highlight(n.id); });
      g.addEventListener('focus', function () { highlight(n.id); });
      g.addEventListener('mouseleave', function () { highlight(state.selected); });
      g.addEventListener('blur', function () { highlight(state.selected); });

      nodeLayer.appendChild(g);
      state.nodes[n.id] = g;
    });

    /* detail panel */
    var panel = document.createElement('aside');
    panel.className = 'diagram-panel';
    panel.setAttribute('aria-live', 'polite');
    panel.innerHTML = '<p class="diagram-panel-empty">' + t.empty + '</p>';

    function selectNode(id) {
      state.selected = id;
      var n = spec.nodes.find(function (x) { return x.id === id; });
      Object.keys(state.nodes).forEach(function (k) {
        state.nodes[k].classList.toggle('is-selected', k === id);
      });
      highlight(id);

      panel.innerHTML = '';
      var badge = document.createElement('span');
      badge.className = 'diagram-panel-badge kind-' + n.kind;
      badge.textContent = kindLabel(n.kind);
      var h = document.createElement('h3');
      h.textContent = n.title;
      var sub = document.createElement('p');
      sub.className = 'diagram-panel-sub';
      sub.textContent = (n.sub || []).join(' · ');
      var ul = document.createElement('ul');
      (n.details || []).forEach(function (d) {
        var li = document.createElement('li');
        li.textContent = d;
        ul.appendChild(li);
      });
      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'diagram-panel-close';
      close.setAttribute('aria-label', t.close);
      close.textContent = '×';
      close.addEventListener('click', function () { clearSelection(); });

      panel.appendChild(close);
      panel.appendChild(badge);
      panel.appendChild(h);
      panel.appendChild(sub);
      panel.appendChild(ul);
      panel.classList.add('has-content');
    }

    function clearSelection() {
      state.selected = null;
      Object.keys(state.nodes).forEach(function (k) { state.nodes[k].classList.remove('is-selected'); });
      highlight(null);
      panel.classList.remove('has-content');
      panel.innerHTML = '<p class="diagram-panel-empty">' + t.empty + '</p>';
    }

    function neighbours(id) {
      var set = {};
      if (!id) return set;
      spec.edges.forEach(function (e) {
        if (e.from === id) set[e.to] = true;
        if (e.to === id) set[e.from] = true;
      });
      return set;
    }

    function highlight(id) {
      var near = neighbours(id);
      Object.keys(edgeEls).forEach(function (key) {
        var entry = edgeEls[key];
        var parts = key.split('->');
        var on = !!id && (parts[0] === id || parts[1] === id);
        entry.path.classList.toggle('is-hot', on);
        entry.path.classList.toggle('is-dim', !!id && !on);
        if (entry.label) {
          entry.label.classList.toggle('is-hot', on);
          entry.label.classList.toggle('is-dim', !!id && !on);
        }
      });
      Object.keys(state.nodes).forEach(function (k) {
        var g = state.nodes[k];
        var on = !id || k === id || near[k];
        g.classList.toggle('is-dim', !on);
        g.classList.toggle('is-near', !!id && near[k]);
      });
    }

    /* ------------------------------------------------------ pan and zoom */

    function apply() {
      viewport.setAttribute(
        'transform',
        'translate(' + state.tx + ',' + state.ty + ') scale(' + state.scale + ')'
      );
    }

    function fit() {
      var r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var pad = 10;
      var s = Math.min((r.width - pad * 2) / spec.width, (r.height - pad * 2) / spec.height);
      /* Never shrink below a legible size: allow panning instead of unreadable text. */
      s = Math.max(s, 0.5);
      state.scale = clamp(s, 0.2, 1.4);
      state.tx = (r.width - spec.width * state.scale) / 2;
      state.ty = (r.height - spec.height * state.scale) / 2;
      apply();
    }

    function zoomAt(factor, px, py) {
      var next = clamp(state.scale * factor, 0.2, 4);
      var ratio = next / state.scale;
      state.tx = px - (px - state.tx) * ratio;
      state.ty = py - (py - state.ty) * ratio;
      state.scale = next;
      apply();
    }

    var dragging = false, moved = false, lastX = 0, lastY = 0, pointerId = null;

    stage.addEventListener('pointerdown', function (ev) {
      if (ev.target.closest('.diagram-node') || ev.target.closest('.diagram-panel')) return;
      dragging = true; moved = false;
      pointerId = ev.pointerId;
      lastX = ev.clientX; lastY = ev.clientY;
      try { stage.setPointerCapture(pointerId); } catch (e) { /* ignore */ }
      stage.classList.add('is-grabbing');
    });

    stage.addEventListener('pointermove', function (ev) {
      if (!dragging) return;
      var dx = ev.clientX - lastX, dy = ev.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
      lastX = ev.clientX; lastY = ev.clientY;
      state.tx += dx; state.ty += dy;
      apply();
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-grabbing');
      if (pointerId !== null) {
        try { if (stage.hasPointerCapture(pointerId)) stage.releasePointerCapture(pointerId); } catch (e) { /* ignore */ }
      }
      pointerId = null;
      if (!moved) clearSelection();
    }
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    stage.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      var r = stage.getBoundingClientRect();
      zoomAt(Math.exp(-ev.deltaY * 0.0016), ev.clientX - r.left, ev.clientY - r.top);
    }, { passive: false });

    tool('+', t.zoomIn, t.zoomIn, function () {
      var r = stage.getBoundingClientRect();
      zoomAt(1.25, r.width / 2, r.height / 2);
    });
    tool('−', t.zoomOut, t.zoomOut, function () {
      var r = stage.getBoundingClientRect();
      zoomAt(1 / 1.25, r.width / 2, r.height / 2);
    });
    tool(t.fit, t.fitTitle, t.fitTitle, fit);
    tool('⛶', t.fullscreen, t.fullscreenTitle, function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (root.requestFullscreen) root.requestFullscreen();
    });

    toolbar.appendChild(hint);
    toolbar.appendChild(tools);

    stage.appendChild(svg);
    stage.appendChild(panel);

    var legend = document.createElement('div');
    legend.className = 'diagram-legend';
    Object.keys(KIND_LABEL).forEach(function (k) {
      var item = document.createElement('span');
      item.className = 'diagram-legend-item';
      var sw = document.createElement('i');
      sw.className = 'swatch kind-' + k;
      item.appendChild(sw);
      item.appendChild(document.createTextNode(kindLabel(k)));
      legend.appendChild(item);
    });

    root.appendChild(toolbar);
    root.appendChild(stage);
    root.appendChild(legend);

    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { fit(); });
      ro.observe(stage);
    }

    /* Fit immediately, then again once layout and visibility settle. A page
       loaded in a background tab can defer requestAnimationFrame, so react to
       resize and visibility changes too. */
    fit();
    requestAnimationFrame(fit);
    window.addEventListener('resize', fit);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) fit();
    });

    return { fit: fit, select: selectNode };
  }

  var instances = [];

  function initAll() {
    document.querySelectorAll('[data-arch-diagram]').forEach(function (mount) {
      if (mount.dataset.ready) return;
      mount.dataset.ready = '1';
      instances.push(build(mount, localized(SPEC)));
    });
  }

  /* Rebuild with the other language when the site language changes. */
  document.addEventListener('langchange', function () {
    instances.length = 0;
    document.querySelectorAll('[data-arch-diagram]').forEach(function (mount) {
      delete mount.dataset.ready;
    });
    initAll();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  window.ArchDiagram = {
    init: initAll,
    spec: SPEC,
    localize: localized,
    fitAll: function () { instances.forEach(function (i) { i.fit(); }); }
  };
})();
