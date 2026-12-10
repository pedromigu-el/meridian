# AGENTS.md — `docs/` (Camada 1 — Documentação Estrutural SSOT)

- **Finalidade:** Memória técnica viva (Camada 3) consultada sob demanda em até 2 saltos a partir de `docs/KNOWLEDGE_INDEX.md`.
- **Arquivos críticos:**
  - `KNOWLEDGE_INDEX.md` — Índice Mestre Único (ponto de entrada da Camada 3).
  - `SKILLS_ARCHITECTURE.md` — Arquitetura de 4 camadas, carregamento seletivo e dry-runs.
  - `FILE_GUIDE.md` — Matriz Mestre de arquivos relevantes e riscos de edição.
  - `MODULES_REFERENCE.md` — Referência dos 14 módulos, 64 ferramentas e roteamento de Skills.
  - `ARCHITECTURE.md`, `DEVELOPMENT_STANDARDS.md`, `TESTING_GUIDE.md`.
  - `QUALITY_AUDIT.md`, `VISUAL_AUDIT.md` — Matrizes de cobertura das 64 rotas.
  - `IAS/` — Direção de arte, benchmarks, Design System e governança IAS Master.
- **Padrões obrigatórios:** Política SSOT (não duplicar tabelas idênticas entre índices), links relativos reais e atualização sincronizada sempre que código, rotas ou Skills mudarem.
- **Skills obrigatórias:** `meridian-core`, `performance-offline-governance` | **Docs:** `docs/KNOWLEDGE_INDEX.md`, `docs/IAS/IAS_KNOWLEDGE_GOVERNANCE.md`.
