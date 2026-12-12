import { spawn } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, resolve, sep } from 'node:path';

const HOME = homedir();
const GEMINI_DIR = join(HOME, '.gemini');
const CONFIG_DIR = join(GEMINI_DIR, 'config');
const BUILTIN_DIR = join(GEMINI_DIR, 'antigravity', 'builtin');
const WORKSPACES_FILE = join(CONFIG_DIR, 'customization_studio_workspaces.json');
const SELF_PLUGIN_DIR = resolve(dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../..');

function readTextSafe(filePath) {
  try {
    return readFileSync(filePath, 'utf8');
  } catch {
    return '';
  }
}

function readJsonSafe(filePath, fallback = null) {
  try {
    const raw = readFileSync(filePath, 'utf8').trim();
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function listDirs(dirPath) {
  if (!dirPath || !existsSync(dirPath)) return [];
  try {
    return readdirSync(dirPath, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => join(dirPath, d.name));
  } catch {
    return [];
  }
}

function listMdFiles(dirPath) {
  if (!dirPath || !existsSync(dirPath)) return [];
  try {
    return readdirSync(dirPath, { withFileTypes: true })
      .filter(d => d.isFile() && d.name.toLowerCase().endsWith('.md'))
      .map(d => join(dirPath, d.name));
  } catch {
    return [];
  }
}

function normalizeCmp(p) {
  const r = resolve(p);
  return process.platform === 'win32' ? r.toLowerCase() : r;
}

function isInsideRoot(targetPath, rootPath) {
  const t = normalizeCmp(targetPath);
  const r = normalizeCmp(rootPath);
  return t === r || t.startsWith(r.endsWith(sep) ? r : r + sep);
}

function isValidSlug(name) {
  return /^[a-z0-9][a-z0-9-_]{0,63}$/i.test(String(name || '').trim());
}

export function parseFrontmatter(content) {
  const text = String(content || '').replace(/\r\n/g, '\n');
  if (!text.startsWith('---\n')) {
    return { meta: {}, body: text };
  }
  const endIdx = text.indexOf('\n---', 4);
  if (endIdx === -1) {
    return { meta: {}, body: text };
  }
  const yamlBlock = text.slice(4, endIdx);
  const body = text.slice(endIdx + 4).replace(/^\n+/, '');
  const meta = {};
  const lines = yamlBlock.split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const m = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!m) continue;
    const key = m[1];
    let val = m[2].trim();
    if (val === '>-' || val === '|-' || val === '>' || val === '|') {
      const parts = [];
      while (i + 1 < lines.length && (/^\s+/.test(lines[i + 1]) || lines[i + 1].trim() === '')) {
        i++;
        parts.push(lines[i].trim());
      }
      val = parts.join(val.startsWith('|') ? '\n' : ' ').trim();
    } else if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    meta[key] = val;
  }
  return { meta, body };
}

function yamlScalar(val) {
  const s = String(val ?? '').replace(/\r?\n/g, ' ').trim();
  if (!s) return '""';
  if (/[:#{}[\],&*!|>'"%@`]/.test(s) || s.startsWith('-') || s.startsWith(' ')) {
    return JSON.stringify(s);
  }
  return s;
}

export function serializeSkillMd({ name, description, disableSlashCommand, body }) {
  const lines = [
    '---',
    `name: ${yamlScalar(name)}`,
    `description: ${yamlScalar(description)}`,
  ];
  if (disableSlashCommand) {
    lines.push('disable-slash-command: true');
  }
  lines.push('---', '', String(body || '').replace(/\r\n/g, '\n').trimEnd(), '');
  return lines.join('\n');
}

export function readWorkspaces() {
  const list = readJsonSafe(WORKSPACES_FILE, []);
  if (!Array.isArray(list)) return [];
  return [...new Set(list.map(p => resolve(String(p || ''))).filter(p => existsSync(p)))];
}

function writeWorkspaces(list) {
  mkdirSync(CONFIG_DIR, { recursive: true });
  writeFileSync(WORKSPACES_FILE, JSON.stringify(list, null, 2), 'utf8');
}

export function addWorkspace(dirPath) {
  const clean = resolve(String(dirPath || '').trim());
  if (!clean || !existsSync(clean) || !statSync(clean).isDirectory()) {
    throw new Error('目录不存在或不是有效文件夹');
  }
  const current = readWorkspaces();
  if (!current.some(p => normalizeCmp(p) === normalizeCmp(clean))) {
    current.push(clean);
    writeWorkspaces(current);
  }
  return current;
}

export function removeWorkspace(dirPath) {
  const clean = normalizeCmp(String(dirPath || '').trim());
  const next = readWorkspaces().filter(p => normalizeCmp(p) !== clean);
  writeWorkspaces(next);
  return next;
}

function getEditableRoots() {
  const roots = [
    join(CONFIG_DIR, 'skills'),
    join(CONFIG_DIR, 'rules'),
    join(CONFIG_DIR, 'plugins'),
    join(GEMINI_DIR, 'GEMINI.md'),
    join(GEMINI_DIR, 'AGENTS.md'),
  ];
  for (const ws of readWorkspaces()) {
    roots.push(
      join(ws, '.agents'),
      join(ws, '.agent'),
      join(ws, 'GEMINI.md'),
      join(ws, 'AGENTS.md'),
    );
  }
  return roots;
}

function assertEditablePath(targetPath) {
  const resolved = resolve(targetPath);
  if (isInsideRoot(resolved, BUILTIN_DIR)) {
    throw new Error('内置（builtin）组件受保护，不允许修改或删除');
  }
  const allowed = getEditableRoots().some(root => isInsideRoot(resolved, root));
  if (!allowed) {
    throw new Error('安全限制：目标路径不在允许的用户或工作区定制目录内');
  }
  return resolved;
}

async function fetchLivePluginsFromLs() {
  const addr = process.env.ANTIGRAVITY_LS_ADDRESS;
  const csrf = process.env.ANTIGRAVITY_CSRF_TOKEN;
  if (!addr || !csrf) return new Map();

  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 1500);
  try {
    const wsUris = readWorkspaces().map(p => 'file:///' + p.replace(/\\/g, '/').replace(/^\/+/, ''));
    const body = wsUris.length ? { workspaceUris: wsUris } : {};
    const res = await fetch(
      `http://${addr}/exa.language_server_pb.LanguageServerService/GetAllPlugins`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-codeium-csrf-token': csrf,
        },
        body: JSON.stringify(body),
        signal: ac.signal,
      },
    );
    if (!res.ok) return new Map();
    const json = await res.json();
    const map = new Map();
    for (const p of json?.plugins || []) {
      const dir = basename(String(p.path || ''));
      if (dir) map.set(normalizeCmp(p.path), p);
    }
    return map;
  } catch {
    return new Map();
  } finally {
    clearTimeout(timer);
  }
}

