# MERIDIAN — Arquitetura Permanente de Skills & Padrão IAS

Este documento mapeia o **cérebro operacional permanente** do MERIDIAN em `.agents/skills/`, projetado para **economia máxima de tokens** (carregamento seletivo por especialidade) e **consistência permanente sob o padrão IAS — Human Premium Design Standard**.

## 1. Inventário Completo das Skills Permanentes (14 Skills no Projeto)

| Skill (`.agents/skills/<nome>/SKILL.md`) | Origem | Papel Principal |
|---|---|---|
| `meridian-core` | **Nova** | Ponto de entrada central, arquitetura 3 níveis, regras R$ 0,00 e matriz seletiva |
| `ias-human-premium-design` | **Nova** | Filosofia IAS, direção de arte, 11 referências de mercado, anti-template-IA |
| `ias-ux-ui-experience` | **Nova** | UX/UI 3 níveis, acessibilidade WCAG, navegação, estados vazios e responsividade |
| `ias-visual-assets` | **Nova** | Ilustrações SVG full-bleed (75–85% ocupação, `slice`), diagramas técnicos |
| `meridian-ui-design` | **Reescrita** | Tokens CSS (dark/light), 14 paletas assinadas de módulo, cards Bento |
| `frontend-development` | **Reescrita** | Vanilla ES6+, roteador 3 níveis, lazy loading, LocalStorage, standalone mode |
| `tool-engineering` | **Nova** | Contratos de entrada/saída, precisão, validação e exportações das 64 ferramentas |
| `electrical-engineering` | **Preservada** | NBR 5410, NR-10, fórmulas elétricas, motores, fechamentos e partidas |
| `technical-reference-tables` | **Preservada** | Proveniência, classificação de confiabilidade e filtragem de tabelas técnicas |
| `science-math-precision` | **Nova** | Parser seguro sem `eval()`, Calculadora Científica física, Geometria Visual 2D/3D |
| `security-privacy` | **Nova** | CSPRNG, pontuação 0–100, zero persistência de senhas, proteção XSS |
| `i18n-localization` | **Nova** | Paridade 100% `pt-BR`/`en-US`/`es-ES`, `Intl` e bandeiras SVG embutidas |
| `testing-and-quality` | **Reescrita** | Suíte Node.js (52+ testes), testes de Diff/IAS e regra de honestidade QA |
| `performance-offline-governance` | **Nova** | Offline-first R$ 0,00, GitHub Pages, `docs/` e verificação pós-deploy |

## 2. Validação dos 4 Cenários Práticos de Carregamento Seletivo

- **Cenário A — Nova ferramenta visual:** Carrega `meridian-core` → `ias-human-premium-design`, `ias-ux-ui-experience`, `ias-visual-assets`, `frontend-development`, `tool-engineering`, `i18n-localization`, `testing-and-quality`.
- **Cenário B — Novo diagrama elétrico:** Carrega `meridian-core` → `electrical-engineering`, `ias-visual-assets`, `frontend-development`, `security-privacy`, `testing-and-quality`.
- **Cenário C — Nova funcionalidade de segurança:** Carrega `meridian-core` → `security-privacy`, `frontend-development`, `testing-and-quality`, `performance-offline-governance`.
- **Cenário D — Redesign de módulo existente:** Carrega `meridian-core` → `ias-human-premium-design`, `ias-ux-ui-experience`, `ias-visual-assets`, `meridian-ui-design`, `testing-and-quality`.
