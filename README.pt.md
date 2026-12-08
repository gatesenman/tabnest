# TabNest

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Ferramenta de ambiente de trabalho de instantâneos de separadores do navegador e limpeza gradual

**1.4.2** · Ferramenta de instantâneos de separadores do navegador e limpeza gradual: capture um monte de separadores como instantâneos geríveis, depois limpe-os, reconcilie-os e organize-os automaticamente.

*Janela principal, tema claro / Main window, light theme*

*Janela principal, tema escuro / Main window, dark theme*

*Resumo / Overview*

*Organização automática / Auto-organize*

- Faça instantâneos dos separadores abertos do navegador para os rever e limpar mais tarde.
- Fluxos de limpeza gradual e reconciliação, em vez de fechar tudo de uma vez.
- Organização automática, com temas claro e escuro.
- Aplicação de ambiente de trabalho Electron + Vite + TypeScript.

- Electron + electron-vite
- TypeScript
- Vitest

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm run dev
npm test
npm run build
```

## Capturas de ecrã

![Janela principal, tema claro](docs/screenshots/main-light.png)

*Janela principal, tema claro*

![Janela principal, tema escuro](docs/screenshots/main-dark.png)

*Janela principal, tema escuro*

![Visão geral](docs/screenshots/overview.png)

*Visão geral*

![Organização automática](docs/screenshots/autoorg.png)

*Organização automática*

## Funcionalidades

- Faça instantâneos dos separadores abertos do navegador para os rever e limpar mais tarde.
- Fluxos graduais de limpeza e reconciliação, em vez de fechar tudo de uma vez.
- Organização automática, com temas claro e escuro.
- Aplicação de ambiente de trabalho Electron + Vite + TypeScript.

## Requisitos

- Electron + electron-vite
- TypeScript
- Vitest

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm run dev
npm test
npm run build
```

## Stack tecnológica

- Electron + electron-vite
- TypeScript
- Vitest

## Documentação

- [Registo de alterações](CHANGELOG.md)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

