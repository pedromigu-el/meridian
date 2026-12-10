---
name: meridian-ui-design
description: Design System técnico do MERIDIAN integrado ao padrão IAS: tokens CSS (dark/light), 14 paletas assinadas por módulo, cards Bento full-bleed (75-85% arte), Studio Editorial Heroes, Diff Studio Pro e responsividade.
---

# MERIDIAN UI Design System Skill (Integrado ao IAS)

> **Pré-requisito:** Consulte também `ias-human-premium-design` e `ias-visual-assets` para a filosofia de direção de arte e regras de ilustração full-bleed.

## 1. Tokens de Identidade e 14 Paletas Assinadas
- **Base Escura (Padrão):** Grafite `--bg-primary: #15191F`, painéis `--bg-surface: #222933`, amarelo institucional `--accent: #F5CB45`, texto `--text-primary: #F4F5F7`.
- **Base Clara (`[data-theme="light"]`):** `--bg-primary: #F4F5F7`, `--bg-surface: #FFFFFF`, `--accent: #D4A315` (contraste AA).
- **14 Paletas de Módulo (`[data-module="..."]` em `css/components.css`):** Cada módulo define `--mod-accent` e `--mod-glow` próprios (`electrical: #F5CB45`, `science: #38BDF8`, `world: #22D3EE`, `colors: #F472B6`, `security: #34D399`, `digital: #818CF8`, `food: #4ADE80`, `everyday: #FB923C`, `mobility: #2DD4BF`, `general: #FBBF24`, `converters: #60A5FA`, `text: #C084FC`, `productivity: #F5CB45`, `image: #F43F5E`).

## 2. Padrões Obrigatórios de Componentes
- **Studio Editorial Hero (`.module-hero`):** Grade de pontos sutil, brilho radial `--mod-glow`, título display (`clamp(2rem, 3.6vw, 2.85rem)`), pílulas de especificação (`.module-spec-pill`) e palco 16:9 full-bleed (`.module-hero-stage`).
- **Cards Bento Full-Bleed (`.hub-tool-card`):** `.hub-card-visual` com `padding: 0; height: 178px;`, SVG ocupando `100% × 100%` (`preserveAspectRatio="xMidYMid slice"`). O primeiro card de módulos com 3+ ferramentas recebe `.hub-card-featured` (2 colunas horizontais no desktop); módulos com 2 ferramentas usam `.hub-grid-duo`.
- **Páginas Individuais (`.tool-page-view`):** Breadcrumb traduzido, botão Voltar, emblema SVG iluminado (`.tool-page-emblem`), estágio limpo e pílulas relacionadas.
- **Microinterações:** Transições de `150–220ms`, hover sutil (`translateY(-4px)` + escala `1.04` na arte), respeitando `@media (prefers-reduced-motion: reduce)`.