function scanSkillEntry(skillDir, { scope, owner, editable }) {
  const mdPath = join(skillDir, 'SKILL.md');
  if (!existsSync(mdPath)) return null;
  const content = readTextSafe(mdPath);
  const { meta, body } = parseFrontmatter(content);
  const dirName = basename(skillDir);
  return {
    id: mdPath,
    dirName,
    name: meta.name || dirName,
    description: meta.description || '',
    disableSlashCommand: meta['disable-slash-command'] === 'true',
    scope,
    owner: owner || '',
    editable,
    path: mdPath,
    dirPath: skillDir,
    body,
    rawContent: content,
  };
}

function scanPluginDir(pluginDir, { scope, liveMap }) {
  const manifestPath = join(pluginDir, 'plugin.json');
  if (!existsSync(manifestPath)) return null;
  const manifest = readJsonSafe(manifestPath, {}) || {};
  const dir = basename(pluginDir);
  const live = liveMap.get(normalizeCmp(pluginDir));

  const skills = [];
  for (const sd of listDirs(join(pluginDir, 'skills'))) {
    const entry = scanSkillEntry(sd, {
      scope: scope === 'builtin' ? 'builtin-plugin' : 'plugin',
      owner: manifest.displayName || manifest.name || dir,
      editable: scope !== 'builtin',
    });
    if (entry) skills.push(entry);
  }

  const rules = listMdFiles(join(pluginDir, 'rules')).map(rp => ({
    id: rp,
    name: basename(rp),
    scope: scope === 'builtin' ? 'builtin-plugin' : 'plugin',
    owner: manifest.displayName || manifest.name || dir,
    editable: scope !== 'builtin',
    path: rp,
    content: readTextSafe(rp),
  }));

  const mcpJson = readJsonSafe(join(pluginDir, 'mcp_config.json'), null);
  const mcpServers = Object.entries(mcpJson?.mcpServers || {}).map(([srvName, cfg]) => ({
    name: srvName,
    scope: scope === 'builtin' ? 'builtin-plugin' : 'plugin',
    owner: manifest.displayName || manifest.name || dir,
    editable: false,
    disabled: false,
    config: cfg,
    path: join(pluginDir, 'mcp_config.json'),
  }));

  const sidecars = listDirs(join(pluginDir, 'sidecars')).map(scDir => {
    const scJson = readJsonSafe(join(scDir, 'sidecar.json'), {}) || {};
    return {
      folder: basename(scDir),
      displayName: scJson.display_name || basename(scDir),
      hasWebUi: Boolean(scJson.has_web_ui),
      views: scJson.ui_config?.views || [],
    };
  });

  const hooksJson = readJsonSafe(join(pluginDir, 'hooks.json'), null);
  const agents = listMdFiles(join(pluginDir, 'agents')).map(ap => basename(ap, '.md'));

  return {
    dir,
    name: manifest.name || dir,
    displayName: manifest.displayName || manifest.name || dir,
    version: manifest.version || '',
    description: manifest.description || '',
    scope,
    disabled: live ? Boolean(live.disabled) : Boolean(manifest.disabled),
    isSelf: normalizeCmp(pluginDir) === normalizeCmp(SELF_PLUGIN_DIR),
    editable: scope !== 'builtin',
    path: pluginDir,
    customizationLink: `customization://${dir}`,
    skillNames: skills.map(s => s.name),
    ruleNames: rules.map(r => r.name),
    mcpNames: mcpServers.map(m => m.name),
    agentNames: agents,
    hasHooks: Boolean(hooksJson),
    sidecars,
    _skills: skills,
    _rules: rules,
    _mcpServers: mcpServers,
  };
}

