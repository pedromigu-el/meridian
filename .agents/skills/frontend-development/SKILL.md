---
name: frontend-development
description: Arquitetura frontend Vanilla ES6+ do MERIDIAN: 14 módulos lazy-loaded, 64 rotas individuais em 3 níveis (app.js, registry.js, hub.js), LocalStorage, pesquisa global trilíngue e prevenção de regressões.
---

# Skill 05 — MERIDIAN FRONTEND ENGINEERING

## 0. Gatilhos de Carregamento Seletivo
- **Quando carregar:** Edições em `index.html`, `js/app.js`, `js/core/*.js`, roteamento SPA, lazy loading, LocalStorage, eventos ou arquitetura de módulos.
- **Quando NÃO carregar:** Alterações puramente documentais ou exclusivamente em fórmulas isoladas sem impacto de UI/estado.
- **Handoffs:** `tool-engineering` (novas ferramentas), `security-privacy` (XSS/CSPRNG), `testing-and-quality` (regressões).

## 1. Arquitetura Atual do Repositório
- `index.html` — Shell SPA semântico com sidebar, topbar, pesquisa global (`/`), seletores de idioma com bandeiras SVG embutidas e modal de configurações.
- `css/tokens.css`, `base.css`, `components.css`, `modules.css` — Estilos modulares sem bundler.
- `js/app.js` — Bootstrap, roteador SPA de 3 níveis (`#/home`, `#/<modulo>`, `#/<modulo>/<ferramenta>`), lazy loading (`loadModule`), proteção contra race conditions (`routeToken`) e limpeza de timers (`activeCleanup`).
- `js/core/registry.js` — Fonte única da verdade para os **14 módulos** e **64 ferramentas individuais** (com traduções `pt-BR`, `en-US`, `es-ES`).
- `js/core/hub.js` — Renderizadores reutilizáveis `renderModuleHub()` (Nível 2 com padrão unificado de cards visuais `.hub-tool-card`, destaque horizontal full-width `.hub-card-featured` no primeiro item do primeiro grupo quando `>= 3` ferramentas e divisão por subcategorias `.hub-group-head`) e `renderToolPageShell()` (Nível 3).
- `js/core/illustrations.js` — Biblioteca SVG local com enquadramento íntegro (`preserveAspectRatio="xMidYMid meet"`), superfície fosca limpa e ilustrações específicas por domínio.
- `js/core/storage.js` — Persistência local (tema, idioma, favoritos, histórico global com exclusão individual `✕`, export/import JSON, bloqueio absoluto de senhas).
- `js/modules/<modulo>/` — Separação estrita entre lógica pura (`calc.js`, `diff-engine.js`, `parser.js`) e interface (`ui.js` com suporte a `{ standalone: true }`).

## 2. Regras de Engenharia
- Nunca quebrar rotas legadas (ex.: `electrical/calculators` redireciona para `electrical/ohm`).
- Toda nova ferramenta deve suportar `{ standalone: true }` para renderizar exclusivamente seu painel dentro de `#tool-stage`.
- Manter zero dependências externas obrigatórias e zero `eval()`/`Function()`.
