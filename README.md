# AGY 技能与插件管家 (AGY Customization Studio)

一个专为 **Google Antigravity (AGY)** 打造的可视化侧边栏扩展插件，提供开箱即用的本地与工作区 **Skills、Plugins、Rules、MCP Servers** 管理面板，并内置 **GitHub 市场**，支持从 GitHub 发现、预览并一键安装热门 Skills 与插件。

## 功能截图

| 总览与工作区管理 | GitHub 市场（10 分类 + 精选/热榜） |
| :---: | :---: |
| ![总览面板](docs/screenshots/01_overview.png) | ![GitHub 市场](docs/screenshots/02_github_market.png) |

| GitHub 仓库解析与 SKILL.md 预览安装 | Skills 管理与筛选 | 插件组件总览 |
| :---: | :---: | :---: |
| ![仓库解析弹窗](docs/screenshots/03_repo_inspector.png) | ![Skills 管理](docs/screenshots/04_skills_manager.png) | ![插件总览](docs/screenshots/05_plugins_overview.png) |

## 核心功能

- **总览（Overview）**
  - 一览当前已加载的 Skills、Plugins、Rules、MCP Servers 数量。
  - 支持挂载/移除项目工作区目录，自动发现项目内 `.agents/` 定制配置。
  - 提供全局 `~/.gemini/config` 各目录一键定位。
- **GitHub 市场（Discover）**
  - 内置 10 个细分类目（全部精选、GitHub 实时热榜、AGY/MCP 插件、工程与 TDD、UI/前端设计、架构与文档、测试与审查、调研与科研、后端与运维、规范与提示词）及 24 个社区高赞推荐仓库。
  - 支持关键词搜索与粘贴任意 `owner/repo` 或 GitHub URL 直接解析（内置网页检索回退与本地 `git` 浅克隆通道）。
  - 扫描仓库内全部 `SKILL.md`、插件清单（`plugin.json` / `.antigravity-plugin/plugin.json` / `.claude-plugin/plugin.json`）与规则文件，支持安装前预览正文及勾选安装到全局、工作区或打包为独立插件。
- **Skills 管理**
  - 按全局、工作区、插件、内置来源筛选与搜索，支持新建、编辑与删除本地及工作区 `SKILL.md`（内置系统技能只读保护）。
- **插件总览（Plugins）**
  - 查看所有已安装插件的启用状态与内部包含组件，支持生成空白插件脚手架、安全删除用户自建插件，以及复制 `/plugin` 启停指令。
- **规则管理（Rules）**
  - 浏览、新建、编辑与删除本地及工作区 Markdown 规则文件（含 `GEMINI.md` / `AGENTS.md`）。
- **MCP 配置（MCP Servers）**
  - 可视化增删改、启用/停用 `~/.gemini/config/mcp_config.json` 中的 MCP 服务器，并支持带校验与 `.bak` 自动备份的原始 JSON 编辑。

## 安装方式

将本仓库克隆到 Antigravity 全局插件目录即可自动生效：

```bash
git clone https://github.com/1396991048/agy-customization-studio.git ~/.gemini/config/plugins/agy-customization-studio
```

Windows PowerShell：

```powershell
git clone https://github.com/1396991048/agy-customization-studio.git "$env:USERPROFILE\.gemini\config\plugins\agy-customization-studio"
```

安装后在 Antigravity 对话中输入 `/agy-customization-studio`，或打开右侧辅助栏即可使用。

## 目录结构

```text
agy-customization-studio/
├── plugin.json                              # 插件清单
├── README.md                                # 说明文档
├── assets/
│   └── logo.svg                             # 插件图标
├── skills/
│   └── agy-customization-studio/SKILL.md    # 配套触发技能
└── sidecars/
    └── customization_hub/
        ├── sidecar.json                     # Sidecar 辅助栏配置
        ├── server.mjs                       # HTTP / SidecarApp 服务与热重载
        ├── store.mjs                        # 本地与工作区定制扫描及 CRUD 引擎
        ├── github_hub.mjs                   # GitHub 市场检索、浅克隆与安装引擎
        └── ui.mjs                           # 前端可视化界面
```
