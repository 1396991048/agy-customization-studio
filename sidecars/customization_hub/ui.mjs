export function createHtml() {
  return `<!doctype html>
<html lang="zh-CN" data-cs-theme="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>AGY 技能与插件管家</title>
  <script src="/preload.js"></script>
  <style>
    :root, html[data-cs-theme="dark"] {
      --cs-bg: #0b0f1c;
      --cs-bg-grad: radial-gradient(circle at 15% 0%, rgba(99, 102, 241, 0.16), transparent 55%), radial-gradient(circle at 90% 100%, rgba(16, 185, 129, 0.10), transparent 50%);
      --cs-card: rgba(20, 27, 45, 0.86);
      --cs-card-hover: rgba(28, 37, 61, 0.94);
      --cs-surface: rgba(255, 255, 255, 0.05);
      --cs-border: rgba(148, 163, 184, 0.18);
      --cs-text: #f1f5f9;
      --cs-text-sub: #cbd5e1;
      --cs-text-muted: #94a3b8;
      --cs-accent: #6366f1;
      --cs-accent-soft: rgba(99, 102, 241, 0.18);
      --cs-ok: #34d399;
      --cs-ok-soft: rgba(16, 185, 129, 0.16);
      --cs-warn: #fbbf24;
      --cs-warn-soft: rgba(245, 158, 11, 0.16);
      --cs-err: #f87171;
      --cs-err-soft: rgba(239, 68, 68, 0.16);
      --cs-input: rgba(15, 23, 42, 0.78);
      --cs-modal: #111829;
    }

    html[data-cs-theme="light"] {
      --cs-bg: #f4f6fb;
      --cs-bg-grad: radial-gradient(circle at 15% 0%, rgba(99, 102, 241, 0.08), transparent 55%);
      --cs-card: rgba(255, 255, 255, 0.95);
      --cs-card-hover: #ffffff;
      --cs-surface: #eef2f8;
      --cs-border: rgba(15, 23, 42, 0.11);
      --cs-text: #0f172a;
      --cs-text-sub: #334155;
      --cs-text-muted: #64748b;
      --cs-accent: #4f46e5;
      --cs-accent-soft: rgba(79, 70, 229, 0.11);
      --cs-ok: #059669;
      --cs-ok-soft: rgba(5, 150, 105, 0.12);
      --cs-warn: #d97706;
      --cs-warn-soft: rgba(217, 119, 6, 0.12);
      --cs-err: #dc2626;
      --cs-err-soft: rgba(220, 38, 38, 0.11);
      --cs-input: #ffffff;
      --cs-modal: #ffffff;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background: var(--cs-bg);
      background-image: var(--cs-bg-grad);
      color: var(--cs-text);
      font-family: "PingFang SC", "Microsoft YaHei UI", "Segoe UI", -apple-system, sans-serif;
      font-size: 13px;
      line-height: 1.45;
      min-height: 100vh;
      overflow-x: hidden;
    }

    .app {
      max-width: 900px;
      margin: 0 auto;
      padding: 14px 14px 40px;
    }

    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 12px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 9px;
      min-width: 0;
    }

    .brand-icon {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: linear-gradient(135deg, #6366f1, #10b981);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-weight: 800;
      font-size: 13px;
      flex-shrink: 0;
    }

    .brand-title {
      font-size: 15px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .brand-sub {
      font-size: 11px;
      color: var(--cs-text-muted);
    }

    .top-actions {
      display: flex;
      gap: 6px;
      flex-shrink: 0;
    }

    .btn {
      border: 1px solid var(--cs-border);
      background: var(--cs-surface);
      color: var(--cs-text);
      border-radius: 8px;
      padding: 6px 10px;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      white-space: nowrap;
      flex-shrink: 0;
      transition: all 0.14s ease;
    }

    .btn:hover { background: var(--cs-card-hover); border-color: var(--cs-accent); }
    .btn.primary { background: var(--cs-accent); border-color: var(--cs-accent); color: #fff; }
    .btn.primary:hover { filter: brightness(1.08); }
    .btn.danger { color: var(--cs-err); border-color: rgba(248, 113, 113, 0.3); }
    .btn.danger:hover { background: var(--cs-err-soft); }
    .btn.sm { padding: 4px 8px; font-size: 11px; border-radius: 6px; }

    .tabs {
      display: flex;
      gap: 5px;
      padding: 4px;
      background: var(--cs-surface);
      border: 1px solid var(--cs-border);
      border-radius: 10px;
      margin-bottom: 12px;
      overflow-x: auto;
    }

    .tab {
      flex: 1;
      min-width: 58px;
      text-align: center;
      padding: 6px 8px;
      border-radius: 7px;
      border: none;
      background: transparent;
      color: var(--cs-text-muted);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.14s ease;
    }

    .tab.active {
      background: var(--cs-accent);
      color: #fff;
      box-shadow: 0 2px 8px rgba(99, 102, 241, 0.28);
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 10px;
      align-items: center;
    }

    .search-input, .input, .textarea, .select {
      width: 100%;
      background: var(--cs-input);
      border: 1px solid var(--cs-border);
      color: var(--cs-text);
      border-radius: 8px;
      padding: 7px 10px;
      font-size: 12px;
      outline: none;
      font-family: inherit;
    }

    .search-input:focus, .input:focus, .textarea:focus, .select:focus {
      border-color: var(--cs-accent);
    }

    .toolbar .search-input { flex: 1; min-width: 150px; }

    .filter-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin-bottom: 10px;
    }

    .pill {
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 11px;
      border: 1px solid var(--cs-border);
      background: var(--cs-surface);
      color: var(--cs-text-muted);
      cursor: pointer;
    }

    .pill.active {
      background: var(--cs-accent-soft);
      border-color: var(--cs-accent);
      color: var(--cs-text);
      font-weight: 600;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      margin-bottom: 12px;
    }

    .stat-card {
      background: var(--cs-card);
      border: 1px solid var(--cs-border);
      border-radius: 12px;
      padding: 12px;
      cursor: pointer;
      transition: transform 0.12s ease, border-color 0.12s ease;
    }

    .stat-card:hover { transform: translateY(-1px); border-color: var(--cs-accent); }
    .stat-num { font-size: 22px; font-weight: 800; margin-top: 2px; }
    .stat-label { font-size: 11px; color: var(--cs-text-muted); }

    .card {
      background: var(--cs-card);
      border: 1px solid var(--cs-border);
      border-radius: 12px;
      padding: 12px;
      margin-bottom: 9px;
    }

    .card-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
      margin-bottom: 6px;
    }

    .card-title {
      font-size: 13.5px;
      font-weight: 700;
      word-break: break-word;
    }

    .badges {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      flex-shrink: 0;
    }

    .badge {
      font-size: 10px;
      padding: 2px 7px;
      border-radius: 999px;
      font-weight: 600;
      background: var(--cs-surface);
      color: var(--cs-text-sub);
      border: 1px solid var(--cs-border);
    }

    .badge.ok { background: var(--cs-ok-soft); color: var(--cs-ok); border-color: transparent; }
    .badge.warn { background: var(--cs-warn-soft); color: var(--cs-warn); border-color: transparent; }
    .badge.err { background: var(--cs-err-soft); color: var(--cs-err); border-color: transparent; }
    .badge.accent { background: var(--cs-accent-soft); color: #a5b4fc; border-color: transparent; }
    html[data-cs-theme="light"] .badge.accent { color: var(--cs-accent); }

    .card-desc {
      font-size: 12px;
      color: var(--cs-text-sub);
      margin-bottom: 8px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .card-meta {
      font-size: 11px;
      color: var(--cs-text-muted);
      font-family: "Cascadia Code", "Consolas", monospace;
      word-break: break-all;
      margin-bottom: 8px;
    }

    .card-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-bottom: 8px;
    }

    .chip {
      font-size: 10.5px;
      padding: 2px 6px;
      border-radius: 5px;
      background: var(--cs-surface);
      color: var(--cs-text-sub);
      font-family: "Cascadia Code", "Consolas", monospace;
    }

    .ws-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 8px;
      border-radius: 8px;
      background: var(--cs-surface);
      margin-top: 6px;
    }

    .empty {
      text-align: center;
      padding: 28px 14px;
      color: var(--cs-text-muted);
      border: 1px dashed var(--cs-border);
      border-radius: 12px;
      font-size: 12px;
    }

    /* Modal */
    .modal-mask {
      position: fixed;
      inset: 0;
      background: rgba(2, 6, 23, 0.72);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 12px;
      z-index: 100;
    }

    .modal-mask.open { display: flex; }

    .modal {
      width: 100%;
      max-width: 640px;
      max-height: 90vh;
      overflow-y: auto;
      background: var(--cs-modal);
      border: 1px solid var(--cs-border);
      border-radius: 14px;
      padding: 14px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
    }

    .modal-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }

    .modal-title { font-size: 14px; font-weight: 700; }

    .field { margin-bottom: 10px; }
    .field label {
      display: block;
      font-size: 11px;
      font-weight: 600;
      color: var(--cs-text-muted);
      margin-bottom: 4px;
    }

    .textarea {
      min-height: 180px;
      resize: vertical;
      font-family: "Cascadia Code", "Consolas", monospace;
      line-height: 1.5;
    }

    .modal-foot {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 12px;
    }

    .toast {
      position: fixed;
      bottom: 16px;
      left: 50%;
      transform: translateX(-50%) translateY(18px);
      background: #0f172a;
      color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.15);
      padding: 8px 14px;
      border-radius: 999px;
      font-size: 12px;
      opacity: 0;
      pointer-events: none;
      transition: all 0.2s ease;
      z-index: 200;
    }

    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
    .note-box {
      font-size: 11.5px;
      color: var(--cs-text-muted);
      background: var(--cs-surface);
      border: 1px solid var(--cs-border);
      border-radius: 8px;
      padding: 8px 10px;
      margin-bottom: 10px;
    }
  </style>
</head>
<body>
  <div class="app">
    <div class="topbar">
      <div class="brand">
        <div class="brand-icon">CS</div>
        <div>
          <div class="brand-title">AGY 技能与插件管家</div>
          <div class="brand-sub" id="statusSub">正在加载配置...</div>
        </div>
      </div>
      <div class="top-actions">
        <button class="btn sm" id="btnTheme" title="切换深浅色">🌓 主题</button>
        <button class="btn sm" id="btnRefresh">🔄 刷新</button>
      </div>
    </div>

    <div class="tabs" id="tabs">
      <button class="tab active" data-tab="overview">总览</button>
      <button class="tab" data-tab="discover">GitHub 市场</button>
      <button class="tab" data-tab="skills">Skills</button>
      <button class="tab" data-tab="plugins">插件</button>
      <button class="tab" data-tab="rules">规则</button>
      <button class="tab" data-tab="mcp">MCP</button>
    </div>

    <div id="viewContainer"></div>
  </div>

  <div class="modal-mask" id="modalMask">
    <div class="modal" id="modalBox"></div>
  </div>
  <div class="toast" id="toast"></div>
  <script src="/app.js"></script>
</body>
</html>`;
}

