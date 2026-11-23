# TabNest 页签巢

**1.4.2** · 浏览器标签页快照与渐进整理工具：把一大堆标签收成可管理的快照，再逐步清理、对账和自动组织。

## 下载

当前 GitHub 上**没有**已发布的 Windows / macOS / Linux 安装包（无 Release）。打包脚本为 `npm run dist:win`（期望产物名 `TabNest-1.4.2-win-x64.exe`，见 `electron-builder.yml`）。本轮因磁盘空间不足（约 3.7G 可用），未交叉打包，也未触发 `v*` 标签上的多平台 Release 工作流。

请从源码运行，或由维护者在有足够磁盘 / CI 的环境打包后发布。

## 界面截图

以下为仓库已有真实产品界面（中文 UI），不是生成图。

![主界面（浅色）](docs/screenshots/main-light.png)

*主界面（浅色） / Main window, light theme*

![主界面（深色）](docs/screenshots/main-dark.png)

*主界面（深色） / Main window, dark theme*

![总览](docs/screenshots/overview.png)

*总览 / Overview*

![自动整理](docs/screenshots/autoorg.png)

*自动整理 / Auto-organize*

## 功能特性

- 为当前浏览器标签建立快照，便于稍后回顾和清理。
- 渐进整理与对账（reconcile），避免一次性关掉所有标签。
- 自动组织能力；支持浅色 / 深色主题。
- Electron + Vite + TypeScript 桌面应用。

## 技术栈

- Electron + electron-vite
- TypeScript
- Vitest

## 从源码运行

源码在仓库根目录。仓库当前没有已发布安装包（见上方「下载」）。

```bash
npm install
npm run dev
npm test
npm run build
```
## 文档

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


## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 许可证

`package.json` 声明为 MIT。仓库根目录未附带 LICENSE 文件。

---

## English

# TabNest

**1.4.2** · Browser tab snapshot and gradual-cleanup tool: capture a pile of tabs as manageable snapshots, then clean, reconcile, and auto-organize them.

## Download

There is **no** published Windows / macOS / Linux installer on GitHub Releases yet. Packaging: `npm run dist:win` (expected artifact `TabNest-1.4.2-win-x64.exe` per `electron-builder.yml`). This pass did not build installers (about 3.7G free disk) and did not push a `v*` tag that would start the multi-OS release workflow.

Run from source, or have a maintainer package and publish when disk/CI allow.

## Screenshots

The images below are existing real product UI captures already in the repository (Chinese UI). They are not generated artwork.

![Main window, light theme](docs/screenshots/main-light.png)

*主界面（浅色） / Main window, light theme*

![Main window, dark theme](docs/screenshots/main-dark.png)

*主界面（深色） / Main window, dark theme*

![Overview](docs/screenshots/overview.png)

*总览 / Overview*

![Auto-organize](docs/screenshots/autoorg.png)

*自动整理 / Auto-organize*

## Features

- Snapshot open browser tabs so you can review and clean them later.
- Gradual cleanup and reconcile flows, instead of closing everything at once.
- Auto-organize, with light and dark themes.
- Electron + Vite + TypeScript desktop app.

## Tech stack

- Electron + electron-vite
- TypeScript
- Vitest

## Getting started

Source is at the repository root. There is no published installer yet (see Download above).

```bash
npm install
npm run dev
npm test
npm run build
```
## Documentation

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


## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report vulnerabilities privately via [SECURITY.md](SECURITY.md). This project follows [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

`package.json` declares MIT. There is no LICENSE file at the repository root.
