# TabNest

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

ブラウザタブのスナップショットと段階的整理のデスクトップツール

**1.4.2** · ブラウザタブのスナップショットと段階的な掃除ツール：大量のタブを扱いやすいスナップショットとして取り込み、それから掃除、突き合わせ、自動整理します。

*主画面（ライト） / Main window, light theme*

*主画面（ダーク） / Main window, dark theme*

*総覧 / Overview*

*自動整理 / Auto-organize*

- 開いているブラウザタブをスナップショットし、あとで見直しと掃除ができます。
- 一度にすべて閉じるのではなく、段階的な掃除と突き合わせの流れです。
- 自動整理。ライトとダークのテーマがあります。
- Electron + Vite + TypeScript のデスクトップアプリ。

- Electron + electron-vite
- TypeScript
- Vitest

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm run dev
npm test
npm run build
```

## スクリーンショット

![主ウィンドウ、ライトテーマ](docs/screenshots/main-light.png)

*主ウィンドウ、ライトテーマ*

![主ウィンドウ、ダークテーマ](docs/screenshots/main-dark.png)

*主ウィンドウ、ダークテーマ*

![概要](docs/screenshots/overview.png)

*概要*

![自動整理](docs/screenshots/autoorg.png)

*自動整理*

## 機能

- 開いているブラウザタブをスナップショットし、あとで見直し・整理できます。
- 一度にすべてを閉じるのではなく、段階的な整理と突き合わせの流れ。
- 自動整理。ライトとダークのテーマに対応。
- Electron + Vite + TypeScript のデスクトップアプリ。

## 動作環境

- Electron + electron-vite
- TypeScript
- Vitest

## インストール

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm run dev
npm test
npm run build
```

## 技術スタック

- Electron + electron-vite
- TypeScript
- Vitest

## 関連ドキュメント

- [変更履歴](CHANGELOG.md)

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

