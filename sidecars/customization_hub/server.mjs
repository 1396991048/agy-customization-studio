import { watch } from 'node:fs';
import http from 'node:http';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CURATED_REPOS,
  DISCOVER_CATEGORIES,
  inspectGithubRepo,
  installFromGithubRepo,
  searchGithubRepos,
} from './github_hub.mjs';
import {
  addWorkspace,
  createPlugin,
  deleteMcpServer,
  deletePlugin,
  deleteRule,
  deleteSkill,
  removeWorkspace,
  revealInExplorer,
  saveMcpServer,
  saveRawMcpJson,
  saveRule,
  saveSkill,
  scanAll,
  toggleMcpServer,
} from './store.mjs';
import { createHtml, createScript } from './ui.mjs';

function installEpipeGuard() {
  const ignoreEpipe = err => {
    if (err?.code !== 'EPIPE') throw err;
  };
  process.stdout?.on?.('error', ignoreEpipe);
  process.stderr?.on?.('error', ignoreEpipe);
}

const POST_HANDLERS = {
  '/api/state': async data => ({ ok: true, data: await scanAll(data?.hostWorkspaceUris || []) }),
  '/api/reveal': data => {
    revealInExplorer(data?.path);
    return { ok: true };
  },
  '/api/workspace/add': data => ({ ok: true, workspaces: addWorkspace(data?.path) }),
  '/api/workspace/remove': data => ({ ok: true, workspaces: removeWorkspace(data?.path) }),
  '/api/skill/save': data => ({ ok: true, path: saveSkill(data || {}) }),
  '/api/skill/delete': data => ({ ok: true, deleted: deleteSkill(data || {}) }),
  '/api/rule/save': data => ({ ok: true, path: saveRule(data || {}) }),
  '/api/rule/delete': data => ({ ok: true, deleted: deleteRule(data || {}) }),
  '/api/plugin/create': data => ({ ok: true, path: createPlugin(data || {}) }),
  '/api/plugin/delete': data => ({ ok: true, deleted: deletePlugin(data || {}) }),
  '/api/mcp/save': data => ({ ok: true, saved: saveMcpServer(data || {}) }),
  '/api/mcp/toggle': data => ({ ok: true, toggled: toggleMcpServer(data || {}) }),
  '/api/mcp/delete': data => ({ ok: true, deleted: deleteMcpServer(data || {}) }),
  '/api/mcp/raw': data => ({ ok: true, saved: saveRawMcpJson(data || {}) }),
  '/api/github/curated': () => ({ ok: true, items: CURATED_REPOS, categories: DISCOVER_CATEGORIES }),
  '/api/github/search': async data => ({ ok: true, ...(await searchGithubRepos(data || {})) }),
  '/api/github/inspect': async data => ({ ok: true, data: await inspectGithubRepo(data || {}) }),
  '/api/github/install': async data => ({ ok: true, ...(await installFromGithubRepo(data || {})) }),
};

async function runHandler(path, data) {
  const fn = POST_HANDLERS[path];
  if (!fn) return { ok: false, error: `Unknown endpoint: ${path}` };
  try {
    return await fn(data);
  } catch (err) {
    return { ok: false, error: err?.message || String(err) };
  }
}

async function main() {
  installEpipeGuard();
  const html = createHtml();
  const script = createScript();

  if (process.env.ANTIGRAVITY_SIDECAR_WEB_PORT && process.env.ANTIGRAVITY_SIDECAR_UI_TOKEN?.trim()) {
    const { SidecarApp } = await import('sidecar_sdk');
    const app = new SidecarApp();

    app.page('/', () => html);
    app.page('/ui.html', () => html);
    app.page('/app.js', () => script);

    for (const path of Object.keys(POST_HANDLERS)) {
      app.api(path, data => runHandler(path, data), 'POST');
    }

    for (const sig of ['SIGTERM', 'SIGINT']) {
      process.once(sig, () => process.exit(0));
    }
    try {
      const selfDir = dirname(fileURLToPath(import.meta.url));
      let reloadTimer = null;
      const watcher = watch(selfDir, (_ev, filename) => {
        if (!filename || !filename.endsWith('.mjs')) return;
        clearTimeout(reloadTimer);
        reloadTimer = setTimeout(() => process.exit(0), 250);
      });
      watcher.unref?.();
    } catch {}
    await app.run();
    return;
  }

  // Standalone fallback for local testing/preview
  const port = Number.parseInt(process.argv[2] || '0', 10) || 0;
  const server = http.createServer(async (req, res) => {
    const urlPath = (req.url || '/').split('?')[0];
    if (req.method === 'GET' && (urlPath === '/' || urlPath === '/ui.html')) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
      return;
    }
    if (req.method === 'GET' && urlPath === '/app.js') {
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
      res.end(script);
      return;
    }
    if (req.method === 'GET' && urlPath === '/preload.js') {
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
      res.end('/* standalone stub */');
      return;
    }
    if (req.method === 'GET' && urlPath === '/favicon.ico') {
      res.writeHead(204);
      res.end();
      return;
    }
    if (req.method === 'POST' && POST_HANDLERS[urlPath]) {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      let body = {};
      try {
        const raw = Buffer.concat(chunks).toString('utf8').trim();
        if (raw) body = JSON.parse(raw);
      } catch {}
      const out = await runHandler(urlPath, body);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(out));
      return;
    }
    res.writeHead(404);
    res.end('Not Found');
  });

  server.listen(port, '127.0.0.1', () => {
    const addr = server.address();
    console.log(`STANDALONE_READY http://127.0.0.1:${addr.port}/`);
  });
}

main().catch(err => {
  console.error('[agy-customization-studio] fatal:', err);
  process.exit(1);
});
