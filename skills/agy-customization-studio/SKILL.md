---
name: agy-customization-studio
description: 打开“AGY 技能与插件管家”可视化侧边栏面板，浏览、搜索、创建、编辑或删除本地与工作区 Skills、Rules、MCP 配置，并总览所有已安装插件。当用户提到可视化管理技能、管理插件面板、Customization Studio 或打开技能管家时触发。
---

# AGY 技能与插件管家 (Customization Studio)

当用户需要可视化管理 Antigravity 的 **Skills、Plugins、Rules、MCP Servers** 或要求打开管理面板时：

1. 直接在回复中提供侧边栏快捷入口胶囊链接（仅当该插件处于启用状态时）：
   `[技能与插件管家](sidecar://agy-customization-studio/customization_hub/)`
2. 如果用户希望启用、禁用或卸载某个已安装插件，可同时提供该插件在官方 Customizations 页面的跳转链接 `[<plugin-name>](customization://<dir>)`（切勿直接手动修改 `~/.gemini/config/config.json`）。
3. 如果用户想在对话中直接新建 Skill / Rule / 插件或配置 MCP，可结合面板提示直接在对应目录操作。
