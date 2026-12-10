# MERIDIAN — Relatório de Reparo Estrutural Desktop (`docs/IAS/DESKTOP_REPAIR_REPORT.md`)

## Resumo das 5 Correções Estruturais na Origem
1. **`RCA-01` (`js/core/illustrations.js`):** Substituído `preserveAspectRatio="xMidYMid slice"` por `preserveAspectRatio="xMidYMid meet"` e removido o zoom artificial `scale(1.22)` que cortava rótulos (`GRU`, `TYO`, `#HEX`, `14:30`, `f(x)`) em cards largos no desktop.
2. **`RCA-02` (`css/components.css`):** Substituída a altura fixa `height: 178px` em `.hub-card-visual` por `aspect-ratio: 16 / 10` responsivo com `padding: 10px` de respiro, e refatorado `.hub-card-featured` para CSS Grid nativo de desktop (`minmax(240px, 42%) minmax(0, 1fr)`) com reflow limpo para 1 coluna abaixo de `960px`.
3. **`RCA-03` (`js/core/hub.js` + `css/components.css`):** Unificados trilho, superfícies, cabeçalhos e slots de favoritos nos 3 arquétipos (`technical`, `visual`, `utility`) para eliminar a ruptura visual a partir do módulo Mundo.
4. **`RCA-04` (`js/core/hub.js`):** Removido o botão favorito flutuante (`position: absolute`) de cima das ilustrações e movido para slot dedicado em `.hub-card-top-meta` em todas as famílias de cards.
5. **`RCA-05` (`css/components.css`):** Aplicado trilho unificado `max-width: 1320px; margin-inline: auto;` em `.home-editorial-page`, `.module-hub-view` e `.tool-page-view` com `min-width: 0` em todos os filhos Grid/Flex.
