# AGENTS.md — `.agents/skills/` (Camada 1 — Infraestrutura de Skills)

- **Finalidade:** Armazenar as 14 Skills operacionais permanentes do MERIDIAN em formato `.agents/skills/<nome>/SKILL.md`.
- **Responsabilidade:** Regras executáveis por domínio (SSOT de comportamento). Não armazenar código executável nem históricos longos de commits.
- **Arquivos críticos:** `meridian-core/SKILL.md` (roteador mestre), `ias-human-premium-design/SKILL.md`, `ias-ux-ui-experience/SKILL.md`, `ias-visual-assets/SKILL.md`, `meridian-ui-design/SKILL.md`, `frontend-development/SKILL.md`, `tool-engineering/SKILL.md`, `electrical-engineering/SKILL.md`, `technical-reference-tables/SKILL.md`, `science-math-precision/SKILL.md`, `security-privacy/SKILL.md`, `i18n-localization/SKILL.md`, `testing-and-quality/SKILL.md`, `performance-offline-governance/SKILL.md`.
- **Convenções obrigatórias:** YAML frontmatter válido (`name:` idêntico ao nome da pasta + `description:` objetiva), seções explícitas *Quando carregar* e *Quando NÃO carregar*, exemplos DO/DON'T e zero contradição com `AGENTS.md` raiz.
- **Erros a evitar:** Criar stubs genéricos, duplicar textos longos entre Skills ou manter regras legadas (ex.: porcentagem fixa `75–85%` em cards).
- **Validação:** `node tests/run-tests.mjs` (valida frontmatter e existência das 14 Skills).
- **Skills relacionadas:** `meridian-core`, `testing-and-quality` | **Docs:** `docs/SKILLS_ARCHITECTURE.md`, `docs/IAS/IAS_KNOWLEDGE_GOVERNANCE.md`.
