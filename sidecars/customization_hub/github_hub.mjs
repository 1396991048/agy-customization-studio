import { execFile } from 'node:child_process';
import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { promisify } from 'node:util';
import { parseFrontmatter } from './store.mjs';

const execFileAsync = promisify(execFile);

const HOME = homedir();
const CONFIG_DIR = join(HOME, '.gemini', 'config');
const CACHE_ROOT = join(CONFIG_DIR, '.cache', 'github_hub');

export const DISCOVER_CATEGORIES = [
  { id: 'curated', label: '🔥 全部精选', query: '' },
  { id: 'hot-skills', label: '⭐ GitHub 实时热榜', query: 'agent skills SKILL.md OR antigravity' },
  { id: 'agy-plugins', label: '🔌 AGY / MCP 插件', query: 'antigravity plugin OR mcp skill' },
  { id: 'engineering', label: '⚙️ 工程与 TDD', query: 'agent skills engineering tdd refactor' },
  { id: 'frontend-ui', label: '🎨 UI / 前端设计', query: 'ui ux design frontend skill agent' },
  { id: 'architecture', label: '🗺️ 架构与文档', query: 'architecture diagram documentation skill agent' },
  { id: 'testing-qa', label: '🧪 测试与审查', query: 'code review testing qa e2e agent skill' },
  { id: 'research-data', label: '🔍 调研与科研', query: 'research social search scientific agent skills' },
  { id: 'backend-devops', label: '🚀 后端与运维', query: 'golang rust python devops docker agent skills' },
  { id: 'rules-prompts', label: '📜 规范与提示词', query: 'CLAUDE.md AGENTS.md coding rules skills' },
];

