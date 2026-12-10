# AGENTS.md — `js/core/` (Camada 1 — Núcleo Compartilhado)

- **Finalidade:** Módulos fundacionais compartilhados por toda a plataforma.
- **Arquivos críticos:**
  - `registry.js` — **SSOT** dos 14 módulos (`CATEGORIES`) e 64 ferramentas individuais (`TOOLS`) com rotas e traduções `pt-BR`/`en-US`/`es-ES`.
  - `hub.js` — Renderizadores `renderModuleHub()` (Nível 2 unificado com cards visuais `.hub-tool-card`, destaque full-width `.hub-card-featured` no primeiro item do primeiro grupo quando `>= 3` ferramentas e divisão por subcategorias `.hub-group-head`) e `renderToolPageShell()` (Nível 3 com breadcrumb, emblema e relacionadas).
  - `illustrations.js` — Biblioteca SVG local autoral (cartografia em Mundo, swatches em Cores, curvas em Ciência, esquemas em Elétrica).
  - `i18n.js` — Motor trilíngue (`t()`, `getLocale()`, `setLocale()`, `auditTranslations()`, `localizeDOM()`).
  - `storage.js` — Persistência `localStorage` (tema, idioma, favoritos, histórico com exclusão individual `✕` e bloqueio de senhas).
  - `utils.js` / `icons.js` — `formatNumber()`, `escapeHtml()`, `copyToClipboard()`, `normalizeText()`, ícones SVG da sidebar.
- **Cuidados críticos:** Alterações em `registry.js` ou `hub.js` impactam todos os 14 módulos e 64 rotas. Nunca alterar `id` de ferramentas existentes (quebra favoritos/histórico salvos).
- **Validação:** `node tests/run-tests.mjs` + atualizar `docs/MODULES_REFERENCE.md` e `docs/QUALITY_AUDIT.md` se rotas mudarem.
- **Skills obrigatórias:** `meridian-core`, `frontend-development`, `ias-visual-assets` (para `illustrations.js`) | **Docs:** `docs/ARCHITECTURE.md`, `docs/FILE_GUIDE.md`.
