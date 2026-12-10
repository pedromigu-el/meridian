# AGENTS.md — `js/modules/` (Camada 1 — Os 14 Módulos Lazy-Loaded)

- **Finalidade:** Conter os 14 módulos funcionais do MERIDIAN (`colors`, `converters`, `digital`, `electrical`, `everyday`, `food`, `general`, `image`, `mobility`, `productivity`, `science`, `security`, `text`, `world`), carregados sob demanda por `js/app.js`.
- **Arquitetura interna obrigatória:** Separar lógica pura testável em Node.js (`calc.js`, `diff-engine.js`, `parser.js`, `palettes.js`, `sizing.js`, `pdf.js`, `qrcode.js`) da camada de interface (`ui.js`, `diff-ui.js`, `map.js`, `motors-diagrams.js`).
- **Contrato Standalone (Nível 3):** Toda função `render*Module(container, initialSub, { standalone: true })` deve ocultar cabeçalhos/abas duplicados e renderizar exclusivamente a ferramenta solicitada dentro de `#tool-stage`.
- **Cuidados críticos:** Limpar timers/listeners em módulos ativos (`cleanupWorldTimers`, `cleanupProductivityTimers`), nunca usar `eval()`/`Function()`, nunca persistir senhas geradas/analisadas.
- **Validação:** `node tests/run-tests.mjs` + sincronizar `docs/MODULES_REFERENCE.md` ao adicionar/alterar ferramentas.
- **Skills obrigatórias:** `meridian-core`, `tool-engineering`, `frontend-development` + Skill específica do domínio | **Docs:** `docs/MODULES_REFERENCE.md`, `docs/ARCHITECTURE.md`.