export const CURATED_REPOS = [
  {
    repo: 'anthropics/skills',
    title: 'Anthropic 官方 Skills',
    tag: '官方规范',
    categories: ['engineering', 'frontend-ui', 'architecture'],
    summary: 'Anthropic 官方开源 Agent Skills 仓库，涵盖文档处理、前端设计、MCP 开发与技能编写规范。',
  },
  {
    repo: 'mattpocock/skills',
    title: 'Matt Pocock 工程技能集',
    tag: '工程开发',
    categories: ['engineering', 'testing-qa', 'architecture'],
    summary: '面向实战工程开发的 AI 技能库：PRD 拆解、架构规划、TDD 测试驱动开发与代码重构。',
  },
  {
    repo: 'obra/superpowers',
    title: 'Superpowers 开发工作流',
    tag: '工作流框架',
    categories: ['engineering', 'testing-qa', 'rules-prompts'],
    summary: '高赞 Agentic 技能框架，提供头脑风暴、计划编写、子代理协作与代码审查完整闭环。',
  },
  {
    repo: 'affaan-m/ECC',
    title: 'ECC Agent 性能优化系统',
    tag: '工程框架',
    categories: ['engineering', 'agy-plugins', 'testing-qa'],
    summary: 'Agent Harness 性能与记忆优化体系，包含 Skills、Instincts、记忆机制与安全规范。',
  },
  {
    repo: 'nextlevelbuilder/ui-ux-pro-max-skill',
    title: 'UI/UX Pro Max 设计技能',
    tag: '设计前端',
    categories: ['frontend-ui'],
    summary: '为多端前端与网页注入专业 UI/UX 设计系统、配色、字体排版与交互规范智能技能。',
  },
  {
    repo: 'VoltAgent/awesome-design-md',
    title: 'Awesome DESIGN.md 设计库',
    tag: '设计规范',
    categories: ['frontend-ui', 'rules-prompts'],
    summary: '收录各大知名产品品牌设计系统规范文件，放进项目即可让 AI 生成统一风格界面。',
  },
  {
    repo: 'Nutlope/hallmark',
    title: 'Hallmark 反 AI 廉价感设计',
    tag: '设计前端',
    categories: ['frontend-ui'],
    summary: '专注提升前端视觉质感的设计 Skill，告别千篇一律的“AI 模板感”界面。',
  },
  {
    repo: 'addyosmani/agent-skills',
    title: 'Addy Osmani 生产级技能',
    tag: '工程开发',
    categories: ['engineering', 'frontend-ui', 'testing-qa'],
    summary: 'Google Chrome 团队 Addy Osmani 出品的生产级工程技能，覆盖规格编写、性能与代码质量。',
  },
  {
    repo: 'tt-a1i/archify',
    title: 'Archify 交互式架构图',
    tag: '架构图解',
    categories: ['architecture'],
    summary: '把任意想法或代码库自动变成交互式架构图、架构诊断报告与单页解说展示。',
  },
  {
    repo: 'Graphify-Labs/graphify',
    title: 'Graphify 代码知识图谱',
    tag: '架构图解',
    categories: ['architecture', 'research-data'],
    summary: '将代码库、文档、SQL Schema 与 PDF 转成可查询的知识图谱，辅助复杂项目理解。',
  },
  {
    repo: 'garrytan/gstack',
    title: 'GStack 工程质量与审查栈',
    tag: '测试审查',
    categories: ['testing-qa', 'engineering'],
    summary: '为 Agent 编写的代码提供 Review、QA 验收、高危命令防护与 PR 交付工作流。',
  },
  {
    repo: 'google-labs-code/stitch-skills',
    title: 'Google Stitch 官方技能库',
    tag: '官方规范',
    categories: ['frontend-ui', 'agy-plugins'],
    summary: 'Google Labs 官方发布的 Agent Skills 库，适合结合 Stitch MCP 快速搭建高质量界面。',
  },
  {
    repo: 'wshobson/agents',
    title: 'Wshobson 全能插件与技能库',
    tag: '插件合集',
    categories: ['agy-plugins', 'engineering', 'backend-devops'],
    summary: '兼容 Antigravity、Claude Code、Codex 与 Cursor 的大型插件、子代理与技能合集。',
  },
  {
    repo: 'INK-Q/agy-fast',
    title: 'AGY Fast 加速插件',
    tag: 'AGY 插件',
    categories: ['agy-plugins'],
    summary: '专为 Google Antigravity 打造的轻量非侵入式 MCP 加速插件，优化首轮响应与工具调用延迟。',
  },
  {
    repo: 'mksglu/context-mode',
    title: 'Context Mode 上下文隔离插件',
    tag: 'AGY 插件',
    categories: ['agy-plugins', 'engineering'],
    summary: '沙箱化隔离工具输出，减少无效日志占满编程 Agent 上下文窗口。',
  },
  {
    repo: 'samber/cc-skills-golang',
    title: 'Golang 工程技能集',
    tag: '后端开发',
    categories: ['backend-devops', 'engineering'],
    summary: '专为 Go 语言开发打造的一组 Agent Skills，涵盖并发、测试与工程最佳实践。',
  },
  {
    repo: 'mvanhorn/last30days-skill',
    title: 'Last30Days 全网热点调研',
    tag: '调研搜索',
    categories: ['research-data'],
    summary: '跨 Reddit、X、YouTube、TikTok、HN 等 15+ 平台深挖近 30 天真实讨论的调研技能。',
  },
  {
    repo: 'K-Dense-AI/scientific-agent-skills',
    title: 'Scientific 科研技能库',
    tag: '科研分析',
    categories: ['research-data'],
    summary: '让 AI Agent 化身科研助手，覆盖文献检索、实验分析与科学计算工作流。',
  },
  {
    repo: 'Imbad0202/academic-research-skills',
    title: 'Academic 学术写作与评审',
    tag: '科研写作',
    categories: ['research-data', 'architecture'],
    summary: '覆盖学术调研、论文撰写、同行评审、修改与定稿的完整学术研究技能链。',
  },
  {
    repo: 'coreyhaines31/marketingskills',
    title: 'Marketing 增长与营销技能',
    tag: '增长运营',
    categories: ['research-data'],
    summary: '覆盖 CRO 转化优化、文案撰写、SEO、数据分析与增长实验的 Agent Skills。',
  },
  {
    repo: 'sickn33/agentic-awesome-skills',
    title: 'Agentic Awesome Skills',
    tag: '精选合集',
    categories: ['engineering', 'testing-qa', 'backend-devops', 'frontend-ui'],
    summary: '覆盖开发、测试、自动化与效率场景的超大规模可复用 AI Agent Skills 百科仓库。',
  },
  {
    repo: 'ComposioHQ/awesome-claude-skills',
    title: 'Awesome Claude Skills',
    tag: '精选合集',
    categories: ['research-data', 'engineering'],
    summary: '社区高赞筛选的实用 Agent Skills 合集，包含大量工作流自动化与第三方工具集成技能。',
  },
  {
    repo: 'multica-ai/andrej-karpathy-skills',
    title: 'Karpathy 编程行为规范',
    tag: '编程规范',
    categories: ['rules-prompts', 'engineering'],
    summary: '提炼自 Andrej Karpathy 工程经验的 AI 编程约束规范，减少幻觉与过度重构。',
  },
  {
    repo: 'Nanako0129/sepia',
    title: 'Sepia 去 AI 味写作技能',
    tag: '写作规范',
    categories: ['rules-prompts'],
    summary: '帮助 Agent 写出更自然、无常见 AI 腔调的高可读性中英文内容。',
  },
];