function uriOrPathToPath(val) {
  let s = String(val || '').trim();
  if (!s) return '';
  if (s.startsWith('file://')) {
    try {
      const u = new URL(s);
      s = decodeURIComponent(u.pathname);
      if (process.platform === 'win32' && /^\/[A-Za-z]:/.test(s)) s = s.slice(1);
    } catch {}
  }
  return resolve(s);
}

export async function scanAll(extraWorkspaceInputs = []) {
  const liveMap = await fetchLivePluginsFromLs();
  const pinned = readWorkspaces();
  const hostWs = (Array.isArray(extraWorkspaceInputs) ? extraWorkspaceInputs : [])
    .map(uriOrPathToPath)
    .filter(p => p && existsSync(p));
  const workspaces = [...pinned];
  for (const hw of hostWs) {
    if (!workspaces.some(p => normalizeCmp(p) === normalizeCmp(hw))) {
      workspaces.push(hw);
    }
  }

  const plugins = [];
  const skills = [];
  const rules = [];
  const mcpServers = [];

  // 1. Plugins (global, builtin, workspace)
  const pluginRoots = [
    { root: join(CONFIG_DIR, 'plugins'), scope: 'global' },
    { root: join(BUILTIN_DIR, 'plugins'), scope: 'builtin' },
    ...workspaces.map(ws => ({ root: join(ws, '.agents', 'plugins'), scope: 'workspace' })),
  ];
  for (const { root, scope } of pluginRoots) {
    for (const pDir of listDirs(root)) {
      const p = scanPluginDir(pDir, { scope, liveMap });
      if (!p) continue;
      skills.push(...p._skills);
      rules.push(...p._rules);
      mcpServers.push(...p._mcpServers);
      delete p._skills;
      delete p._rules;
      delete p._mcpServers;
      plugins.push(p);
    }
  }

  // 2. Standalone Skills
  for (const sd of listDirs(join(CONFIG_DIR, 'skills'))) {
    const entry = scanSkillEntry(sd, { scope: 'global', owner: '全局配置', editable: true });
    if (entry) skills.push(entry);
  }
  for (const sd of listDirs(join(BUILTIN_DIR, 'skills'))) {
    const entry = scanSkillEntry(sd, { scope: 'builtin', owner: '系统内置', editable: false });
    if (entry) skills.push(entry);
  }
  for (const ws of workspaces) {
    for (const rel of ['.agents', '.agent']) {
      for (const sd of listDirs(join(ws, rel, 'skills'))) {
        const entry = scanSkillEntry(sd, {
          scope: 'workspace',
          owner: basename(ws),
          editable: true,
        });
        if (entry) skills.push(entry);
      }
    }
  }

  // 3. Standalone Rules
  for (const rp of listMdFiles(join(CONFIG_DIR, 'rules'))) {
    rules.push({
      id: rp,
      name: basename(rp),
      scope: 'global',
      owner: '全局规则',
      editable: true,
      path: rp,
      content: readTextSafe(rp),
    });
  }
  for (const globalMd of ['GEMINI.md', 'AGENTS.md']) {
    const gp = join(GEMINI_DIR, globalMd);
    if (existsSync(gp)) {
      rules.push({
        id: gp,
        name: globalMd,
        scope: 'global',
        owner: '~/.gemini/',
        editable: true,
        path: gp,
        content: readTextSafe(gp),
      });
    }
  }
  for (const ws of workspaces) {
    for (const rp of listMdFiles(join(ws, '.agents', 'rules'))) {
      rules.push({
        id: rp,
        name: basename(rp),
        scope: 'workspace',
        owner: basename(ws),
        editable: true,
        path: rp,
        content: readTextSafe(rp),
      });
    }
    for (const wsMd of ['GEMINI.md', 'AGENTS.md']) {
      const wp = join(ws, wsMd);
      if (existsSync(wp)) {
        rules.push({
          id: wp,
          name: wsMd,
          scope: 'workspace',
          owner: basename(ws),
          editable: true,
          path: wp,
          content: readTextSafe(wp),
        });
      }
    }
  }

  // 4. User MCP Config (~/.gemini/config/mcp_config.json)
  const userMcpPath = join(CONFIG_DIR, 'mcp_config.json');
  const userMcp = readJsonSafe(userMcpPath, { mcpServers: {} }) || { mcpServers: {} };
  for (const [name, cfg] of Object.entries(userMcp.mcpServers || {})) {
    mcpServers.push({
      name,
      scope: 'global',
      owner: '用户全局 MCP',
      editable: true,
      disabled: false,
      config: cfg,
      path: userMcpPath,
    });
  }
  for (const [name, cfg] of Object.entries(userMcp._disabledMcpServers || {})) {
    mcpServers.push({
      name,
      scope: 'global',
      owner: '用户全局 MCP（已停用）',
      editable: true,
      disabled: true,
      config: cfg,
      path: userMcpPath,
    });
  }

  return {
    paths: {
      configDir: CONFIG_DIR,
      skillsDir: join(CONFIG_DIR, 'skills'),
      pluginsDir: join(CONFIG_DIR, 'plugins'),
      rulesDir: join(CONFIG_DIR, 'rules'),
      mcpConfigPath: userMcpPath,
    },
    workspaces,
    plugins,
    skills,
    rules,
    mcpServers,
    rawMcpJson: JSON.stringify(userMcp, null, 2),
  };
}

