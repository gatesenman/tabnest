# TabNest

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Настольный инструмент снимков вкладок браузера и постепенной очистки

**1.4.2** · Средство снимков вкладок браузера и поэтапной очистки: сохраните стопку вкладок как удобные снимки, затем очистите, согласуйте и автоматически упорядочьте их.

*Главное окно, светлая тема / Main window, light theme*

*Главное окно, тёмная тема / Main window, dark theme*

*Обзор / Overview*

*Автоупорядочивание / Auto-organize*

- Делайте снимки открытых вкладок браузера, чтобы позже просмотреть и очистить их.
- Поэтапные потоки очистки и согласования, вместо того чтобы закрывать всё сразу.
- Автоупорядочивание, со светлой и тёмной темами.
- Настольное приложение Electron + Vite + TypeScript.

- Electron + electron-vite
- TypeScript
- Vitest

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
npm run dev
npm test
npm run build
```

## Снимки экрана

![Главное окно, светлая тема](docs/screenshots/main-light.png)

*Главное окно, светлая тема*

![Главное окно, тёмная тема](docs/screenshots/main-dark.png)

*Главное окно, тёмная тема*

![Обзор](docs/screenshots/overview.png)

*Обзор*

![Автоматическая организация](docs/screenshots/autoorg.png)

*Автоматическая организация*

## Возможности

- Снимайте открытые вкладки браузера, чтобы потом просмотреть и почистить их.
- Постепенные сценарии очистки и сверки, а не закрытие всего сразу.
- Автоматическая организация, со светлой и тёмной темами.
- Настольное приложение Electron + Vite + TypeScript.

## Требования

- Electron + electron-vite
- TypeScript
- Vitest

## Установка

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
npm run dev
npm test
npm run build
```

## Технологии

- Electron + electron-vite
- TypeScript
- Vitest

## Документация

- [Журнал изменений](CHANGELOG.md)

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