const searchCache = new Map();

function isValidRepoSlug(repo) {
  return /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(String(repo || '').trim());
}

export function parseRepoInput(raw) {
  const s = String(raw || '').trim();
  const m = /(?:https?:\/\/github\.com\/)?([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+?)(?:\.git|\/.*)?$/i.exec(s);
  if (m && isValidRepoSlug(m[1])) return m[1];
  return '';
}

function decodeHtmlMinimal(str) {
  return String(str || '')
    .replace(/<\/?em>/gi, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

async function fetchGithubJson(url) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 12000);
  try {
    const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
    const headers = {
      'User-Agent': 'AGY-Customization-Studio/1.0',
      Accept: 'application/vnd.github+json',
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(url, { headers, signal: ac.signal });
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {}
    if (!res.ok) {
      const msg = json?.message || `GitHub HTTP ${res.status}`;
      throw new Error(msg);
    }
    return json;
  } finally {
    clearTimeout(timer);
  }
}

async function searchGithubWebFallback(searchTerm) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 12000);
  try {
    const url = `https://github.com/search?q=${encodeURIComponent(searchTerm)}&type=repositories&s=stars&o=desc`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Accept: 'application/json',
      },
      signal: ac.signal,
    });
    if (!res.ok) throw new Error(`GitHub Web HTTP ${res.status}`);
    const data = await res.json();
    const results = data?.payload?.blackbirdSearchRoute?.results || [];
    return results
      .map(it => {
        const r = it?.repo?.repository;
        if (!r?.owner_login || !r?.name) return null;
        const full = `${r.owner_login}/${r.name}`;
        return {
          repo: full,
          title: r.name,
          tag: it.language || it.topics?.[0] || 'GitHub',
          kind: 'repo',
          stars: typeof it.followers === 'number' ? it.followers : undefined,
          summary: decodeHtmlMinimal(it.hl_trunc_description || '无仓库描述'),
          url: `https://github.com/${full}`,
          updatedAt: r.updated_at || '',
        };
      })
      .filter(Boolean);
  } finally {
    clearTimeout(timer);
  }
}

