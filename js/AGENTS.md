# AGENTS.md — `js/` (Camada 1 — Código JavaScript Vanilla ES6+)

- **Finalidade:** Raiz da aplicação SPA em ES Modules nativos (100% client-side e offline-first).
- **Arquivos e subdiretórios críticos:**
  - `app.js` — Bootstrap, roteador hash de 3 níveis (`#/home`, `#/<modulo>`, `#/<modulo>/<slug>`), lazy loading com `routeToken`, Home Editorial, busca global trilíngue, bandeiras SVG embutidas e limpeza de timers (`activeCleanup`).
  - `core/` — Motor central (registry, hub, illustrations, i18n, storage, utils, icons).
  - `data/` — Datasets estáticos locais com fonte/licença documentada.
  - `i18n/` — Dicionários `pt-BR.js`, `en-US.js`, `es-ES.js`.
  - `modules/` — Os 14 módulos lazy-loaded.
- **Padrões obrigatórios:** Caminhos relativos compatíveis com GitHub Pages (`/meridian/`), zero `eval()`/`Function()`, `escapeHtml()` em qualquer dado de usuário, zero persistência de senhas.
- **Validação:** `node tests/run-tests.mjs` (inclui auditoria estática de segurança).
- **Skills obrigatórias:** `meridian-core`, `frontend-development`, `security-privacy` | **Docs:** `docs/ARCHITECTURE.md`, `docs/FILE_GUIDE.md`.