export function saveSkill({ scope, workspaceDir, pluginDir, dirName, name, description, disableSlashCommand, body, oldPath }) {
  const cleanDir = String(dirName || '').trim();
  if (!isValidSlug(cleanDir)) {
    throw new Error('目录名需为英文/数字/连字符/下划线（例如 my-skill）');
  }
  const cleanName = String(name || cleanDir).trim();
  const cleanDesc = String(description || '').trim();
  if (!cleanDesc) {
    throw new Error('请填写 Skill 描述（description），用于触发与展示');
  }

  let targetDir;
  if (oldPath) {
    const resolvedOld = assertEditablePath(oldPath);
    targetDir = dirname(resolvedOld);
  } else if (scope === 'workspace') {
    if (!workspaceDir || !existsSync(workspaceDir)) throw new Error('请选择有效的工作区目录');
    targetDir = join(resolve(workspaceDir), '.agents', 'skills', cleanDir);
  } else if (scope === 'plugin') {
    if (!pluginDir) throw new Error('请选择目标插件');
    const safePlugin = assertEditablePath(pluginDir);
    targetDir = join(safePlugin, 'skills', cleanDir);
  } else {
    targetDir = join(CONFIG_DIR, 'skills', cleanDir);
  }

  assertEditablePath(targetDir);
  mkdirSync(targetDir, { recursive: true });
  const mdPath = join(targetDir, 'SKILL.md');
  const content = serializeSkillMd({
    name: cleanName,
    description: cleanDesc,
    disableSlashCommand: Boolean(disableSlashCommand),
    body,
  });
  writeFileSync(mdPath, content, 'utf8');
  return mdPath;
}