export async function searchGithubRepos({ query = '', preset = '' } = {}) {
  const rawQ = String(query || '').trim();
  const directSlug = parseRepoInput(rawQ);
  if (directSlug && (rawQ.includes('/') || rawQ.toLowerCase().includes('github.com'))) {
    try {
      const info = await fetchGithubJson(`https://api.github.com/repos/${directSlug}`);
      return {
        mode: 'direct',
        items: [
          {
            repo: info.full_name,
            title: info.name,
            tag: info.language || 'GitHub',
            kind: 'repo',
            stars: info.stargazers_count || 0,
            summary: info.description || '无描述',
            url: info.html_url,
            updatedAt: info.updated_at,
          },
        ],
      };
    } catch {
      return {
        mode: 'direct',
        items: [
          {
            repo: directSlug,
            title: directSlug.split('/')[1],
            tag: 'GitHub',
            kind: 'repo',
            summary: '点击下方「解析并安装」直接克隆仓库并扫描内部 SKILL.md 与插件清单',
            url: `https://github.com/${directSlug}`,
          },
        ],
      };
    }
  }

  let searchTerm = '';
  const presetMeta = DISCOVER_CATEGORIES.find(c => c.id === preset);
  if (rawQ) {
    searchTerm = `${rawQ} (skill OR skills OR antigravity OR plugin) in:name,description,topics`;
  } else if (presetMeta?.query) {
    searchTerm = `${presetMeta.query} in:name,description,topics`;
  } else {
    searchTerm = 'agent skills SKILL.md OR antigravity in:name,description,topics';
  }

  const cacheKey = searchTerm;
  const cached = searchCache.get(cacheKey);
  if (cached && Date.now() - cached.at < 5 * 60_000) {
    return { mode: 'live', cached: true, items: cached.items };
  }

  let items = [];
  try {
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(searchTerm)}&sort=stars&order=desc&per_page=15`;
    const data = await fetchGithubJson(url);
    items = (data?.items || []).map(it => ({
      repo: it.full_name,
      title: it.name,
      tag: it.language || (it.topics?.[0] || 'GitHub'),
      kind: 'repo',
      stars: it.stargazers_count || 0,
      summary: it.description || '无仓库描述',
      url: it.html_url,
      updatedAt: it.updated_at,
    }));
  } catch {
    // Fallback to GitHub web search JSON when REST API unauthenticated quota is exhausted
    items = await searchGithubWebFallback(searchTerm.replace(/\s+in:name,description,topics/g, ''));
  }

  searchCache.set(cacheKey, { at: Date.now(), items });
  return { mode: 'live', cached: false, items };
}

function clearReadOnlyRecursive(target) {
  if (!existsSync(target)) return;
  try {
    const st = statSync(target);
    if (st.isDirectory()) {
      try { chmodSync(target, 0o777); } catch {}
      for (const entry of readdirSync(target, { withFileTypes: true })) {
        clearReadOnlyRecursive(join(target, entry.name));
      }
    } else {
      try { chmodSync(target, 0o666); } catch {}
    }
  } catch {}
}

function safeRmSync(target) {
  if (!target || !existsSync(target)) return;
  try {
    rmSync(target, { recursive: true, force: true, maxRetries: 3, retryDelay: 80 });
  } catch {
    try {
      clearReadOnlyRecursive(target);
      rmSync(target, { recursive: true, force: true, maxRetries: 3, retryDelay: 80 });
    } catch {}
  }
}

async function ensureClonedRepo(repo, forceRefresh = false) {
  if (!isValidRepoSlug(repo)) {
    throw new Error('仓库格式无效，应为 owner/repo（例如 anthropics/skills）');
  }
  mkdirSync(CACHE_ROOT, { recursive: true });
  const cacheDir = join(CACHE_ROOT, repo.replace('/', '__'));
  const gitMarker = join(cacheDir, '.git');

  let needClone = !existsSync(gitMarker);
  let needRefresh = forceRefresh;
  if (!needClone && !needRefresh) {
    try {
      const ageMs = Date.now() - statSync(gitMarker).mtimeMs;
      if (ageMs > 15 * 60_000) needRefresh = true;
    } catch {
      needClone = true;
    }
  }

  // Try fast in-place update when cache already exists (avoids Windows .git pack EPERM)
  if (!needClone && needRefresh) {
    try {
      await execFileAsync('git', ['-C', cacheDir, 'fetch', '--depth', '1', 'origin'], {
        timeout: 45_000,
        windowsHide: true,
      });
      await execFileAsync('git', ['-C', cacheDir, 'reset', '--hard', 'FETCH_HEAD'], {
        timeout: 20_000,
        windowsHide: true,
      });
      return cacheDir;
    } catch {
      needClone = true;
    }
  }

  if (needClone) {
    const tempDir = cacheDir + '_tmp_' + Date.now();
    try {
      await execFileAsync(
        'git',
        ['clone', '--depth', '1', '--single-branch', `https://github.com/${repo}.git`, tempDir],
        { timeout: 60_000, windowsHide: true },
      );
      safeRmSync(cacheDir);
      try {
        renameSync(tempDir, cacheDir);
      } catch {
        cpSync(tempDir, cacheDir, { recursive: true });
      }
    } catch (err) {
      if (!existsSync(gitMarker)) {
        throw new Error(`拉取 GitHub 仓库失败：${err?.stderr || err?.message || err}`);
      }
    } finally {
      safeRmSync(tempDir);
    }
  }
  return cacheDir;
}

