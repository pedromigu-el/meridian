# AGENTS.md — `css/` (Camada 1 — Estilos e Design System)

- **Finalidade:** Folhas de estilo modulares sem bundler que implementam o Design System IAS Master (Light e Dark Mode).
- **Arquivos críticos e ordem de cascata (`index.html`):**
  1. `tokens.css` — Primitivos e tokens semânticos (`:root` e `[data-theme="light"]`).
  2. `base.css` — Reset, tipografia, shell principal, sidebar, topbar.
  3. `components.css` — Cards, formulários, botões, Home editorial (`.home-editorial-page`, `.home-cat-rail`, `.home-showcase-rail`), Hubs unificados com subcategorias (`.hub-group-head`, `.hub-card-featured`, `.hub-tool-card`, `.hub-grid-duo`), Diff Studio Pro, Estúdio Geométrico e `tabular-nums`.
  4. `modules.css` — Estilos específicos de módulos (Elétrica, Calculadora Científica, Food, World Map, etc.).
- **Convenções obrigatórias:** Usar sempre tokens de `tokens.css` (nunca cores/espaçamentos mágicos arbitrários), garantir contraste WCAG AA em Light e Dark Mode, e respeitar `@media (prefers-reduced-motion: reduce)`.
- **Cuidados críticos / Erros a evitar:** Não quebrar a cascata da Home aprovada (`3e20f33`), não introduzir overflow horizontal em `360px`/`390px`, não reintroduzir dot-grids ou glows decorativos em todos os cards.
- **Validação:** `node tests/run-tests.mjs` + inspeção responsiva (`360px` a `1920px`, Light/Dark).
- **Skills obrigatórias:** `meridian-core`, `ias-human-premium-design`, `meridian-ui-design` | **Docs:** `docs/IAS/MASTER_DESIGN_SYSTEM.md`, `docs/FILE_GUIDE.md`.
