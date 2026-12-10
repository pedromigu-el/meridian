---
name: meridian-core
description: Skill central permanente do projeto MERIDIAN. Ponto de entrada obrigatório para qualquer tarefa: define identidade, arquitetura de 3 níveis (14 módulos, 64 ferramentas), restrições inegociáveis (R$ 0,00, offline-first, 3 idiomas) e a matriz de carregamento seletivo das demais Skills.
---

# Skill 01 — MERIDIAN CORE (Ponto de Entrada Permanente)

## 1. Objetivo e Escopo
Esta Skill é o **cérebro operacional central** do MERIDIAN (`D:\Projetos\Meridian`). Antes de iniciar qualquer tarefa, consulte esta Skill para identificar quais outras Skills especializadas devem ser carregadas — economizando tokens sem perder qualidade.

## 2. Identidade e Infraestrutura Inegociáveis
- **Produto:** MERIDIAN — *Everything you need. One place.*
- **Repositório:** `https://github.com/pedromigu-el/meridian` (branch `main`).
- **Site Oficial:** `https://pedromigu-el.github.io/meridian/` (GitHub Pages).
- **Stack:** HTML5 semântico, CSS3 modular (`css/tokens.css`, `base.css`, `components.css`, `modules.css`), JavaScript ES6+ Vanilla (ES Modules nativos, zero bundler obrigatório).
- **Custo adicional:** **R$ 0,00** (zero APIs pagas, zero backend obrigatório, zero CDNs obrigatórias).
- **Funcionamento:** **100% offline-first** após carregamento inicial.
- **Idiomas obrigatórios:** `pt-BR` (padrão), `en-US` e `es-ES`, com bandeiras SVG embutidas nos seletores `#lang-select-topbar` e `#lang-select-modal`.

## 3. Arquitetura de Três Níveis (Fonte da Verdade: `js/core/registry.js`)
1. **Nível 1 — Central do MERIDIAN (`#/home`):** Hero principal, busca global, favoritos, ferramentas em destaque, 14 cards visuais de módulos e histórico global.
2. **Nível 2 — Central do Módulo (`#/<modulo>`):** 14 Module Hubs (`electrical`, `science`, `world`, `colors`, `security`, `digital`, `food`, `everyday`, `mobility`, `general`, `converters`, `text`, `productivity`, `image`) com paletas próprias (`data-module`), Studio Editorial Hero e catálogo Bento de cards visuais (`js/core/hub.js`).
3. **Nível 3 — Página Individual (`#/<modulo>/<ferramenta>`):** 64 ferramentas individuais renderizadas de forma isolada (`{ standalone: true }`) dentro de `renderToolPageShell()` com breadcrumb traduzido, botão Voltar, emblema SVG contextual, botão Favoritar e barra de ferramentas relacionadas.

## 4. Matriz de Carregamento Seletivo de Skills (Economia de Tokens)
Carregue **apenas** o conjunto de Skills exigido pela natureza da tarefa:

| Tipo de Tarefa | Skills Obrigatórias a Carregar |
|---|---|
| **Nova ferramenta visual** | `meridian-core`, `ias-human-premium-design`, `ias-ux-ui-experience`, `ias-visual-assets`, `frontend-development`, `tool-engineering`, `i18n-localization`, `testing-and-quality` |
| **Redesign visual / Módulo / Card / Hero** | `meridian-core`, `ias-human-premium-design`, `ias-ux-ui-experience`, `ias-visual-assets`, `meridian-ui-design`, `testing-and-quality` |
| **Diagrama ou cálculo elétrico** | `meridian-core`, `electrical-engineering`, `ias-visual-assets`, `frontend-development`, `security-privacy`, `testing-and-quality` |
| **Calculadora científica / Geometria / Física** | `meridian-core`, `science-math-precision`, `tool-engineering`, `ias-visual-assets`, `testing-and-quality` |
| **Segurança / Senhas / Privacidade** | `meridian-core`, `security-privacy`, `frontend-development`, `testing-and-quality` |
| **Tradução / Novo idioma / Formatação regional** | `meridian-core`, `i18n-localization`, `testing-and-quality` |
| **Publicação / Auditoria / Governança** | `meridian-core`, `performance-offline-governance`, `testing-and-quality` |

## 5. Regras de Preservação Absoluta
- Nunca reconstruir a aplicação do zero nem remover ferramentas, rotas, favoritos, histórico ou testes existentes.
- Nunca usar `eval()` ou `Function()` em qualquer arquivo `js/`.
- Nunca persistir senhas geradas ou analisadas em `localStorage`, histórico ou logs.
- Toda alteração deve passar por `node tests/run-tests.mjs` antes de commit/push para `origin/main`.
- Na publicação, confirmar GitHub Actions (`status: completed`, `conclusion: success`) e `HTTP 200` nos arquivos públicos.

## 6. Referências Internas
- Arquitetura completa de Skills: `docs/SKILLS_ARCHITECTURE.md`
- Filosofia visual IAS: `docs/IAS/IAS_PHILOSOPHY.md`
- Auditoria funcional e visual: `docs/QUALITY_AUDIT.md`, `docs/VISUAL_AUDIT.md`