function walkRepo(rootDir) {
  const skills = [];
  const plugins = [];
  const rules = [];
  const skipDirs = new Set(['.git', 'node_modules', '.venv', 'dist', 'build']);

  function countFiles(dir) {
    let n = 0;
    try {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        if (e.name === '.git' || e.name === 'node_modules') continue;
        const p = join(dir, e.name);
        if (e.isDirectory()) n += countFiles(p);
        else n++;
      }
    } catch {}
    return n;
  }

  function visit(dir, depth = 0) {
    if (depth > 6) return;
    let entries = [];
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }

    const fileNames = new Set(entries.filter(e => e.isFile()).map(e => e.name));
    const relDir = relative(rootDir, dir).replace(/\\/g, '/') || '.';

    if (fileNames.has('SKILL.md')) {
      const mdPath = join(dir, 'SKILL.md');
      const raw = readFileSync(mdPath, 'utf8');
      const { meta, body } = parseFrontmatter(raw);
      const fallbackSlug = relDir === '.' ? basename(rootDir) : basename(dir);
      const slug = String(meta.name || fallbackSlug)
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'skill';
      skills.push({
        relDir,
        slug,
        name: meta.name || fallbackSlug,
        description: meta.description || '',
        body: body.slice(0, 6000),
        filesCount: countFiles(dir),
      });
    }

    if (fileNames.has('plugin.json')) {
      try {
        const m = JSON.parse(readFileSync(join(dir, 'plugin.json'), 'utf8'));
        plugins.push({
          relDir,
          name: m.name || basename(dir),
          displayName: m.displayName || m.name || basename(dir),
          description: m.description || '',
          version: m.version || '',
        });
      } catch {}
    }

    for (const e of entries) {
      if (e.isFile()) {
        const low = e.name.toLowerCase();
        const isRuleFile =
          (relDir === '.' && ['agents.md', 'gemini.md', 'claude.md'].includes(low)) ||
          (relDir.split('/').includes('rules') && low.endsWith('.md'));
        if (isRuleFile) {
          rules.push({
            relPath: (relDir === '.' ? e.name : `${relDir}/${e.name}`).replace(/\\/g, '/'),
            name: e.name,
            content: readFileSync(join(dir, e.name), 'utf8').slice(0, 6000),
          });
        }
      } else if (e.isDirectory()) {
        if (e.name === '.antigravity-plugin' || e.name === '.claude-plugin') {
          const pj = join(dir, e.name, 'plugin.json');
          if (existsSync(pj)) {
            try {
              const m = JSON.parse(readFileSync(pj, 'utf8'));
              plugins.push({
                relDir: relDir === '.' ? '.' : relDir,
                manifestSubdir: e.name,
                name: m.name || basename(rootDir),
                displayName: m.displayName || m.name || basename(rootDir),
                description: m.description || '',
                version: m.version || '',
              });
            } catch {}
          }
          continue;
        }
        if (!skipDirs.has(e.name)) {
          visit(join(dir, e.name), depth + 1);
        }
      }
    }
  }

  visit(rootDir, 0);
  return { skills, plugins, rules };
}

