---
name: meridian-ui-design
description: Design System técnico do MERIDIAN integrado ao padrão IAS Master: tokens CSS em 3 camadas (dark/light), 14 paletas assinadas, cards visuais unificados com divisão por subcategorias, Home editorial com carrosséis e contenção visual.
---

# MERIDIAN UI Design System Skill (Integrado ao IAS)

## 0. Gatilhos de Carregamento Seletivo
- **Quando carregar:** Qualquer edição em `css/tokens.css`, `css/base.css`, `css/components.css`, `css/modules.css` ou criação de novas variantes de cards/componentes.
- **Quando NÃO carregar:** Tarefas puramente lógicas em `calc.js` ou tradução de dicionários.
- **Handoffs:** `ias-human-premium-design` (filosofia), `ias-ux-ui-experience` (estados/responsividade).

> **Pré-requisito:** Consulte também `ias-human-premium-design` e `ias-visual-assets` para a filosofia de direção de arte e regras de ilustração.

## 1. Tokens de Identidade e 14 Paletas Assinadas
- **Base Escura (Padrão):** Grafite `--bg-primary: #15191F`, painéis `--bg-surface: #222933`, amarelo institucional `--accent: #F5CB45`, texto `--text-primary: #F4F5F7`.
- **Base Clara (`[data-theme="light"]`):** `--bg-primary: #F4F5F7`, `--bg-surface: #FFFFFF`, `--accent: #D4A315` (contraste AA).
- **14 Paletas de Módulo (`[data-module="..."]` em `css/components.css`):** Cada módulo define `--mod-accent` e `--mod-glow` próprios (`electrical: #F5CB45`, `science: #38BDF8`, `world: #22D3EE`, `colors: #F472B6`, `security: #34D399`, `digital: #818CF8`, `food: #4ADE80`, `everyday: #FB923C`, `mobility: #2DD4BF`, `general: #FBBF24`, `converters: #60A5FA`, `text: #C084FC`, `productivity: #F5CB45`, `image: #F43F5E`).

## 2. Padrões Obrigatórios de Componentes
- **Home Editorial (`.home-editorial-page`):** Abertura em dois tempos tipográficos (`.editorial-lead` + `.editorial-sub`), faixa horizontal dos 14 módulos (`.home-cat-rail`) e vitrines horizontais com snap (`.home-showcase-rail`).
- **Padrão Unificado de Cards de Hub com Subcategorias (`.hub-card-featured` + `.hub-tool-card` + `.hub-group-head`):** Todos os 14 módulos compartilham o mesmo sistema visual subordinado ao trilho `max-width: 1320px`, com destaque horizontal full-width (`grid-column: 1 / -1`) no primeiro item do primeiro grupo quando `>= 3` ferramentas, palco superior fosco `16:10` (3 colunas) ou `21:10` (`.hub-grid-duo` em grupos de 2/4 cards), favorito inline no topo (`.hub-fav-inline`), CTA pílula *"Abrir ferramenta →"*, cabeçalhos de subcategoria com linha e contador, contraste WCAG AA calibrado em Light Mode e zero brilhos radiais decorativos.
- **Páginas Individuais (`.tool-page-view`):** Breadcrumb traduzido, botão Voltar, emblema SVG iluminado (`.tool-page-emblem`), estágio limpo e pílulas relacionadas.
- **Microinterações:** Transições de `150–220ms`, hover sutil (`translateY(-4px)` + escala `1.04` na arte), respeitando `@media (prefers-reduced-motion: reduce)`.
