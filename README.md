# TabNest

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Browser tab snapshot and gradual-cleanup desktop tool

**1.4.2** · Browser tab snapshot and gradual-cleanup tool: capture a pile of tabs as manageable snapshots, then clean, reconcile, and auto-organize them.

*主界面（浅色） / Main window, light theme*

*主界面（深色） / Main window, dark theme*

*总览 / Overview*

*自动整理 / Auto-organize*

- Snapshot open browser tabs so you can review and clean them later.
- Gradual cleanup and reconcile flows, instead of closing everything at once.
- Auto-organize, with light and dark themes.
- Electron + Vite + TypeScript desktop app.

- Electron + electron-vite
- TypeScript
- Vitest

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm run dev
npm test
npm run build
```

## Screenshots

![Main window, light theme](docs/screenshots/main-light.png)

*Main window, light theme*

![Main window, dark theme](docs/screenshots/main-dark.png)

*Main window, dark theme*

![Overview](docs/screenshots/overview.png)

*Overview*

![Auto-organize](docs/screenshots/autoorg.png)

*Auto-organize*

## Features

- Snapshot open browser tabs so you can review and clean them later.
- Gradual cleanup and reconcile flows, instead of closing everything at once.
- Auto-organize, with light and dark themes.
- Electron + Vite + TypeScript desktop app.

## Requirements

- Electron + electron-vite
- TypeScript
- Vitest

## Installation

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm run dev
npm test
npm run build
```

## Tech stack

- Electron + electron-vite
- TypeScript
- Vitest

## Documentation

- [Changelog](CHANGELOG.md)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/tabnest/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

