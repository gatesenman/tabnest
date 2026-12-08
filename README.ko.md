# TabNest

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

브라우저 탭 스냅샷과 점진적 정리를 위한 데스크톱 도구

**1.4.2** · 브라우저 탭 스냅샷과 단계적 정리 도구: 쌓인 탭을 다루기 쉬운 스냅샷으로 담고, 이어서 정리하고, 맞추고, 자동 정리합니다.

*주 창(밝은 테마) / Main window, light theme*

*주 창(어두운 테마) / Main window, dark theme*

*개요 / Overview*

*자동 정리 / Auto-organize*

- 열린 브라우저 탭을 스냅샷하여 나중에 검토하고 정리할 수 있습니다.
- 한 번에 모두 닫는 대신, 단계적 정리와 맞춤 흐름입니다.
- 자동 정리. 밝은 테마와 어두운 테마가 있습니다.
- Electron + Vite + TypeScript 데스크톱 앱.

- Electron + electron-vite
- TypeScript
- Vitest

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm run dev
npm test
npm run build
```

## 스크린샷

![주 창, 밝은 테마](docs/screenshots/main-light.png)

*주 창, 밝은 테마*

![주 창, 어두운 테마](docs/screenshots/main-dark.png)

*주 창, 어두운 테마*

![개요](docs/screenshots/overview.png)

*개요*

![자동 정리](docs/screenshots/autoorg.png)

*자동 정리*

## 기능

- 열린 브라우저 탭을 스냅샷해 나중에 검토하고 정리할 수 있습니다.
- 한 번에 모두 닫지 않고, 단계적인 정리와 맞추기 흐름.
- 자동 정리. 밝은 테마와 어두운 테마를 지원합니다.
- Electron + Vite + TypeScript 데스크톱 앱.

## 요구 사항

- Electron + electron-vite
- TypeScript
- Vitest

## 설치

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm run dev
npm test
npm run build
```

## 기술 스택

- Electron + electron-vite
- TypeScript
- Vitest

## 관련 문서

- [변경 기록](CHANGELOG.md)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