export function createScript() {
  return `const apiCall = async (url, body = {}) => {
  if (window.sidecar && typeof window.sidecar.fetch === 'function') {
    const res = await window.sidecar.fetch(url, { method: 'POST', body: JSON.stringify(body) });
    return res.json();
  }
  const token = new URLSearchParams(location.search).get('token') || '';
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { 'x-sidecar-token': token } : {}) },
    body: JSON.stringify(body),
  });
  return res.json();
};

let state = null;
let activeTab = 'overview';
let searchQuery = '';
let scopeFilter = 'all';
let ghMode = 'curated';
let ghQuery = '';
let ghItems = [];
let ghLoading = false;
let ghError = '';
let ghCuratedCache = null;
let ghCategories = [
  { id: 'curated', label: '🔥 全部精选' },
  { id: 'hot-skills', label: '⭐ GitHub 实时热榜' },
  { id: 'agy-plugins', label: '🔌 AGY / MCP 插件' },
  { id: 'engineering', label: '⚙️ 工程与 TDD' },
  { id: 'frontend-ui', label: '🎨 UI / 前端设计' },
  { id: 'architecture', label: '🗺️ 架构与文档' },
  { id: 'testing-qa', label: '🧪 测试与审查' },
  { id: 'research-data', label: '🔍 调研与科研' },
  { id: 'backend-devops', label: '🚀 后端与运维' },
  { id: 'rules-prompts', label: '📜 规范与提示词' },
];
let ghInspected = null;
let ghReqSeq = 0;

function detectHostIsDark() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  const hex = /^#([0-9a-f]{6})$/i.exec(bg);
  if (hex) {
    const n = parseInt(hex[1], 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) < 130;
  }
  return !(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches);
}

function applyTheme(mode) {
  document.documentElement.setAttribute('data-cs-theme', mode);
  localStorage.setItem('cs_theme', mode);
}

applyTheme(localStorage.getItem('cs_theme') || (detectHostIsDark() ? 'dark' : 'light'));

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__csToastTimer);
  window.__csToastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function scopeBadge(scope) {
  const map = {
    global: ['全局', 'accent'],
    workspace: ['工作区', 'ok'],
    plugin: ['插件', 'accent'],
    'builtin-plugin': ['内置插件', ''],
    builtin: ['内置', ''],
  };
  const [label, cls] = map[scope] || [scope, ''];
  return '<span class="badge ' + cls + '">' + esc(label) + '</span>';
}

function filterByScopeAndQuery(items, fields) {
  const q = searchQuery.trim().toLowerCase();
  return items.filter(it => {
    if (scopeFilter !== 'all') {
      if (scopeFilter === 'plugin' && !['plugin', 'builtin-plugin'].includes(it.scope)) return false;
      if (scopeFilter === 'builtin' && !['builtin', 'builtin-plugin'].includes(it.scope)) return false;
      if (['global', 'workspace'].includes(scopeFilter) && it.scope !== scopeFilter) return false;
    }
    if (!q) return true;
    return fields.some(f => String(it[f] || '').toLowerCase().includes(q));
  });
}

async function refresh() {
  try {
    let hostWorkspaceUris = [];
    if (window.sidecar && typeof window.sidecar.getWorkspaceUris === 'function') {
      try {
        hostWorkspaceUris = await Promise.race([
          window.sidecar.getWorkspaceUris(),
          new Promise(r => setTimeout(() => r([]), 500)),
        ]);
      } catch {}
    }
    const res = await apiCall('/api/state', { hostWorkspaceUris });
    if (!res.ok) {
      document.getElementById('statusSub').textContent = '加载失败：' + (res.error || '未知错误');
      toast(res.error || '加载失败');
      return;
    }
    state = res.data;
    document.getElementById('statusSub').textContent =
      state.skills.length + ' Skills · ' + state.plugins.length + ' 插件 · ' +
      state.rules.length + ' 规则 · ' + state.mcpServers.length + ' MCP';
    render();
  } catch (err) {
    document.getElementById('statusSub').textContent = '请求异常：' + (err?.message || err);
  }
}

function openModal(html) {
  const mask = document.getElementById('modalMask');
  document.getElementById('modalBox').innerHTML = html;
  mask.classList.add('open');
}

function closeModal() {
  document.getElementById('modalMask').classList.remove('open');
}

document.getElementById('modalMask').addEventListener('click', e => {
  if (e.target.id === 'modalMask') closeModal();
});

async function reveal(path) {
  const res = await apiCall('/api/reveal', { path });
  if (!res.ok) toast(res.error || '打开失败');
  else toast('已在文件管理器中打开');
}

function copyText(text, msg = '已复制到剪贴板') {
  navigator.clipboard?.writeText(text).then(() => toast(msg)).catch(() => toast(text));
}

function renderOverview() {
  const wsHtml = state.workspaces.length
    ? state.workspaces.map(ws =>
        '<div class="ws-row">' +
          '<span style="font-family:monospace;font-size:11.5px;word-break:break-all">' + esc(ws) + '</span>' +
          '<div style="display:flex;gap:4px;flex-shrink:0">' +
            '<button class="btn sm" onclick="window.__cs.reveal(' + JSON.stringify(ws).replace(/"/g, '&quot;') + ')">打开</button>' +
            '<button class="btn sm danger" onclick="window.__cs.removeWs(' + JSON.stringify(ws).replace(/"/g, '&quot;') + ')">移除</button>' +
          '</div>' +
        '</div>'
      ).join('')
    : '<div style="font-size:11.5px;color:var(--cs-text-muted);margin-top:6px">暂未挂载项目目录，添加后可一并管理项目内 <code>.agents/</code> 定制配置。</div>';

  return '' +
    '<div class="stats-grid">' +
      '<div class="stat-card" onclick="window.__cs.goTab(\\'skills\\')"><div class="stat-label">Skills 技能</div><div class="stat-num">' + state.skills.length + '</div></div>' +
      '<div class="stat-card" onclick="window.__cs.goTab(\\'plugins\\')"><div class="stat-label">Plugins 插件</div><div class="stat-num">' + state.plugins.length + '</div></div>' +
      '<div class="stat-card" onclick="window.__cs.goTab(\\'rules\\')"><div class="stat-label">Rules 规则</div><div class="stat-num">' + state.rules.length + '</div></div>' +
      '<div class="stat-card" onclick="window.__cs.goTab(\\'mcp\\')"><div class="stat-label">MCP Servers</div><div class="stat-num">' + state.mcpServers.length + '</div></div>' +
    '</div>' +
    '<div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:10px">' +
      '<div><div class="card-title">🌐 从 GitHub 发现并安装热门 Skills / 插件</div><div style="font-size:11.5px;color:var(--cs-text-muted)">内置高赞精选库 + GitHub 实时搜索，支持预览 SKILL.md 并一键安装</div></div>' +
      '<button class="btn primary sm" onclick="window.__cs.goTab(\\'discover\\')">进入市场 →</button>' +
    '</div>' +
    '<div class="card">' +
      '<div class="card-head"><div class="card-title">项目工作区（扫描 .agents/ 定制）</div></div>' +
      '<div style="display:flex;gap:6px;margin-top:6px;align-items:center">' +
        '<input class="input" id="wsInput" style="flex:1;min-width:0;width:auto" placeholder="输入项目目录路径，例如 E:\\\\douying\\\\github-weekly-video" />' +
        '<button class="btn primary sm" onclick="window.__cs.addWs()">添加</button>' +
      '</div>' +
      wsHtml +
    '</div>' +
    '<div class="card">' +
      '<div class="card-head"><div class="card-title">全局配置目录</div></div>' +
      '<div class="card-meta">' + esc(state.paths.configDir) + '</div>' +
      '<div class="card-actions">' +
        '<button class="btn sm" onclick="window.__cs.reveal(' + JSON.stringify(state.paths.skillsDir).replace(/"/g, '&quot;') + ')">📂 Skills 目录</button>' +
        '<button class="btn sm" onclick="window.__cs.reveal(' + JSON.stringify(state.paths.pluginsDir).replace(/"/g, '&quot;') + ')">📂 Plugins 目录</button>' +
        '<button class="btn sm" onclick="window.__cs.reveal(' + JSON.stringify(state.paths.rulesDir).replace(/"/g, '&quot;') + ')">📂 Rules 目录</button>' +
        '<button class="btn sm" onclick="window.__cs.reveal(' + JSON.stringify(state.paths.mcpConfigPath).replace(/"/g, '&quot;') + ')">📄 mcp_config.json</button>' +
      '</div>' +
    '</div>';
}

function renderScopeFilters() {
  const pills = [
    ['all', '全部'],
    ['global', '全局'],
    ['workspace', '工作区'],
    ['plugin', '插件'],
    ['builtin', '内置'],
  ];
  return '<div class="filter-pills">' + pills.map(([k, label]) =>
    '<button class="pill ' + (scopeFilter === k ? 'active' : '') + '" onclick="window.__cs.setScope(\\'' + k + '\\')">' + label + '</button>'
  ).join('') + '</div>';
}

function renderSkills() {
  const list = filterByScopeAndQuery(state.skills, ['name', 'dirName', 'description', 'owner']);
  const toolbar = '' +
    '<div class="toolbar">' +
      '<input class="search-input" id="searchInput" value="' + esc(searchQuery) + '" placeholder="搜索 Skill 名称、描述或来源..." />' +
      '<button class="btn primary" onclick="window.__cs.openSkillModal()">+ 新建 Skill</button>' +
    '</div>' + renderScopeFilters();

  if (!list.length) return toolbar + '<div class="empty">没有匹配的 Skill</div>';

  return toolbar + list.map((s, idx) => {
    const safeId = encodeURIComponent(s.id);
    return '<div class="card">' +
      '<div class="card-head">' +
        '<div>' +
          '<div class="card-title">' + esc(s.name) + '</div>' +
          (s.owner ? '<div style="font-size:11px;color:var(--cs-text-muted)">来源：' + esc(s.owner) + '</div>' : '') +
        '</div>' +
        '<div class="badges">' +
          scopeBadge(s.scope) +
          (s.disableSlashCommand ? '<span class="badge">隐藏斜杠</span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="card-desc">' + esc(s.description || '无描述') + '</div>' +
      '<div class="card-meta">' + esc(s.path) + '</div>' +
      '<div class="card-actions">' +
        '<button class="btn sm" onclick="window.__cs.openSkillById(\\'' + safeId + '\\')">' + (s.editable ? '✏️ 编辑' : '👁️ 查看') + '</button>' +
        '<button class="btn sm" onclick="window.__cs.reveal(' + JSON.stringify(s.dirPath).replace(/"/g, '&quot;') + ')">📂 目录</button>' +
        (s.editable ? '<button class="btn sm danger" onclick="window.__cs.deleteSkillById(\\'' + safeId + '\\')">🗑 删除</button>' : '') +
      '</div>' +
    '</div>';
  }).join('');
}

function renderPlugins() {
  const list = filterByScopeAndQuery(state.plugins, ['name', 'displayName', 'description', 'dir']);
  const toolbar = '' +
    '<div class="toolbar">' +
      '<input class="search-input" id="searchInput" value="' + esc(searchQuery) + '" placeholder="搜索插件名称、描述或目录..." />' +
      '<button class="btn primary" onclick="window.__cs.openNewPluginModal()">+ 新建插件</button>' +
    '</div>' +
    '<div class="note-box">提示：为避免破坏系统权限与热加载状态，插件的<b>启用 / 禁用 / 卸载</b>请通过官方 Customizations 页面或在对话中发送 <code>/plugin</code> 完成。</div>';

  if (!list.length) return toolbar + '<div class="empty">没有匹配的插件</div>';

  return toolbar + list.map(p => {
    const chips = [
      ...p.skillNames.map(x => 'skill:' + x),
      ...p.ruleNames.map(x => 'rule:' + x),
      ...p.mcpNames.map(x => 'mcp:' + x),
      ...p.agentNames.map(x => 'agent:' + x),
      ...(p.hasHooks ? ['hooks.json'] : []),
      ...p.sidecars.map(s => 'UI:' + s.displayName),
    ];
    const cmdText = p.disabled ? ('/plugin 启用 ' + p.name) : ('/plugin 禁用 ' + p.name);
    return '<div class="card">' +
      '<div class="card-head">' +
        '<div>' +
          '<div class="card-title">' + esc(p.displayName) + (p.version ? ' <span style="font-size:11px;color:var(--cs-text-muted)">v' + esc(p.version) + '</span>' : '') + '</div>' +
          '<div style="font-size:11px;color:var(--cs-text-muted)">dir: ' + esc(p.dir) + '</div>' +
        '</div>' +
        '<div class="badges">' +
          scopeBadge(p.scope) +
          (p.disabled ? '<span class="badge warn">已禁用</span>' : '<span class="badge ok">已启用</span>') +
        '</div>' +
      '</div>' +
      '<div class="card-desc">' + esc(p.description || '无描述') + '</div>' +
      (chips.length ? '<div class="chips">' + chips.map(c => '<span class="chip">' + esc(c) + '</span>').join('') + '</div>' : '') +
      '<div class="card-meta">' + esc(p.path) + '</div>' +
      '<div class="card-actions">' +
        '<button class="btn sm" onclick="window.__cs.copy(' + JSON.stringify(cmdText).replace(/"/g, '&quot;') + ', \\'已复制命令：' + esc(cmdText) + '\\')">' + (p.disabled ? '▶ 复制启用指令' : '⏸ 复制禁用指令') + '</button>' +
        '<button class="btn sm" onclick="window.__cs.reveal(' + JSON.stringify(p.path).replace(/"/g, '&quot;') + ')">📂 目录</button>' +
        ((p.editable && !p.isSelf) ? '<button class="btn sm danger" onclick="window.__cs.deletePlugin(' + JSON.stringify(p.path).replace(/"/g, '&quot;') + ', ' + JSON.stringify(p.displayName).replace(/"/g, '&quot;') + ')">🗑 删除</button>' : '') +
      '</div>' +
    '</div>';
  }).join('');
}

function renderRules() {
  const list = filterByScopeAndQuery(state.rules, ['name', 'owner', 'content', 'path']);
  const toolbar = '' +
    '<div class="toolbar">' +
      '<input class="search-input" id="searchInput" value="' + esc(searchQuery) + '" placeholder="搜索规则文件名或内容..." />' +
      '<button class="btn primary" onclick="window.__cs.openRuleModal()">+ 新建规则</button>' +
    '</div>' + renderScopeFilters();

  if (!list.length) return toolbar + '<div class="empty">暂无规则文件，可点击右上角「+ 新建规则」创建</div>';

  return toolbar + list.map(r => {
    const safeId = encodeURIComponent(r.id);
    const snippet = String(r.content || '').replace(/\\s+/g, ' ').trim();
    return '<div class="card">' +
      '<div class="card-head">' +
        '<div><div class="card-title">' + esc(r.name) + '</div><div style="font-size:11px;color:var(--cs-text-muted)">来源：' + esc(r.owner) + '</div></div>' +
        '<div class="badges">' + scopeBadge(r.scope) + '</div>' +
      '</div>' +
      '<div class="card-desc">' + esc(snippet || '（空文件）') + '</div>' +
      '<div class="card-meta">' + esc(r.path) + '</div>' +
      '<div class="card-actions">' +
        '<button class="btn sm" onclick="window.__cs.openRuleById(\\'' + safeId + '\\')">' + (r.editable ? '✏️ 编辑' : '👁️ 查看') + '</button>' +
        '<button class="btn sm" onclick="window.__cs.reveal(' + JSON.stringify(r.path).replace(/"/g, '&quot;') + ')">📂 定位</button>' +
        (r.editable ? '<button class="btn sm danger" onclick="window.__cs.deleteRuleById(\\'' + safeId + '\\')">🗑 删除</button>' : '') +
      '</div>' +
    '</div>';
  }).join('');
}

function renderMcp() {
  const q = searchQuery.trim().toLowerCase();
  const list = state.mcpServers.filter(m => !q || m.name.toLowerCase().includes(q) || JSON.stringify(m.config).toLowerCase().includes(q));
  const toolbar = '' +
    '<div class="toolbar">' +
      '<input class="search-input" id="searchInput" value="' + esc(searchQuery) + '" placeholder="搜索 MCP Server 名称或命令..." />' +
      '<button class="btn" onclick="window.__cs.openRawMcpModal()">{} 原始 JSON</button>' +
      '<button class="btn primary" onclick="window.__cs.openMcpModal()">+ 添加 MCP</button>' +
    '</div>';

  if (!list.length) return toolbar + '<div class="empty">暂未配置 MCP Server，点击「+ 添加 MCP」即可配置</div>';

  return toolbar + list.map(m => {
    const cmdLine = m.config?.url ? m.config.url : [m.config?.command || '', ...(m.config?.args || [])].join(' ');
    return '<div class="card">' +
      '<div class="card-head">' +
        '<div><div class="card-title">' + esc(m.name) + '</div><div style="font-size:11px;color:var(--cs-text-muted)">来源：' + esc(m.owner) + '</div></div>' +
        '<div class="badges">' +
          scopeBadge(m.scope) +
          (m.disabled ? '<span class="badge warn">已停用</span>' : '<span class="badge ok">已启用</span>') +
        '</div>' +
      '</div>' +
      '<div class="card-meta">' + esc(cmdLine || JSON.stringify(m.config)) + '</div>' +
      '<div class="card-actions">' +
        (m.editable ? (
          '<button class="btn sm" onclick="window.__cs.toggleMcp(' + JSON.stringify(m.name).replace(/"/g, '&quot;') + ', ' + (!m.disabled) + ')">' + (m.disabled ? '▶ 启用' : '⏸ 停用') + '</button>' +
          '<button class="btn sm" onclick="window.__cs.openMcpByName(' + JSON.stringify(m.name).replace(/"/g, '&quot;') + ')">✏️ 编辑</button>' +
          '<button class="btn sm danger" onclick="window.__cs.deleteMcp(' + JSON.stringify(m.name).replace(/"/g, '&quot;') + ')">🗑 删除</button>'
        ) : '<button class="btn sm" onclick="window.__cs.reveal(' + JSON.stringify(m.path).replace(/"/g, '&quot;') + ')">📂 所属文件</button>') +
      '</div>' +
    '</div>';
  }).join('');
}

function renderDiscoverCardsHtml() {
  if (!ghItems.length) {
    if (ghLoading) {
      return '<div class="empty">正在从 GitHub 加载仓库列表，请稍候...</div>';
    }
    return '<div class="empty">未找到匹配仓库，试试换个关键词或直接输入 <code>owner/repo</code></div>';
  }

  const installedPlugins = new Set(state.plugins.map(p => p.dir.toLowerCase()));
  return ghItems.map(it => {
    const repoShort = String(it.repo || '').split('/').pop().toLowerCase();
    const hasPlugin = installedPlugins.has(repoShort);
    const starsStr = typeof it.stars === 'number' ? ('★ ' + it.stars.toLocaleString()) : '';
    const repoUrl = it.url || ('https://github.com/' + it.repo);
    return '<div class="card">' +
      '<div class="card-head">' +
        '<div>' +
          '<div class="card-title">' + esc(it.title || it.repo) + '</div>' +
          '<div style="font-size:11px;color:var(--cs-text-muted);font-family:monospace">' + esc(it.repo) + '</div>' +
        '</div>' +
        '<div class="badges">' +
          (it.tag ? '<span class="badge accent">' + esc(it.tag) + '</span>' : '') +
          (starsStr ? '<span class="badge ok">' + esc(starsStr) + '</span>' : '') +
          (hasPlugin ? '<span class="badge ok">已装插件</span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="card-desc">' + esc(it.summary || '无简介') + '</div>' +
      '<div class="card-actions">' +
        '<button class="btn primary sm" onclick="window.__cs.inspectRepo(' + JSON.stringify(it.repo).replace(/"/g, '&quot;') + ')">📦 解析并安装</button>' +
        '<button class="btn sm" onclick="window.__cs.copy(' + JSON.stringify(repoUrl).replace(/"/g, '&quot;') + ', \\'已复制仓库地址\\')">🔗 复制链接</button>' +
      '</div>' +
    '</div>';
  }).join('');
}

function updateDiscoverAsyncUi() {
  const btn = document.getElementById('ghSearchBtn');
  if (btn) {
    btn.disabled = ghLoading;
    btn.textContent = ghLoading ? '⏳ 搜索中...' : '🔍 搜索';
  }
  const clearBtn = document.getElementById('ghClearBtn');
  if (clearBtn) {
    clearBtn.style.display = ghQuery ? 'inline-flex' : 'none';
  }
  const bar = document.getElementById('ghStatusNote');
  if (bar) {
    if (ghLoading) {
      bar.style.display = 'block';
      bar.style.color = 'var(--cs-text-muted)';
      bar.textContent = '正在请求 GitHub 最新结果，下方列表将自动更新...';
    } else if (ghError) {
      bar.style.display = 'block';
      bar.style.color = 'var(--cs-err)';
      bar.textContent = '请求提示：' + ghError;
    } else {
      bar.style.display = 'none';
      bar.textContent = '';
    }
  }
  const listEl = document.getElementById('ghListWrap');
  if (listEl) {
    listEl.style.opacity = ghLoading && ghItems.length ? '0.62' : '1';
    listEl.style.transition = 'opacity 0.16s ease';
    listEl.innerHTML = renderDiscoverCardsHtml();
  }
  document.querySelectorAll('#ghPresetPills .pill').forEach(p => {
    p.classList.toggle('active', p.dataset.preset === ghMode);
  });
}

function renderDiscover() {
  const statusStyle = ghLoading
    ? 'display:block;color:var(--cs-text-muted)'
    : (ghError ? 'display:block;color:var(--cs-err)' : 'display:none');
  const statusText = ghLoading
    ? '正在同步 GitHub 最新结果，下方列表将自动补充更新...'
    : (ghError ? ('请求提示：' + ghError) : '');

  return '' +
    '<div class="toolbar">' +
      '<input class="search-input" id="ghInput" value="' + esc(ghQuery) + '" placeholder="搜索 GitHub，或粘贴 owner/repo / GitHub 链接..." onkeydown="if(event.key===\\'Enter\\')window.__cs.searchGithub()" />' +
      '<button class="btn sm" id="ghClearBtn" style="display:' + (ghQuery ? 'inline-flex' : 'none') + '" onclick="window.__cs.clearGhSearch()" title="清空搜索">✕</button>' +
      '<button class="btn primary" id="ghSearchBtn" onclick="window.__cs.searchGithub()" ' + (ghLoading ? 'disabled' : '') + '>' + (ghLoading ? '⏳ 搜索中...' : '🔍 搜索') + '</button>' +
    '</div>' +
    '<div class="filter-pills" id="ghPresetPills">' +
      ghCategories.map(cat =>
        '<button class="pill ' + (ghMode === cat.id ? 'active' : '') + '" data-preset="' + esc(cat.id) + '" onclick="window.__cs.switchGhPreset(\\'' + esc(cat.id) + '\\')">' + esc(cat.label) + '</button>'
      ).join('') +
    '</div>' +
    '<div id="ghStatusNote" class="note-box" style="' + statusStyle + '">' + esc(statusText) + '</div>' +
    '<div id="ghListWrap" style="transition:opacity 0.16s ease;opacity:' + (ghLoading && ghItems.length ? '0.72' : '1') + '">' +
      renderDiscoverCardsHtml() +
    '</div>';
}

function render() {
  if (!state) return;
  document.querySelectorAll('.tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === activeTab);
  });
  const vc = document.getElementById('viewContainer');
  if (activeTab === 'overview') vc.innerHTML = renderOverview();
  else if (activeTab === 'discover') vc.innerHTML = renderDiscover();
  else if (activeTab === 'skills') vc.innerHTML = renderSkills();
  else if (activeTab === 'plugins') vc.innerHTML = renderPlugins();
  else if (activeTab === 'rules') vc.innerHTML = renderRules();
  else if (activeTab === 'mcp') vc.innerHTML = renderMcp();

  const si = document.getElementById('searchInput');
  if (si) {
    si.addEventListener('input', e => {
      searchQuery = e.target.value;
      const pos = si.selectionStart;
      render();
      const nextSi = document.getElementById('searchInput');
      if (nextSi) { nextSi.focus(); nextSi.setSelectionRange(pos, pos); }
    });
  }
  const gi = document.getElementById('ghInput');
  if (gi) {
    gi.addEventListener('input', e => {
      ghQuery = e.target.value;
      const cb = document.getElementById('ghClearBtn');
      if (cb) cb.style.display = ghQuery ? 'inline-flex' : 'none';
    });
  }
}

function openSkillModal(existing = null) {
  const isNew = !existing;
  const editable = isNew || existing.editable;
  const userPlugins = state.plugins.filter(p => p.editable);
  const wsOpts = state.workspaces.map(w => '<option value="' + esc(w) + '">' + esc(w) + '</option>').join('');
  const plOpts = userPlugins.map(p => '<option value="' + esc(p.path) + '">' + esc(p.displayName) + '</option>').join('');

  openModal('' +
    '<div class="modal-head">' +
      '<div class="modal-title">' + (isNew ? '新建 Skill' : (editable ? '编辑 Skill：' + esc(existing.name) : '查看 Skill：' + esc(existing.name))) + '</div>' +
      '<button class="btn sm" onclick="window.__cs.closeModal()">✕</button>' +
    '</div>' +
    (isNew ? (
      '<div class="field"><label>保存位置</label>' +
        '<select class="select" id="skScope" onchange="window.__cs.onSkillScopeChange()">' +
          '<option value="global">全局（~/.gemini/config/skills/）</option>' +
          (state.workspaces.length ? '<option value="workspace">工作区（.agents/skills/）</option>' : '') +
          (userPlugins.length ? '<option value="plugin">放入现有插件中</option>' : '') +
        '</select>' +
      '</div>' +
      '<div class="field" id="skWsWrap" style="display:none"><label>目标工作区</label><select class="select" id="skWs">' + wsOpts + '</select></div>' +
      '<div class="field" id="skPlWrap" style="display:none"><label>目标插件</label><select class="select" id="skPl">' + plOpts + '</select></div>' +
      '<div class="field"><label>目录名（英文小写连字符）</label><input class="input" id="skDir" placeholder="例如 my-code-reviewer" /></div>'
    ) : '') +
    '<div class="field"><label>Skill 名称（name）</label><input class="input" id="skName" value="' + esc(existing?.name || '') + '" ' + (editable ? '' : 'readonly') + ' /></div>' +
    '<div class="field"><label>触发描述（description）</label><input class="input" id="skDesc" value="' + esc(existing?.description || '') + '" ' + (editable ? '' : 'readonly') + ' placeholder="说明该 Skill 的用途和触发时机" /></div>' +
    '<div class="field"><label>指令正文（SKILL.md Markdown）</label><textarea class="textarea" id="skBody" ' + (editable ? '' : 'readonly') + '>' + esc(existing?.body || '# 技能说明\\n\\n1. 步骤一\\n2. 步骤二\\n') + '</textarea></div>' +
    '<div class="modal-foot">' +
      '<button class="btn" onclick="window.__cs.closeModal()">取消</button>' +
      (editable ? '<button class="btn primary" onclick="window.__cs.saveSkill(' + (existing ? JSON.stringify(existing.path).replace(/"/g, '&quot;') : 'null') + ', ' + (existing ? JSON.stringify(existing.dirName).replace(/"/g, '&quot;') : 'null') + ')">💾 保存</button>' : '') +
    '</div>'
  );
}

function openRuleModal(existing = null) {
  const isNew = !existing;
  const editable = isNew || existing.editable;
  const wsOpts = state.workspaces.map(w => '<option value="' + esc(w) + '">' + esc(w) + '</option>').join('');
  openModal('' +
    '<div class="modal-head">' +
      '<div class="modal-title">' + (isNew ? '新建规则' : (editable ? '编辑规则：' + esc(existing.name) : '查看规则：' + esc(existing.name))) + '</div>' +
      '<button class="btn sm" onclick="window.__cs.closeModal()">✕</button>' +
    '</div>' +
    (isNew ? (
      '<div class="field"><label>保存位置</label>' +
        '<select class="select" id="rlScope" onchange="document.getElementById(\\'rlWsWrap\\').style.display=this.value===\\'workspace\\'?\\'block\\':\\'none\\'">' +
          '<option value="global">全局（~/.gemini/config/rules/）</option>' +
          (state.workspaces.length ? '<option value="workspace">工作区（.agents/rules/）</option>' : '') +
        '</select>' +
      '</div>' +
      '<div class="field" id="rlWsWrap" style="display:none"><label>目标工作区</label><select class="select" id="rlWs">' + wsOpts + '</select></div>' +
      '<div class="field"><label>文件名（.md）</label><input class="input" id="rlFile" placeholder="例如 coding-style.md" /></div>'
    ) : '') +
    '<div class="field"><label>规则内容（Markdown）</label><textarea class="textarea" id="rlBody" style="min-height:240px" ' + (editable ? '' : 'readonly') + '>' + esc(existing?.content || '# 规则标题\\n\\n- 请遵守以下规范...\\n') + '</textarea></div>' +
    '<div class="modal-foot">' +
      '<button class="btn" onclick="window.__cs.closeModal()">取消</button>' +
      (editable ? '<button class="btn primary" onclick="window.__cs.saveRule(' + (existing ? JSON.stringify(existing.path).replace(/"/g, '&quot;') : 'null') + ')">💾 保存</button>' : '') +
    '</div>'
  );
}

function openNewPluginModal() {
  openModal('' +
    '<div class="modal-head"><div class="modal-title">新建插件脚手架</div><button class="btn sm" onclick="window.__cs.closeModal()">✕</button></div>' +
    '<div class="field"><label>插件目录名（英文小写连字符）</label><input class="input" id="plDir" placeholder="例如 my-workflow-kit" /></div>' +
    '<div class="field"><label>展示名称（displayName）</label><input class="input" id="plName" placeholder="例如 我的工作流套件" /></div>' +
    '<div class="field"><label>描述（description）</label><input class="input" id="plDesc" placeholder="一句话介绍该插件用途" /></div>' +
    '<div class="field" style="display:flex;gap:14px;padding-top:4px">' +
      '<label style="display:flex;align-items:center;gap:5px;color:var(--cs-text)"><input type="checkbox" id="plWithSkill" checked /> 自动创建初始 Skill</label>' +
      '<label style="display:flex;align-items:center;gap:5px;color:var(--cs-text)"><input type="checkbox" id="plWithRule" /> 自动创建初始 Rule</label>' +
    '</div>' +
    '<div class="modal-foot"><button class="btn" onclick="window.__cs.closeModal()">取消</button><button class="btn primary" onclick="window.__cs.createPlugin()">✨ 创建插件</button></div>'
  );
}

function openMcpModal(existing = null) {
  const cfg = existing?.config || {};
  const envText = cfg.env ? JSON.stringify(cfg.env, null, 2) : '';
  openModal('' +
    '<div class="modal-head"><div class="modal-title">' + (existing ? '编辑 MCP：' + esc(existing.name) : '添加 MCP Server') + '</div><button class="btn sm" onclick="window.__cs.closeModal()">✕</button></div>' +
    '<div class="field"><label>服务器名称</label><input class="input" id="mcpName" value="' + esc(existing?.name || '') + '" placeholder="例如 github-mcp" /></div>' +
    '<div class="field"><label>启动命令（command）</label><input class="input" id="mcpCmd" value="' + esc(cfg.command || '') + '" placeholder="例如 npx 或 python 或 node" /></div>' +
    '<div class="field"><label>参数（每行一个或空格分隔，支持 JSON 数组）</label><input class="input" id="mcpArgs" value="' + esc(cfg.args ? JSON.stringify(cfg.args) : '[]') + '" /></div>' +
    '<div class="field"><label>或远程 HTTP/SSE URL（填写此项则忽略 command）</label><input class="input" id="mcpUrl" value="' + esc(cfg.url || '') + '" placeholder="可选：https://..." /></div>' +
    '<div class="field"><label>环境变量（可选 JSON 对象）</label><textarea class="textarea" id="mcpEnv" style="min-height:90px" placeholder="{&quot;API_KEY&quot;: &quot;...&quot;}">' + esc(envText) + '</textarea></div>' +
    '<div class="modal-foot"><button class="btn" onclick="window.__cs.closeModal()">取消</button><button class="btn primary" onclick="window.__cs.saveMcp(' + (existing ? JSON.stringify(existing.name).replace(/"/g, '&quot;') : 'null') + ', ' + Boolean(existing?.disabled) + ')">💾 保存</button></div>'
  );
}

function openRawMcpModal() {
  openModal('' +
    '<div class="modal-head"><div class="modal-title">编辑 mcp_config.json</div><button class="btn sm" onclick="window.__cs.closeModal()">✕</button></div>' +
    '<div class="field"><textarea class="textarea" id="rawMcpText" style="min-height:280px">' + esc(state.rawMcpJson || '{\\n  "mcpServers": {}\\n}') + '</textarea></div>' +
    '<div class="modal-foot"><button class="btn" onclick="window.__cs.closeModal()">取消</button><button class="btn primary" onclick="window.__cs.saveRawMcp()">💾 保存 JSON</button></div>'
  );
}

function openRepoInspectModal(data) {
  ghInspected = data;
  const wsOpts = state.workspaces.map(w => '<option value="' + esc(w) + '">' + esc(w) + '</option>').join('');
  const skillsHtml = data.skills.length
    ? data.skills.map((sk, i) =>
        '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:7px 8px;border-radius:8px;background:var(--cs-surface);margin-bottom:6px">' +
          '<label style="display:flex;align-items:flex-start;gap:7px;cursor:pointer;flex:1">' +
            '<input type="checkbox" class="gh-sk-cb" data-rel="' + esc(sk.relDir) + '" checked style="margin-top:3px" />' +
            '<div>' +
              '<div style="font-weight:600;font-size:12.5px">' + esc(sk.name) +
                (sk.installedGlobal ? ' <span class="badge ok">本地已有</span>' : '') +
                ' <span class="badge">' + sk.filesCount + ' 文件</span>' +
              '</div>' +
              '<div style="font-size:11px;color:var(--cs-text-muted)">' + esc(sk.description || sk.relDir) + '</div>' +
            '</div>' +
          '</label>' +
          '<button class="btn sm" onclick="window.__cs.previewRemoteSkill(' + i + ')">预览</button>' +
        '</div>'
      ).join('')
    : '<div style="font-size:12px;color:var(--cs-text-muted);margin-bottom:8px">未扫描到 SKILL.md 文件。</div>';

  const rulesHtml = data.rules.length
    ? '<div class="field" style="margin-top:10px"><label>发现的规则文件（可安装到 Rules）</label>' +
      data.rules.map((r, i) =>
        '<div style="display:flex;align-items:center;justify-content:space-between;padding:5px 8px;border-radius:8px;background:var(--cs-surface);margin-bottom:5px">' +
          '<span style="font-family:monospace;font-size:11.5px">' + esc(r.relPath) + '</span>' +
          '<button class="btn sm" onclick="window.__cs.installRemoteRule(' + i + ')">+ 安装为规则</button>' +
        '</div>'
      ).join('') +
      '</div>'
    : '';

  openModal('' +
    '<div class="modal-head">' +
      '<div><div class="modal-title">' + esc(data.repo) + '</div><div style="font-size:11px;color:var(--cs-text-muted)">发现 ' + data.skills.length + ' 个 Skill · ' + data.plugins.length + ' 个插件清单 · ' + data.rules.length + ' 个规则</div></div>' +
      '<button class="btn sm" onclick="window.__cs.closeModal()">✕</button>' +
    '</div>' +
    (data.hasRootPlugin ? (
      '<div class="note-box" style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
        '<span>检测到仓库根目录包含完整插件清单，可直接整套安装为 Antigravity 插件：</span>' +
        '<button class="btn primary sm" onclick="window.__cs.installRepoPlugin(true)">📦 一键安装整套插件</button>' +
      '</div>'
    ) : '') +
    (data.skills.length ? (
      '<div class="field">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
          '<label style="margin:0">选择要安装的 Skills</label>' +
          '<div style="display:flex;gap:5px">' +
            '<button class="btn sm" onclick="window.__cs.toggleAllRemoteSkills(true)">全选</button>' +
            '<button class="btn sm" onclick="window.__cs.toggleAllRemoteSkills(false)">全不选</button>' +
          '</div>' +
        '</div>' +
        '<div style="max-height:240px;overflow-y:auto">' + skillsHtml + '</div>' +
      '</div>' +
      '<div class="field"><label>安装目标位置</label>' +
        '<select class="select" id="ghInstallTarget" onchange="window.__cs.onGhTargetChange()">' +
          '<option value="global">全局 Skills 目录（~/.gemini/config/skills/）</option>' +
          (state.workspaces.length ? '<option value="workspace">工作区 Skills 目录（.agents/skills/）</option>' : '') +
          '<option value="plugin">打包为独立插件（~/.gemini/config/plugins/）</option>' +
        '</select>' +
      '</div>' +
      '<div class="field" id="ghWsWrap" style="display:none"><label>目标工作区</label><select class="select" id="ghWs">' + wsOpts + '</select></div>' +
      '<div class="field" id="ghPlugWrap" style="display:none"><label>新插件目录名</label><input class="input" id="ghPlugSlug" value="' + esc(data.suggestedPluginSlug) + '" /></div>'
    ) : '') +
    rulesHtml +
    '<div id="ghPreviewBox"></div>' +
    '<div class="modal-foot">' +
      '<button class="btn" onclick="window.__cs.inspectRepo(' + JSON.stringify(data.repo).replace(/"/g, '&quot;') + ', true)">🔄 重新拉取</button>' +
      '<button class="btn" onclick="window.__cs.closeModal()">关闭</button>' +
      (data.skills.length ? '<button class="btn primary" onclick="window.__cs.installSelectedSkills()">⬇ 安装选中项</button>' : '') +
    '</div>'
  );
}

window.__cs = {
  goTab: t => {
    activeTab = t;
    scopeFilter = 'all';
    searchQuery = '';
    if (t === 'discover' && !ghItems.length && !ghLoading) {
      window.__cs.switchGhPreset('curated');
      return;
    }
    render();
  },
  switchGhPreset: async preset => {
    const seq = ++ghReqSeq;
    ghMode = preset;
    ghError = '';
    if (!ghCuratedCache) {
      const curRes = await apiCall('/api/github/curated');
      if (seq !== ghReqSeq) return;
      if (curRes.ok) {
        ghCuratedCache = curRes.items || [];
        if (Array.isArray(curRes.categories) && curRes.categories.length) {
          ghCategories = curRes.categories;
        }
      }
    }

    if (preset === 'curated') {
      ghLoading = false;
      ghItems = ghCuratedCache || [];
      if (document.getElementById('ghListWrap')) updateDiscoverAsyncUi();
      else render();
      return;
    }

    // Show curated matches in this category immediately (0ms), then merge live GitHub results
    const localMatches = (ghCuratedCache || []).filter(it => Array.isArray(it.categories) && it.categories.includes(preset));
    if (localMatches.length) {
      ghItems = localMatches;
    }
    ghLoading = true;
    if (document.getElementById('ghListWrap')) updateDiscoverAsyncUi();
    else render();

    const res = await apiCall('/api/github/search', { preset, query: '' });
    if (seq !== ghReqSeq) return;
    ghLoading = false;
    if (res.ok) {
      const liveItems = res.items || [];
      const seen = new Map();
      for (const it of localMatches) seen.set(it.repo.toLowerCase(), { ...it });
      for (const it of liveItems) {
        const key = String(it.repo || '').toLowerCase();
        if (seen.has(key)) {
          const prev = seen.get(key);
          if (typeof it.stars === 'number') prev.stars = it.stars;
        } else {
          seen.set(key, it);
        }
      }
      ghItems = Array.from(seen.values());
    } else {
      ghError = res.error || 'GitHub 搜索失败';
      toast(ghError);
    }
    if (document.getElementById('ghListWrap')) updateDiscoverAsyncUi();
    else render();
  },
  clearGhSearch: () => {
    ghQuery = '';
    const gi = document.getElementById('ghInput');
    if (gi) gi.value = '';
    window.__cs.switchGhPreset('curated');
  },
  searchGithub: async () => {
    const q = (document.getElementById('ghInput')?.value ?? ghQuery).trim();
    ghQuery = q;
    if (!q) {
      window.__cs.switchGhPreset(ghMode === 'search' ? 'curated' : ghMode);
      return;
    }
    const seq = ++ghReqSeq;
    ghMode = 'search';
    ghError = '';
    ghLoading = true;
    if (document.getElementById('ghListWrap')) updateDiscoverAsyncUi();
    else render();
    const res = await apiCall('/api/github/search', { query: q });
    if (seq !== ghReqSeq) return;
    ghLoading = false;
    if (res.ok) ghItems = res.items || [];
    else {
      ghError = res.error || '搜索失败';
      toast(ghError);
    }
    if (document.getElementById('ghListWrap')) updateDiscoverAsyncUi();
    else render();
  },
  inspectRepo: async (repo, forceRefresh = false) => {
    openModal('<div class="modal-head"><div class="modal-title">' + esc(repo) + '</div><button class="btn sm" onclick="window.__cs.closeModal()">✕</button></div><div class="empty">正在拉取 GitHub 仓库并扫描 SKILL.md / plugin.json...</div>');
    const res = await apiCall('/api/github/inspect', { repo, forceRefresh });
    if (!res.ok) {
      openModal('<div class="modal-head"><div class="modal-title">解析失败</div><button class="btn sm" onclick="window.__cs.closeModal()">✕</button></div><div class="note-box" style="color:var(--cs-err)">' + esc(res.error || '拉取失败') + '</div><div class="modal-foot"><button class="btn" onclick="window.__cs.closeModal()">关闭</button></div>');
      return;
    }
    openRepoInspectModal(res.data);
  },
  previewRemoteSkill: idx => {
    const sk = ghInspected?.skills?.[idx];
    if (!sk) return;
    document.getElementById('ghPreviewBox').innerHTML =
      '<div class="field" style="margin-top:8px"><label>预览：' + esc(sk.name) + ' (SKILL.md)</label>' +
      '<textarea class="textarea" readonly style="min-height:140px">' + esc(sk.body || sk.description) + '</textarea></div>';
  },
  toggleAllRemoteSkills: checked => {
    document.querySelectorAll('.gh-sk-cb').forEach(cb => { cb.checked = checked; });
  },
  onGhTargetChange: () => {
    const v = document.getElementById('ghInstallTarget').value;
    document.getElementById('ghWsWrap').style.display = v === 'workspace' ? 'block' : 'none';
    document.getElementById('ghPlugWrap').style.display = v === 'plugin' ? 'block' : 'none';
  },
  installSelectedSkills: async () => {
    const rels = Array.from(document.querySelectorAll('.gh-sk-cb:checked')).map(el => el.dataset.rel);
    if (!rels.length) { toast('请至少勾选一个 Skill'); return; }
    const target = document.getElementById('ghInstallTarget').value;
    toast('正在安装...');
    const payload = target === 'plugin'
      ? { repo: ghInspected.repo, mode: 'plugin', skillRelDirs: rels, pluginSlug: document.getElementById('ghPlugSlug').value.trim() }
      : { repo: ghInspected.repo, mode: 'skills', skillRelDirs: rels, scope: target, workspaceDir: document.getElementById('ghWs')?.value };
    const res = await apiCall('/api/github/install', payload);
    if (!res.ok) toast(res.error || '安装失败');
    else {
      closeModal();
      toast('成功安装 ' + (res.installed?.length || 0) + ' 项');
      await refresh();
    }
  },
  installRepoPlugin: async () => {
    toast('正在安装插件...');
    const res = await apiCall('/api/github/install', {
      repo: ghInspected.repo,
      mode: 'plugin',
      pluginSlug: ghInspected.suggestedPluginSlug,
    });
    if (!res.ok) toast(res.error || '插件安装失败');
    else {
      closeModal();
      toast('插件已安装：' + (res.installed?.[0]?.name || ghInspected.suggestedPluginSlug));
      await refresh();
    }
  },
  installRemoteRule: async idx => {
    const r = ghInspected?.rules?.[idx];
    if (!r) return;
    const res = await apiCall('/api/github/install', {
      repo: ghInspected.repo,
      mode: 'rules',
      ruleRelPaths: [r.relPath],
      scope: 'global',
    });
    if (!res.ok) toast(res.error || '规则安装失败');
    else {
      toast('已安装规则：' + (res.installed?.[0]?.name || r.name));
      await refresh();
    }
  },
  setScope: s => { scopeFilter = s; render(); },
  closeModal,
  reveal,
  copy: copyText,
  onSkillScopeChange: () => {
    const v = document.getElementById('skScope').value;
    document.getElementById('skWsWrap').style.display = v === 'workspace' ? 'block' : 'none';
    document.getElementById('skPlWrap').style.display = v === 'plugin' ? 'block' : 'none';
  },
  addWs: async () => {
    const val = document.getElementById('wsInput').value.trim();
    if (!val) return;
    const res = await apiCall('/api/workspace/add', { path: val });
    if (!res.ok) toast(res.error);
    else { toast('已挂载工作区'); await refresh(); }
  },
  removeWs: async path => {
    const res = await apiCall('/api/workspace/remove', { path });
    if (!res.ok) toast(res.error);
    else { toast('已移除工作区'); await refresh(); }
  },
  openSkillModal,
  openSkillById: enc => {
    const id = decodeURIComponent(enc);
    const s = state.skills.find(x => x.id === id);
    if (s) openSkillModal(s);
  },
  saveSkill: async (oldPath, fixedDir) => {
    const payload = {
      oldPath,
      dirName: fixedDir || document.getElementById('skDir').value.trim(),
      scope: oldPath ? undefined : document.getElementById('skScope').value,
      workspaceDir: document.getElementById('skWs')?.value,
      pluginDir: document.getElementById('skPl')?.value,
      name: document.getElementById('skName').value.trim(),
      description: document.getElementById('skDesc').value.trim(),
      body: document.getElementById('skBody').value,
    };
    const res = await apiCall('/api/skill/save', payload);
    if (!res.ok) toast(res.error);
    else { closeModal(); toast('Skill 已保存'); await refresh(); }
  },
  deleteSkillById: async enc => {
    const id = decodeURIComponent(enc);
    const s = state.skills.find(x => x.id === id);
    if (!s || !confirm('确认删除 Skill「' + s.name + '」？')) return;
    const res = await apiCall('/api/skill/delete', { path: s.path });
    if (!res.ok) toast(res.error);
    else { toast('已删除 Skill'); await refresh(); }
  },
  openRuleModal,
  openRuleById: enc => {
    const id = decodeURIComponent(enc);
    const r = state.rules.find(x => x.id === id);
    if (r) openRuleModal(r);
  },
  saveRule: async oldPath => {
    const payload = {
      oldPath,
      scope: oldPath ? undefined : document.getElementById('rlScope').value,
      workspaceDir: document.getElementById('rlWs')?.value,
      fileName: document.getElementById('rlFile')?.value,
      content: document.getElementById('rlBody').value,
    };
    const res = await apiCall('/api/rule/save', payload);
    if (!res.ok) toast(res.error);
    else { closeModal(); toast('规则已保存'); await refresh(); }
  },
  deleteRuleById: async enc => {
    const id = decodeURIComponent(enc);
    const r = state.rules.find(x => x.id === id);
    if (!r || !confirm('确认删除规则「' + r.name + '」？')) return;
    const res = await apiCall('/api/rule/delete', { path: r.path });
    if (!res.ok) toast(res.error);
    else { toast('已删除规则'); await refresh(); }
  },
  openNewPluginModal,
  createPlugin: async () => {
    const payload = {
      dirName: document.getElementById('plDir').value.trim(),
      displayName: document.getElementById('plName').value.trim(),
      description: document.getElementById('plDesc').value.trim(),
      withSkill: document.getElementById('plWithSkill').checked,
      withRule: document.getElementById('plWithRule').checked,
    };
    const res = await apiCall('/api/plugin/create', payload);
    if (!res.ok) toast(res.error);
    else { closeModal(); toast('插件脚手架已创建'); await refresh(); }
  },
  deletePlugin: async (path, name) => {
    if (!confirm('确认删除本地插件「' + name + '」目录？')) return;
    const res = await apiCall('/api/plugin/delete', { path });
    if (!res.ok) toast(res.error);
    else { toast('已删除插件'); await refresh(); }
  },
  openMcpModal,
  openMcpByName: name => {
    const m = state.mcpServers.find(x => x.name === name && x.editable);
    if (m) openMcpModal(m);
  },
  saveMcp: async (originalName, disabled) => {
    let args = [];
    const argsRaw = document.getElementById('mcpArgs').value.trim();
    if (argsRaw.startsWith('[')) {
      try { args = JSON.parse(argsRaw); } catch { toast('args JSON 数组格式有误'); return; }
    } else if (argsRaw) {
      args = argsRaw.split(/\\s+/);
    }
    let env = {};
    const envRaw = document.getElementById('mcpEnv').value.trim();
    if (envRaw) {
      try { env = JSON.parse(envRaw); } catch { toast('env JSON 格式有误'); return; }
    }
    const res = await apiCall('/api/mcp/save', {
      originalName,
      name: document.getElementById('mcpName').value.trim(),
      command: document.getElementById('mcpCmd').value.trim(),
      args,
      url: document.getElementById('mcpUrl').value.trim(),
      env,
      disabled,
    });
    if (!res.ok) toast(res.error);
    else { closeModal(); toast('MCP 配置已保存'); await refresh(); }
  },
  toggleMcp: async (name, disabled) => {
    const res = await apiCall('/api/mcp/toggle', { name, disabled });
    if (!res.ok) toast(res.error);
    else { toast(disabled ? '已停用' : '已启用'); await refresh(); }
  },
  deleteMcp: async name => {
    if (!confirm('确认删除 MCP「' + name + '」？')) return;
    const res = await apiCall('/api/mcp/delete', { name });
    if (!res.ok) toast(res.error);
    else { toast('已删除 MCP'); await refresh(); }
  },
  openRawMcpModal,
  saveRawMcp: async () => {
    const res = await apiCall('/api/mcp/raw', { raw: document.getElementById('rawMcpText').value });
    if (!res.ok) toast(res.error);
    else { closeModal(); toast('mcp_config.json 已更新'); await refresh(); }
  },
};

document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => window.__cs.goTab(btn.dataset.tab));
});
document.getElementById('btnRefresh').addEventListener('click', refresh);
document.getElementById('btnTheme').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-cs-theme');
  applyTheme(cur === 'dark' ? 'light' : 'dark');
});

refresh();
`;
}
