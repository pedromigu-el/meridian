# MERIDIAN — MASTER DESIGN SYSTEM (3-Layer Token Architecture)

## 1. Arquitetura de Tokens em 3 Camadas
1. **Primitivos (`css/tokens.css`):** Escalas neutras (grafite `#15191F`, superfície `#222933`, claro `#F4F5F7`/`#FFFFFF`), escala de espaçamento (`4px`–`64px`), raios concêntricos (`8px`, `12px`, `16px`, `22px`, `999px`) e tipografia de sistema sem dependências externas.
2. **Semânticos:** `--bg-primary`, `--bg-surface`, `--bg-elevated`, `--text-primary`, `--text-secondary`, `--text-muted`, `--border`, `--accent`, `--success`, `--warning`, `--danger`.
3. **Acentos por Módulo (`[data-module="..."]`):** 14 acentos calibrados usados com contenção (eyebrows, foco, indicadores ativos — nunca saturando fundos inteiros).

## 2. Tipografia & Precisão Numérica
- Títulos editoriais: `letter-spacing: -0.03em`, `line-height: 1.08`, contraste em dois tempos (`.editorial-lead` + `.editorial-sub`).
- Números, resultados, relógios e tabelas: `font-variant-numeric: tabular-nums`.

## 3. Famílias de Cards
- **Editorial Feature Spotlight (`.hub-card-featured`):** Card horizontal full-width (`grid-column: 1 / -1`) no primeiro item do primeiro grupo quando houver `>= 3` ferramentas no grupo.
- **Unified Visual Showcase Card (`.hub-tool-card`):** Padrão unificado nos 14 módulos com palco superior fosco `16:10` (3 colunas) ou `21:10` (`.hub-grid-duo`), eyebrow, favorito inline (`.hub-fav-inline`), título, descrição e CTA pílula *"Abrir ferramenta →"*.
- **Subcategory Group Header (`.hub-group-head`):** Cabeçalho padronizado com título + linha horizontal + contador tabular (`.hub-group-count`) em módulos agrupados.
- **Horizontal Category Rail Item (`.home-rail-item`):** Faixa horizontal dos 14 módulos na Home Editorial.
- **Quick Showcase Card (`.home-showcase-rail .tool-card`):** Vitrine horizontal de destaques e favoritos na Home Editorial.