export async function inspectGithubRepo({ repo, forceRefresh = false } = {}) {
  const cleanRepo = parseRepoInput(repo) || String(repo || '').trim();
  const localRepoDir = await ensureClonedRepo(cleanRepo, Boolean(forceRefresh));
  const { skills, plugins, rules } = walkRepo(localRepoDir);

  let readme = '';
  for (const name of ['README.zh-CN.md', 'README_CN.md', 'README.md']) {
    const p = join(localRepoDir, name);
    if (existsSync(p)) {
      readme = readFileSync(p, 'utf8').slice(0, 4000);
      break;
    }
  }

  const globalSkillsDir = join(CONFIG_DIR, 'skills');
  const globalPluginsDir = join(CONFIG_DIR, 'plugins');

  const repoSlug = cleanRepo.split('/')[1].toLowerCase().replace(/[^a-z0-9-_]+/g, '-');
  return {
    repo: cleanRepo,
    url: `https://github.com/${cleanRepo}`,
    readme,
    hasRootPlugin: plugins.some(p => p.relDir === '.'),
    pluginInstalled: existsSync(join(globalPluginsDir, repoSlug)),
    suggestedPluginSlug: repoSlug,
    skills: skills.map(s => ({
      ...s,
      installedGlobal: existsSync(join(globalSkillsDir, s.slug, 'SKILL.md')),
    })),
    plugins,
    rules,
  };
}

function copyFilteredDir(srcDir, dstDir) {
  mkdirSync(dstDir, { recursive: true });
  cpSync(srcDir, dstDir, {
    recursive: true,
    force: true,
    filter: src => {
      const base = basename(src);
      return base !== '.git' && base !== 'node_modules';
    },
  });
}

