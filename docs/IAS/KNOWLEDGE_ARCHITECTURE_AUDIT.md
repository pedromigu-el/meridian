# MERIDIAN — Auditoria Forense da Arquitetura de Conhecimento (`docs/IAS/KNOWLEDGE_ARCHITECTURE_AUDIT.md`)

**HEAD verificado na auditoria:** `d0ccf75` (`main`)

## 1. Inventário Real Descoberto no Disco
- **Diretórios estruturais reais (10):** `.agents/skills/`, `css/`, `docs/`, `docs/IAS/`, `js/`, `js/core/`, `js/data/`, `js/i18n/`, `js/modules/` (14 pastas de módulos), `tests/`.
- **Observação factual:** `.github/` não existe no repositório (GitHub Pages utiliza o workflow nativo `pages-build-deployment` na branch `main`). Nenhum `AGENTS.md` foi inventado para diretórios inexistentes.
- **Skills reais:** **14 Skills** em `.agents/skills/*/SKILL.md`, todas com YAML frontmatter válido. Nenhuma nova Skill foi criada pois os 14 domínios cobrem 100% da plataforma sem lacuna exclusiva.
- **Módulos e Ferramentas:** **14 módulos** + **64 ferramentas individuais** confirmadas em `js/core/registry.js`.

## 2. Lacunas Encontradas e Corrigidas
1. **Ausência de `AGENTS.md` locais (Camada 1):** Criados 10 arquivos `AGENTS.md` sob medida em cada diretório estrutural real.
2. **Ausência de gatilhos negativos (*Quando NÃO carregar*):** Adicionados em `meridian-core` e nas Skills centrais para evitar carregamento excessivo de contexto.
3. **Ausência de Índice Mestre Único (≤ 2 saltos):** Criados `docs/KNOWLEDGE_INDEX.md`, `docs/FILE_GUIDE.md`, `docs/MODULES_REFERENCE.md`, `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT_STANDARDS.md`, `docs/TESTING_GUIDE.md`, `docs/IAS/IAS_KNOWLEDGE_GOVERNANCE.md` e `docs/IAS/IAS_PERMANENT_STANDARDS.md`.
4. **Regra Permanente de Entrega de Prompts:** Incorporada em `AGENTS.md` (raiz) e `.agents/skills/meridian-core/SKILL.md`.
