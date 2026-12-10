# MERIDIAN — Arquitetura de Skills & Economia de Contexto (`docs/SKILLS_ARCHITECTURE.md`)

## 1. Arquitetura em 4 Camadas (Progressive Disclosure + SSOT)
- **Camada 0 (`AGENTS.md` raiz):** Governança enxuta sempre ativa + hierarquia SSOT + regra permanente de entrega de prompts.
- **Camada 1 (`AGENTS.md` locais — 10 diretórios):** Contexto tático ativado ao atuar em `css/`, `js/`, `js/core/`, `js/data/`, `js/i18n/`, `js/modules/`, `tests/`, `docs/`, `docs/IAS/`, `.agents/skills/`.
- **Camada 2 (14 Skills em `.agents/skills/*/SKILL.md`):** Manuais operacionais carregados sob demanda via `meridian-core`.
- **Camada 3 (`docs/`):** Referência profunda consultada em até 2 saltos a partir de `docs/KNOWLEDGE_INDEX.md`.

## 2. Política de Honestidade de Medição
Não há telemetria automatizada de consumo de tokens neste ambiente; portanto, **não inventamos percentuais fictícios de economia**. A economia é demonstrada abaixo pelo número exato de Skills evitadas em cada dry-run real.

## 3. Cinco Simulações Práticas (Dry-Runs) de Carregamento Seletivo

| # | Prompt Curto do Usuário | Skills Carregadas (de 14) | Skills Evitadas | Docs Sob Demanda |
|---|---|---|---|---|
| 1 | *"Crie uma nova calculadora elétrica seguindo as Skills da MERIDIAN."* | 5 (`meridian-core`, `electrical-engineering`, `tool-engineering`, `frontend-development`, `testing-and-quality`) | **9 evitadas** | `js/modules/AGENTS.md`, `docs/MODULES_REFERENCE.md` (Elétrica) |
| 2 | *"Redesenhe o módulo Mundo seguindo o IAS."* | 5 (`meridian-core`, `ias-human-premium-design`, `ias-ux-ui-experience`, `ias-visual-assets`, `meridian-ui-design`) | **9 evitadas** | `css/AGENTS.md`, `docs/MODULES_REFERENCE.md` (Mundo) |
| 3 | *"Corrija a ferramenta de geometria seguindo os padrões."* | 4 (`meridian-core`, `science-math-precision`, `tool-engineering`, `testing-and-quality`) | **10 evitadas** | `docs/MODULES_REFERENCE.md` (Ciência), `docs/TESTING_GUIDE.md` |
| 4 | *"Audite traduções ES-ES pendentes."* | 3 (`meridian-core`, `i18n-localization`, `testing-and-quality`) | **11 evitadas** | `js/i18n/AGENTS.md`, `docs/FILE_GUIDE.md` |
| 5 | *"Publique a release na main e valide GitHub Pages."* | 3 (`meridian-core`, `performance-offline-governance`, `testing-and-quality`) | **11 evitadas** | `docs/TESTING_GUIDE.md` |
