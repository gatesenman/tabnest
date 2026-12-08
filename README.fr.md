# TabNest

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Outil de bureau d'instantanés d'onglets de navigateur et de nettoyage progressif

**1.4.2** · Outil d'instantanés d'onglets de navigateur et de nettoyage progressif : capturez une pile d'onglets sous forme d'instantanés gérables, puis nettoyez-les, réconciliez-les et organisez-les automatiquement.

*Fenêtre principale, thème clair / Main window, light theme*

*Fenêtre principale, thème sombre / Main window, dark theme*

*Vue d'ensemble / Overview*

*Organisation automatique / Auto-organize*

- Faites des instantanés des onglets ouverts du navigateur pour les revoir et les nettoyer plus tard.
- Flux de nettoyage progressif et de réconciliation, au lieu de tout fermer d'un coup.
- Organisation automatique, avec thèmes clair et sombre.
- Application de bureau Electron + Vite + TypeScript.

- Electron + electron-vite
- TypeScript
- Vitest

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm run dev
npm test
npm run build
```

## Captures d'écran

![Fenêtre principale, thème clair](docs/screenshots/main-light.png)

*Fenêtre principale, thème clair*

![Fenêtre principale, thème sombre](docs/screenshots/main-dark.png)

*Fenêtre principale, thème sombre*

![Aperçu](docs/screenshots/overview.png)

*Aperçu*

![Organisation automatique](docs/screenshots/autoorg.png)

*Organisation automatique*

## Fonctionnalités

- Prenez un instantané des onglets ouverts du navigateur pour les revoir et les nettoyer plus tard.
- Flux de nettoyage et de rapprochement progressifs, au lieu de tout fermer d'un coup.
- Organisation automatique, avec des thèmes clair et sombre.
- Application bureau Electron + Vite + TypeScript.

## Prérequis

- Electron + electron-vite
- TypeScript
- Vitest

## Installation

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm run dev
npm test
npm run build
```

## Pile technique

- Electron + electron-vite
- TypeScript
- Vitest

## Documentation

- [Journal des modifications](CHANGELOG.md)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

