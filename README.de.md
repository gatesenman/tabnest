# TabNest

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Desktop-Werkzeug für Browser-Tab-Momentaufnahmen und schrittweise Bereinigung

**1.4.2** · Werkzeug für Browser-Tab-Schnappschüsse und schrittweise Bereinigung: erfassen Sie einen Stapel Tabs als handhabbare Schnappschüsse, dann bereinigen, abgleichen und automatisch organisieren Sie sie.

*Hauptfenster, helles Thema / Main window, light theme*

*Hauptfenster, dunkles Thema / Main window, dark theme*

*Übersicht / Overview*

*Automatisches Organisieren / Auto-organize*

- Erfassen Sie geöffnete Browser-Tabs als Schnappschüsse, um sie später zu prüfen und zu bereinigen.
- Schrittweise Bereinigungs- und Abgleichsabläufe, statt alles auf einmal zu schließen.
- Automatisches Organisieren, mit hellen und dunklen Themen.
- Desktop-App aus Electron + Vite + TypeScript.

- Electron + electron-vite
- TypeScript
- Vitest

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm run dev
npm test
npm run build
```

## Screenshots

![Hauptfenster, helles Thema](docs/screenshots/main-light.png)

*Hauptfenster, helles Thema*

![Hauptfenster, dunkles Thema](docs/screenshots/main-dark.png)

*Hauptfenster, dunkles Thema*

![Übersicht](docs/screenshots/overview.png)

*Übersicht*

![Automatisches Ordnen](docs/screenshots/autoorg.png)

*Automatisches Ordnen*

## Funktionen

- Erstellen Sie Momentaufnahmen offener Browser-Tabs, um sie später zu prüfen und aufzuräumen.
- Schrittweise Bereinigungs- und Abgleichsabläufe, statt alles auf einmal zu schließen.
- Automatisches Ordnen, mit hellen und dunklen Themen.
- Electron- + Vite- + TypeScript-Desktop-App.

## Voraussetzungen

- Electron + electron-vite
- TypeScript
- Vitest

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm run dev
npm test
npm run build
```

## Technik

- Electron + electron-vite
- TypeScript
- Vitest

## Dokumentation

- [Änderungsprotokoll](CHANGELOG.md)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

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

