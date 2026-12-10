---
name: meridian-core
description: Skill central permanente e roteador mestre do MERIDIAN. Ponto de entrada obrigatório para qualquer tarefa: define invariantes, arquitetura de 4 camadas de contexto, matriz de carregamento seletivo de Skills (economia de tokens), fluxo operacional e regra permanente de entrega de prompts.
---

# Skill 01 — MERIDIAN CORE (Roteador Mestre & Governança Permanente)

## 1. Objetivo e Escopo de Autoridade (SSOT)
Esta Skill é o **controlador de roteamento** do MERIDIAN (`D:\Projetos\Meridian`).
- **Quando carregar:** Em TODA tarefa relevante no repositório MERIDIAN (sempre a primeira Skill consultada).
- **Quando NÃO carregar:** Nunca pular em tarefas do projeto; evitar recarregar repetidamente na mesma sessão se já estiver em contexto.

## 2. Contexto Real da MERIDIAN
- **Produto:** Plataforma offline-first de 14 módulos e 64 ferramentas individuais (`js/core/registry.js`), custo **R$ 0,00**, publicada em `https://pedromigu-el.github.io/meridian/` (branch `main`).
- **3 Níveis:** Nível 1 Home Editorial (`#/home`) → Nível 2 Hubs (`#/<modulo>`) → Nível 3 Ferramentas (`#/<modulo>/<slug>`).
- **Idiomas:** `pt-BR` (padrão), `en-US`, `es-ES` com paridade 100% testada.
- **Padrão Visual:** **IAS — Human Premium Design Standard** (composição orientada ao conteúdo, contenção visual, sem porcentagens fixas de preenchimento nem decoração repetitiva).

## 3. Matriz Oficial de Carregamento Seletivo (Economia de Tokens)
Carregue **apenas** as Skills obrigatórias (e complementares se a condição ocorrer). **NÃO carregue** as Skills listadas fora do escopo.

| Tipo de Tarefa | Obrigatórias (Ordem) | Complementares (Se aplicável) | Docs sob Demanda | NÃO Carregar |
|---|---|---|---|---|
| **Redesign de módulo / UI** | `meridian-core`, `ias-human-premium-design`, `ias-ux-ui-experience`, `ias-visual-assets` | `meridian-ui-design`, `i18n-localization`, `testing-and-quality` | `docs/MODULES_REFERENCE.md` (seção do módulo), `docs/IAS/MASTER_DESIGN_SYSTEM.md` | `electrical-engineering`, `science-math-precision`, `security-privacy`, `technical-reference-tables` |
| **Novo ícone / SVG / diagrama** | `meridian-core`, `ias-human-premium-design`, `ias-visual-assets` | `meridian-ui-design`, `electrical-engineering` (se elétrico) | `docs/IAS/IAS_PERMANENT_STANDARDS.md`, `docs/FILE_GUIDE.md` | `i18n-localization`, `security-privacy`, `performance-offline-governance` |
| **Nova ferramenta** | `meridian-core`, `tool-engineering`, `frontend-development` | Skill do domínio + `ias-ux-ui-experience`, `i18n-localization`, `testing-and-quality` | `docs/ARCHITECTURE.md`, `docs/MODULES_REFERENCE.md`, `docs/DEVELOPMENT_STANDARDS.md` | Skills de domínios não relacionados |
| **Engenharia elétrica** | `meridian-core`, `electrical-engineering`, `technical-reference-tables` | `ias-visual-assets`, `tool-engineering`, `testing-and-quality` | `docs/MODULES_REFERENCE.md` (Elétrica), `docs/TESTING_GUIDE.md` | `science-math-precision`, `security-privacy` |
| **Cálculo científico / Geometria** | `meridian-core`, `science-math-precision` | `technical-reference-tables`, `security-privacy`, `testing-and-quality` | `docs/MODULES_REFERENCE.md` (Ciência), `docs/TESTING_GUIDE.md` | `electrical-engineering` |
| **Segurança / Criptografia** | `meridian-core`, `security-privacy` | `frontend-development`, `testing-and-quality` | `docs/ARCHITECTURE.md`, `docs/MODULES_REFERENCE.md` (Segurança) | `ias-visual-assets`, `electrical-engineering`, `science-math-precision` |
| **Traduções / i18n** | `meridian-core`, `i18n-localization` | `ias-ux-ui-experience`, `testing-and-quality` | `docs/FILE_GUIDE.md` (seção i18n) | `electrical-engineering`, `science-math-precision`, `ias-visual-assets` |
| **Performance / Offline / Deploy** | `meridian-core`, `performance-offline-governance`, `testing-and-quality` | `frontend-development`, `security-privacy` | `docs/ARCHITECTURE.md`, `docs/TESTING_GUIDE.md` | `ias-visual-assets`, `electrical-engineering` |
| **Bug / Regressão** | `meridian-core`, `testing-and-quality` + Skill da área afetada | `frontend-development` | `docs/FILE_GUIDE.md`, `docs/TESTING_GUIDE.md` | Todas as demais Skills |
| **Docs / Skills / Governança** | `meridian-core` + Skill da área alterada | `testing-and-quality` | `docs/KNOWLEDGE_INDEX.md`, `docs/IAS/IAS_KNOWLEDGE_GOVERNANCE.md` | Skills de domínios não alterados |

## 4. Fluxo Operacional Padrão
1. Ler `AGENTS.md` (raiz) + `AGENTS.md` do diretório afetado.
2. Consultar esta matriz e carregar **somente** as Skills necessárias.
3. Inspecionar os arquivos reais antes de editar (Cláusula Zero: nunca presumir).
4. Implementar preservando 100% da lógica, 3 idiomas, temas Light/Dark e offline-first.
5. Executar `node tests/run-tests.mjs` e, em mudanças visuais, validação real no navegador quando disponível (com transparência total caso bloqueado).
6. Sincronizar `docs/` se rotas, arquivos ou padrões mudaram.

## 5. Regra Permanente de Entrega de Prompts
Ao gerar qualquer prompt para ser copiado e enviado a outra IA:
- **UM PROMPT = UMA ÚNICA CAIXA COPIÁVEL = CONTEÚDO 100% INTEGRAL.**
- Nunca quebrar em múltiplas caixas, nunca omitir trechos com reticências ou *"mantenha o restante"*, e nunca aninhar crases triplas dentro da caixa.

## 6. Referências Internas
- Índice Mestre (≤ 2 saltos): `docs/KNOWLEDGE_INDEX.md`
- Arquitetura de Skills e Dry-Runs: `docs/SKILLS_ARCHITECTURE.md`
- Governança de Conhecimento: `docs/IAS/IAS_KNOWLEDGE_GOVERNANCE.md`