export async function installFromGithubRepo({
  repo,
  mode = 'skills',
  skillRelDirs = [],
  ruleRelPaths = [],
  scope = 'global',
  workspaceDir = '',
  pluginSlug = '',
  overwrite = true,
} = {}) {
  const cleanRepo = parseRepoInput(repo) || String(repo || '').trim();
  const localRepoDir = await ensureClonedRepo(cleanRepo, false);
  const { skills, plugins } = walkRepo(localRepoDir);
  const installed = [];

  if (mode === 'skills') {
    const chosen = skills.filter(s => skillRelDirs.includes(s.relDir));
    if (!chosen.length) throw new Error('请至少选择一个要安装的 Skill');

    const baseSkillsRoot =
      scope === 'workspace'
        ? join(resolve(workspaceDir), '.agents', 'skills')
        : join(CONFIG_DIR, 'skills');
    if (scope === 'workspace' && (!workspaceDir || !existsSync(workspaceDir))) {
      throw new Error('请选择有效的工作区目录');
    }

    for (const sk of chosen) {
      const srcDir = sk.relDir === '.' ? localRepoDir : join(localRepoDir, sk.relDir);
      const dstDir = join(baseSkillsRoot, sk.slug);
      if (existsSync(dstDir) && !overwrite) continue;
      copyFilteredDir(srcDir, dstDir);
      installed.push({ kind: 'skill', name: sk.name, path: dstDir });
    }
    return { installed };
  }

  if (mode === 'rules') {
    if (!ruleRelPaths.length) throw new Error('请至少选择一个要安装的规则文件');
    const baseRulesRoot =
      scope === 'workspace'
        ? join(resolve(workspaceDir), '.agents', 'rules')
        : join(CONFIG_DIR, 'rules');
    if (scope === 'workspace' && (!workspaceDir || !existsSync(workspaceDir))) {
      throw new Error('请选择有效的工作区目录');
    }
    mkdirSync(baseRulesRoot, { recursive: true });
    const repoPrefix = cleanRepo.split('/')[1].toLowerCase().replace(/[^a-z0-9-_]+/g, '-');
    for (const rel of ruleRelPaths) {
      const srcFile = resolve(localRepoDir, rel);
      if (!srcFile.startsWith(resolve(localRepoDir)) || !existsSync(srcFile)) continue;
      const base = basename(rel);
      const targetName = ['agents.md', 'gemini.md', 'claude.md'].includes(base.toLowerCase())
        ? `${repoPrefix}-${base.toLowerCase()}`
        : base;
      const dstFile = join(baseRulesRoot, targetName);
      cpSync(srcFile, dstFile, { force: true });
      installed.push({ kind: 'rule', name: targetName, path: dstFile });
    }
    return { installed };
  }

  if (mode === 'plugin') {
    const targetSlug = (pluginSlug || cleanRepo.split('/')[1])
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (!targetSlug) throw new Error('插件目录名无效');
    if (targetSlug === 'agy-customization-studio') {
      throw new Error('不能覆盖当前运行中的管家插件');
    }

    const dstPluginDir = join(CONFIG_DIR, 'plugins', targetSlug);
    if (existsSync(dstPluginDir) && !overwrite) {
      throw new Error(`插件目录已存在：${targetSlug}`);
    }

    const rootPlugin = plugins.find(p => p.relDir === '.');
    if (rootPlugin && !skillRelDirs.length) {
      // Native plugin repository: copy full repo
      copyFilteredDir(localRepoDir, dstPluginDir);
      // Stage hidden .antigravity-plugin/.claude-plugin manifest if root plugin.json doesn't exist
      if (rootPlugin.manifestSubdir && !existsSync(join(dstPluginDir, 'plugin.json'))) {
        const subManifest = join(dstPluginDir, rootPlugin.manifestSubdir, 'plugin.json');
        if (existsSync(subManifest)) cpSync(subManifest, join(dstPluginDir, 'plugin.json'));
      }
      const hiddenHooks = join(dstPluginDir, 'hooks', 'hooks.json');
      if (existsSync(hiddenHooks) && !existsSync(join(dstPluginDir, 'hooks.json'))) {
        cpSync(hiddenHooks, join(dstPluginDir, 'hooks.json'));
      }
      installed.push({ kind: 'plugin', name: rootPlugin.displayName || targetSlug, path: dstPluginDir });
      return { installed };
    }

    // Package selected skills into a clean native Antigravity plugin
    const chosen = skillRelDirs.length ? skills.filter(s => skillRelDirs.includes(s.relDir)) : skills;
    if (!chosen.length) {
      throw new Error('该仓库中未发现标准 plugin.json 或 SKILL.md，无法自动打包安装');
    }
    mkdirSync(join(dstPluginDir, 'skills'), { recursive: true });
    mkdirSync(join(dstPluginDir, 'assets'), { recursive: true });
    const manifest = {
      name: targetSlug,
      displayName: targetSlug,
      version: '1.0.0',
      description: `从 GitHub (${cleanRepo}) 安装的技能插件包（含 ${chosen.length} 个 Skill）`,
      repository: `https://github.com/${cleanRepo}`,
      logo: 'assets/logo.svg',
      suggestedPrompts: chosen.slice(0, 3).map(s => `/${s.slug} 使用 ${s.name}`),
    };
    writeFileSync(join(dstPluginDir, 'plugin.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  <rect x="14" y="14" width="100" height="100" rx="24" fill="#0EA5E9"/>
  <path d="M44 66L58 80L86 48" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>\n`;
    writeFileSync(join(dstPluginDir, 'assets', 'logo.svg'), logoSvg, 'utf8');

    for (const sk of chosen) {
      const srcDir = sk.relDir === '.' ? localRepoDir : join(localRepoDir, sk.relDir);
      copyFilteredDir(srcDir, join(dstPluginDir, 'skills', sk.slug));
    }
    installed.push({ kind: 'plugin', name: targetSlug, path: dstPluginDir });
    return { installed };
  }

  throw new Error(`未知安装模式: ${mode}`);
}
