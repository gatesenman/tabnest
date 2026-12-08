# TabNest

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Herramienta de escritorio de instantáneas de pestañas del navegador y limpieza gradual

**1.4.2** · Herramienta de instantáneas de pestañas del navegador y limpieza gradual: capture un montón de pestañas como instantáneas manejables, luego límpielas, concílelas y organícelas automáticamente.

*Ventana principal, tema claro / Main window, light theme*

*Ventana principal, tema oscuro / Main window, dark theme*

*Resumen / Overview*

*Organización automática / Auto-organize*

- Haga instantáneas de las pestañas abiertas del navegador para revisarlas y limpiarlas más tarde.
- Flujos de limpieza gradual y conciliación, en lugar de cerrarlo todo de una vez.
- Organización automática, con temas claro y oscuro.
- Aplicación de escritorio Electron + Vite + TypeScript.

- Electron + electron-vite
- TypeScript
- Vitest

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm run dev
npm test
npm run build
```

## Capturas de pantalla

![Ventana principal, tema claro](docs/screenshots/main-light.png)

*Ventana principal, tema claro*

![Ventana principal, tema oscuro](docs/screenshots/main-dark.png)

*Ventana principal, tema oscuro*

![Resumen](docs/screenshots/overview.png)

*Resumen*

![Organización automática](docs/screenshots/autoorg.png)

*Organización automática*

## Funciones

- Haga instantáneas de las pestañas abiertas del navegador para revisarlas y limpiarlas después.
- Flujos graduales de limpieza y conciliación, en lugar de cerrarlo todo de una vez.
- Organización automática, con temas claro y oscuro.
- Aplicación de escritorio Electron + Vite + TypeScript.

## Requisitos

- Electron + electron-vite
- TypeScript
- Vitest

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm run dev
npm test
npm run build
```

## Stack tecnológico

- Electron + electron-vite
- TypeScript
- Vitest

## Documentación

- [Registro de cambios](CHANGELOG.md)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

