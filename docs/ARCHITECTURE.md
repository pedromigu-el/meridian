# MERIDIAN — Arquitetura Técnica Real (`docs/ARCHITECTURE.md`)

1. **Stack:** HTML5 semântico + CSS3 modular (`css/tokens.css`, `base.css`, `components.css`, `modules.css`) + ES6+ Modules nativos sem bundler, 100% offline-first e compatível com GitHub Pages (`/meridian/`).
2. **Navegação em 3 Níveis (`js/app.js`):**
   - `#/home` → `renderHomeView()` (Hero Editorial em dois tempos, faixa horizontal de 14 módulos, vitrine horizontal de instrumentos, favoritos e histórico real).
   - `#/<modulo>` → `renderModuleHub()` (`js/core/hub.js`) usando 3 arquétipos (`technical`, `visual`, `utility`).
   - `#/<modulo>/<slug>` → `renderToolPageShell()` + lazy-load do módulo com `{ standalone: true }`.
3. **Lazy Loading & Segurança de Rotas:** `loadModule(key, importer)` com cache em `Map`, proteção contra race conditions (`routeToken`) e limpeza de intervalos/listeners (`activeCleanup` em `world` e `productivity`).
4. **Registry SSOT (`js/core/registry.js`):** Centraliza os 14 módulos (`CATEGORIES`) e 64 ferramentas (`TOOLS`), alimentando sidebar, Hubs, breadcrumbs, pesquisa global trilíngue, favoritos e histórico.
5. **Persistência (`js/core/storage.js`):** `localStorage` para tema, idioma, favoritos, histórico global (com exclusão individual `✕` e bloqueio absoluto de senhas) e backup JSON export/import.
6. **Internacionalização (`js/core/i18n.js` + `js/i18n/*.js`):** `pt-BR`, `en-US`, `es-ES` com paridade 100% testada, `Intl` e bandeiras SVG embutidas nos seletores.
7. **Exportações 100% Locais:** JSON, CSV (Food), TXT/HTML (Diff Studio), PNG/SVG (QR Code), JPG/PNG/WebP/PDF 1.4 (Image).
