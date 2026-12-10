# AGENTS.md — `js/i18n/` (Camada 1 — Internacionalização Trilíngue)

- **Finalidade:** Dicionários oficiais de tradução em **Português brasileiro (`pt-BR.js`)**, **Inglês americano (`en-US.js`)** e **Espanhol da Espanha (`es-ES.js`)**.
- **Padrões obrigatórios:** **100% de paridade de chaves** entre os 3 arquivos (validado automaticamente por `auditTranslations()`). Tradução natural e tecnicamente correta — nunca tradução literal artificial. Preservar siglas/normas oficiais (`ABNT NBR 5410`, `NR-10`, `IATA`, `ICAO`, `IANA`) traduzindo explicações e interface.
- **Erros a evitar:** Adicionar chave em `pt-BR.js` e esquecer `en-US.js` ou `es-ES.js`; quebrar layout com strings muito longas em espanhol/português.
- **Validação:** `node tests/run-tests.mjs` (testes de paridade 3 idiomas).
- **Skills obrigatórias:** `meridian-core`, `i18n-localization`, `testing-and-quality` | **Docs:** `docs/FILE_GUIDE.md`.
