# MERIDIAN — MASTER DESIGN SYSTEM (3-Layer Token Architecture)

## 1. Arquitetura de Tokens em 3 Camadas
1. **Primitivos (`css/tokens.css`):** Escalas neutras (grafite `#15191F`, superfície `#222933`, claro `#F4F5F7`/`#FFFFFF`), escala de espaçamento (`4px`–`64px`), raios concêntricos (`8px`, `12px`, `16px`, `22px`, `999px`) e tipografia de sistema sem dependências externas.
2. **Semânticos:** `--bg-primary`, `--bg-surface`, `--bg-elevated`, `--text-primary`, `--text-secondary`, `--text-muted`, `--border`, `--accent`, `--success`, `--warning`, `--danger`.
3. **Acentos por Módulo (`[data-module="..."]`):** 14 acentos calibrados usados com contenção (eyebrows, foco, indicadores ativos — nunca saturando fundos inteiros).

## 2. Tipografia & Precisão Numérica
- Títulos editoriais: `letter-spacing: -0.03em`, `line-height: 1.08`, contraste em dois tempos (`.editorial-lead` + `.editorial-sub`).
- Números, resultados, relógios e tabelas: `font-variant-numeric: tabular-nums`.

## 3. Famílias de Cards
- **Editorial Feature Card** (Home & destaques)
- **Horizontal Category Rail Item** (Faixa de 14 módulos na Home)
- **Technical Spec Card** (`.hub-card-tech` para módulos técnicos)
- **Visual Showcase Card** (`.hub-tool-card` para módulos visuais)
- **Utility Action Card** (acesso rápido e favoritos)
