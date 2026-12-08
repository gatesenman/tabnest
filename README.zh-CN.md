# TabNest 页签巢

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

TabNest 页签巢 — 浏览器标签页快照与渐进整理

**1.4.2** · 浏览器标签页快照与渐进整理工具：把一大堆标签收成可管理的快照，再逐步清理、对账和自动组织。

*主界面（浅色） / Main window, light theme*

*主界面（深色） / Main window, dark theme*

*总览 / Overview*

*自动整理 / Auto-organize*

- 为当前浏览器标签建立快照，便于稍后回顾和清理。
- 渐进整理与对账（reconcile），避免一次性关掉所有标签。
- 自动组织能力；支持浅色 / 深色主题。
- Electron + Vite + TypeScript 桌面应用。

- Electron + electron-vite
- TypeScript
- Vitest

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm run dev
npm test
npm run build
```

- [浅色](docs/screenshots/main-light.png)
- [深色](docs/screenshots/main-dark.png)
- [docs/DESIGN.md](docs/DESIGN.md)
- [docs/PRD-v1.3.md](docs/PRD-v1.3.md)
- [数量对账](docs/screenshots/reconcile.png)
- [概览](docs/screenshots/overview.png)
- [智能整理](docs/screenshots/autoorg.png)
- [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)
- [更新日志](CHANGELOG.md)
- [开发说明](docs/DEVELOPMENT.md)

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

`package.json` 声明为 MIT。根目录现已提供 [LICENSE](LICENSE) 文件（MIT）。

## 界面截图

![主界面（浅色）](docs/screenshots/main-light.png)

*主界面（浅色）*

![主界面（深色）](docs/screenshots/main-dark.png)

*主界面（深色）*

![总览](docs/screenshots/overview.png)

*总览*

![自动整理](docs/screenshots/autoorg.png)

*自动整理*

## 功能特性

- 为当前浏览器标签建立快照，便于稍后回顾和清理。
- 渐进整理与对账（reconcile），避免一次性关掉所有标签。
- 自动组织能力；支持浅色 / 深色主题。
- Electron + Vite + TypeScript 桌面应用。

## 运行环境

- Electron + electron-vite
- TypeScript
- Vitest

## 安装

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm run dev
npm test
npm run build
```

## 技术栈

- Electron + electron-vite
- TypeScript
- Vitest

## 相关文档

- [更新日志](CHANGELOG.md)

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/tabnest/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/tabnest/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/tabnest/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

