# MERIDIAN — Relatório de Reparo Estrutural Desktop (`docs/IAS/DESKTOP_REPAIR_REPORT.md`)

## Resumo das 10 Correções Estruturais na Origem (`RCA-01` a `RCA-10`)
1. **`RCA-01` (`js/core/illustrations.js`):** `preserveAspectRatio="xMidYMid meet"` e remoção definitiva de `scale(1.22)`.
2. **`RCA-02` (`css/components.css`):** Substituição de `height: 178px` fixo por `aspect-ratio: 16 / 10` (e `21 / 10` em `.hub-grid-duo` desktop) com `padding: 0` sem costura dupla.
3. **`RCA-03` (`js/core/hub.js` + `css/components.css`):** Unificação da espinha dorsal visual entre os 3 arquétipos (`technical`, `visual`, `utility`) em todos os 14 módulos.
4. **`RCA-04` (`js/core/hub.js`):** Migração definitiva do botão favorito para `.hub-card-top-meta` (`.hub-fav-inline`), eliminando sobreposição em SVGs.
5. **`RCA-05` (`css/components.css`):** Trilho máximo unificado `max-width: 1320px; margin-inline: auto;` com `min-width: 0`.
6. **`RCA-06` (`css/components.css` + `js/core/hub.js`):** `.hub-card-featured` promovido para linha dedicada `grid-column: 1 / -1` (`minmax(280px, 380px) minmax(0, 1fr)`), reduzindo sua altura de `464px` (vazio morto) para `240px` equilibrados e eliminando colunas órfãs em `world`, `colors` e `food`.
7. **`RCA-07` (`js/core/hub.js` + `css/components.css`):** Criação do layout dedicado `.hub-card-utility` / `.hub-grid-utility` para os 6 módulos utilitários (`security`, `everyday`, `mobility`, `general`, `text`, `productivity`), reduzindo altura de `424px` para `186px`.
8. **`RCA-08` (`js/core/illustrations.js` + `js/core/registry.js`):** Limpeza da faixa flutuante em `CARD_BG()`, remoção dos `<radialGradient>` glow blobs nos Heroes de `electrical` e `security`, e criação da ilustração dedicada `tzconverter` para `world/converter`.
9. **`RCA-09` (`js/core/icons.js`):** Adição dos aliases `calc` e `swap` corrigindo os ícones ausentes de `Calculadoras Gerais` e `Conversores` na sidebar.
10. **`RCA-10` (`css/components.css`):** Calibração de contraste WCAG AA para acentos de módulo em `[data-theme="light"]` e refino da proporção do `.module-hero` (`28px 36px`).