export function deleteSkill({ path }) {
  const mdPath = assertEditablePath(path);
  const dirPath = dirname(mdPath);
  if (basename(mdPath).toUpperCase() !== 'SKILL.MD') {
    throw new Error('只能删除 SKILL.md 所在技能目录');
  }
  rmSync(dirPath, { recursive: true, force: true });
  return true;
}

export function saveRule({ scope, workspaceDir, fileName, content, oldPath }) {
  let targetPath;
  if (oldPath) {
    targetPath = assertEditablePath(oldPath);
  } else {
    let cleanFile = String(fileName || '').trim();
    if (!cleanFile) throw new Error('请输入规则文件名');
    if (!cleanFile.toLowerCase().endsWith('.md')) cleanFile += '.md';
    if (!/^[a-zA-Z0-9._-]+$/.test(cleanFile)) {
      throw new Error('文件名只能包含英文、数字、点、下划线和连字符');
    }
    if (scope === 'workspace') {
      if (!workspaceDir || !existsSync(workspaceDir)) throw new Error('请选择有效工作区目录');
      targetPath = join(resolve(workspaceDir), '.agents', 'rules', cleanFile);
    } else {
      targetPath = join(CONFIG_DIR, 'rules', cleanFile);
    }
  }
  assertEditablePath(targetPath);
  mkdirSync(dirname(targetPath), { recursive: true });
  writeFileSync(targetPath, String(content || ''), 'utf8');
  return targetPath;
}

export function deleteRule({ path }) {
  const targetPath = assertEditablePath(path);
  if (!targetPath.toLowerCase().endsWith('.md')) {
    throw new Error('只能删除 Markdown 规则文件');
  }
  rmSync(targetPath, { force: true });
  return true;
}

export function createPlugin({ dirName, displayName, description, withSkill, withRule }) {
  const slug = String(dirName || '').trim().toLowerCase();
  if (!isValidSlug(slug)) {
    throw new Error('插件目录名需为小写英文/数字/连字符（例如 my-toolkit）');
  }
  const pluginDir = join(CONFIG_DIR, 'plugins', slug);
  if (existsSync(pluginDir)) {
    throw new Error(`插件目录已存在: ${slug}`);
  }
  assertEditablePath(pluginDir);
  mkdirSync(join(pluginDir, 'assets'), { recursive: true });

  const manifest = {
    name: slug,
    displayName: String(displayName || slug).trim(),
    version: '1.0.0',
    description: String(description || `${displayName || slug} 自定义 Antigravity 插件`).trim(),
    logo: 'assets/logo.svg',
    suggestedPrompts: [`/${slug} 帮我使用该插件能力`],
  };
  writeFileSync(join(pluginDir, 'plugin.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  <rect x="14" y="14" width="100" height="100" rx="24" fill="#4F46E5"/>
  <path d="M44 64L58 78L84 50" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>\n`;
  writeFileSync(join(pluginDir, 'assets', 'logo.svg'), logoSvg, 'utf8');

  if (withSkill) {
    const skillDir = join(pluginDir, 'skills', slug);
    mkdirSync(skillDir, { recursive: true });
    writeFileSync(
      join(skillDir, 'SKILL.md'),
      serializeSkillMd({
        name: slug,
        description: manifest.description,
        body: `# ${manifest.displayName}\n\n在此编写该技能的执行步骤与规范。`,
      }),
      'utf8',
    );
  }

  if (withRule) {
    const rulesDir = join(pluginDir, 'rules');
    mkdirSync(rulesDir, { recursive: true });
    writeFileSync(
      join(rulesDir, 'AGENTS.md'),
      `# ${manifest.displayName} Rules\n\n- 在此添加插件启用时始终生效的约束规则。\n`,
      'utf8',
    );
  }

  return pluginDir;
}

export function deletePlugin({ path }) {
  const pluginDir = assertEditablePath(path);
  if (normalizeCmp(pluginDir) === normalizeCmp(SELF_PLUGIN_DIR)) {
    throw new Error('不能在插件运行期间删除自身，请到官方 Customizations 页面卸载');
  }
  if (!existsSync(join(pluginDir, 'plugin.json'))) {
    throw new Error('目标不是有效的插件目录');
  }
  rmSync(pluginDir, { recursive: true, force: true });
  return true;
}

function writeUserMcp(obj) {
  const userMcpPath = join(CONFIG_DIR, 'mcp_config.json');
  mkdirSync(CONFIG_DIR, { recursive: true });
  if (existsSync(userMcpPath)) {
    try {
      copyFileSync(userMcpPath, userMcpPath + '.bak');
    } catch {}
  }
  writeFileSync(userMcpPath, JSON.stringify(obj, null, 2) + '\n', 'utf8');
}

