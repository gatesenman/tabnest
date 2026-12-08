# TabNest 頁籤巢

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

TabNest 頁籤巢 — 瀏覽器標籤頁快照與漸進整理

**1.4.2** · 瀏覽器標籤頁快照與漸進整理工具：把一大堆標籤收成可管理的快照，再逐步清理、對賬和自動組織。

*主介面（淺色） / Main window, light theme*

*主介面（深色） / Main window, dark theme*

*總覽 / Overview*

*自動整理 / Auto-organize*

- 爲當前瀏覽器標籤建立快照，便於稍後回顧和清理。
- 漸進整理與對賬（reconcile），避免一次性關掉所有標籤。
- 自動組織能力；支持淺色 / 深色主題。
- Electron + Vite + TypeScript 桌面應用。

- Electron + electron-vite
- TypeScript
- Vitest

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm run dev
npm test
npm run build
```

- [淺色](docs/screenshots/main-light.png)
- [深色](docs/screenshots/main-dark.png)
- [docs/DESIGN.md](docs/DESIGN.md)
- [docs/PRD-v1.3.md](docs/PRD-v1.3.md)
- [數量對賬](docs/screenshots/reconcile.png)
- [概覽](docs/screenshots/overview.png)
- [智能整理](docs/screenshots/autoorg.png)
- [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)
- [更新日誌](CHANGELOG.md)
- [開發說明](docs/DEVELOPMENT.md)

歡迎通過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下報告。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

`package.json` 聲明爲 MIT。根目錄現已提供 [LICENSE](LICENSE) 檔案（MIT）。

## 介面截圖

![主介面（淺色）](docs/screenshots/main-light.png)

*主介面（淺色）*

![主介面（深色）](docs/screenshots/main-dark.png)

*主介面（深色）*

![總覽](docs/screenshots/overview.png)

*總覽*

![自動整理](docs/screenshots/autoorg.png)

*自動整理*

## 功能特色

- 爲當前瀏覽器標籤建立快照，便於稍後回顧和清理。
- 漸進整理與對賬（reconcile），避免一次性關掉所有標籤。
- 自動組織能力；支持淺色 / 深色主題。
- Electron + Vite + TypeScript 桌面應用。

## 執行環境

- Electron + electron-vite
- TypeScript
- Vitest

## 安裝

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm run dev
npm test
npm run build
```

## 技術棧

- Electron + electron-vite
- TypeScript
- Vitest

## 相關文件

- [更新日誌](CHANGELOG.md)

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/tabnest/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

