# MERIDIAN — Governança Contínua do Conhecimento (`docs/IAS/IAS_KNOWLEDGE_GOVERNANCE.md`)

## 1. Hierarquia Oficial SSOT (Resolução de Conflitos)
1. Código real em execução + testes verificados (`node tests/run-tests.mjs`).
2. `AGENTS.md` (raiz — Camada 0).
3. `.agents/skills/meridian-core/SKILL.md` (Roteador Mestre).
4. Skill especializada detentora do domínio (Camada 2).
5. `AGENTS.md` local do diretório (Camada 1).
6. Documentação de referência em `docs/` (Camada 3).

## 2. Matriz de Acoplamento Código → Conhecimento
- **Nova ferramenta / rota em `js/core/registry.js`** → Atualizar `docs/MODULES_REFERENCE.md`, `docs/QUALITY_AUDIT.md`, `docs/VISUAL_AUDIT.md` e `tests/run-tests.mjs`.
- **Novo arquivo core ou alteração de cascata CSS** → Atualizar `docs/FILE_GUIDE.md` e o `AGENTS.md` do diretório correspondente.
- **Evolução de padrão visual IAS** → Atualizar a Skill dona do domínio (removendo a regra obsoleta em vez de empilhar adendos contraditórios) e `docs/IAS/IAS_PERMANENT_STANDARDS.md`.

## 3. Registros de Decisão Arquitetural (ADRs Sintéticos)
- **ADR-01 (Vanilla Offline-First):** Zero bundler, zero backend, zero APIs pagas, custo R$ 0,00.
- **ADR-02 (Arquitetura 3 Níveis):** Home Editorial → 14 Module Hubs → 64 Ferramentas Standalone.
- **ADR-03 (IAS Content-Driven & Restraint):** Banidas porcentagens fixas de preenchimento (`75–85%`), dot-grids e glows decorativos repetitivos.
- **ADR-04 (Prompt Único Copiável):** Todo prompt entregue para outra IA deve vir 100% integral em uma única caixa copiável.