export function saveMcpServer({ name, originalName, command, args, env, url, disabled }) {
  const cleanName = String(name || '').trim();
  if (!cleanName || !/^[a-zA-Z0-9._-]+$/.test(cleanName)) {
    throw new Error('MCP 名称不能为空，建议使用英文/数字/连字符');
  }
  const userMcpPath = join(CONFIG_DIR, 'mcp_config.json');
  const data = readJsonSafe(userMcpPath, { mcpServers: {} }) || { mcpServers: {} };
  if (!data.mcpServers || typeof data.mcpServers !== 'object') data.mcpServers = {};
  if (!data._disabledMcpServers || typeof data._disabledMcpServers !== 'object') {
    data._disabledMcpServers = {};
  }

  if (originalName && originalName !== cleanName) {
    delete data.mcpServers[originalName];
    delete data._disabledMcpServers[originalName];
  }

  const entry = {};
  if (String(url || '').trim()) {
    entry.url = String(url).trim();
  } else {
    const cmd = String(command || '').trim();
    if (!cmd) throw new Error('请填写启动命令（command）或远程 URL');
    entry.command = cmd;
    entry.args = Array.isArray(args) ? args : [];
  }
  if (env && typeof env === 'object' && Object.keys(env).length > 0) {
    entry.env = env;
  }

  if (disabled) {
    delete data.mcpServers[cleanName];
    data._disabledMcpServers[cleanName] = entry;
  } else {
    delete data._disabledMcpServers[cleanName];
    data.mcpServers[cleanName] = entry;
  }
  if (Object.keys(data._disabledMcpServers).length === 0) {
    delete data._disabledMcpServers;
  }
  writeUserMcp(data);
  return true;
}

export function toggleMcpServer({ name, disabled }) {
  const userMcpPath = join(CONFIG_DIR, 'mcp_config.json');
  const data = readJsonSafe(userMcpPath, { mcpServers: {} }) || { mcpServers: {} };
  if (!data.mcpServers) data.mcpServers = {};
  if (!data._disabledMcpServers) data._disabledMcpServers = {};

  if (disabled && data.mcpServers[name]) {
    data._disabledMcpServers[name] = data.mcpServers[name];
    delete data.mcpServers[name];
  } else if (!disabled && data._disabledMcpServers[name]) {
    data.mcpServers[name] = data._disabledMcpServers[name];
    delete data._disabledMcpServers[name];
  }
  if (Object.keys(data._disabledMcpServers).length === 0) {
    delete data._disabledMcpServers;
  }
  writeUserMcp(data);
  return true;
}

export function deleteMcpServer({ name }) {
  const userMcpPath = join(CONFIG_DIR, 'mcp_config.json');
  const data = readJsonSafe(userMcpPath, { mcpServers: {} }) || { mcpServers: {} };
  if (data.mcpServers) delete data.mcpServers[name];
  if (data._disabledMcpServers) {
    delete data._disabledMcpServers[name];
    if (Object.keys(data._disabledMcpServers).length === 0) delete data._disabledMcpServers;
  }
  writeUserMcp(data);
  return true;
}

export function saveRawMcpJson({ raw }) {
  let parsed;
  try {
    parsed = JSON.parse(String(raw || '{}'));
  } catch (err) {
    throw new Error('JSON 格式有误: ' + err.message);
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('顶层必须为 JSON 对象（例如 {"mcpServers": {...}}）');
  }
  writeUserMcp(parsed);
  return true;
}

export function revealInExplorer(targetPath) {
  const resolved = resolve(String(targetPath || ''));
  if (!existsSync(resolved)) throw new Error('路径不存在: ' + resolved);
  const isFile = statSync(resolved).isFile();

  if (process.platform === 'win32') {
    const args = isFile ? [`/select,${resolved}`] : [resolved];
    spawn('explorer.exe', args, { detached: true, stdio: 'ignore' }).unref();
  } else if (process.platform === 'darwin') {
    const args = isFile ? ['-R', resolved] : [resolved];
    spawn('open', args, { detached: true, stdio: 'ignore' }).unref();
  } else {
    const dir = isFile ? dirname(resolved) : resolved;
    spawn('xdg-open', [dir], { detached: true, stdio: 'ignore' }).unref();
  }
  return true;
}
