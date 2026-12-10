# MERIDIAN — MASTER VISUAL AUDIT (Auditoria Forense)

**HEAD verificado:** `75b474b` (`main`)  
**Inventário real confirmado em `js/core/registry.js`:** 14 módulos + 64 ferramentas individuais + 14 Skills em `.agents/skills/`.

## Matriz de Decisão (Manter / Refatorar / Descartar)

| Área | Estado Anterior (`75b474b`) | Decisão | Ação Master IAS |
|---|---|---|---|
| **Home (`#/home`)** | Banner genérico + grade uniforme de 14 cards iguais | **Descartar & Reconstruir** | Hero editorial em dois tempos tipográficos + faixa horizontal de 14 módulos com snap + vitrines editoriais horizontais |
| **Hubs (14 Módulos)** | 3 arquétipos (`technical`, `visual`, `utility`) já sem glow/dot-grid | **Refatorar & Elevar** | Títulos editoriais em dois tempos, melhor ritmo macro e contenção tonal em Light/Dark |
| **64 Ferramentas** | Páginas isoladas com breadcrumb, emblema SVG e relacionadas | **Manter & Polir** | `tabular-nums` em resultados/tabelas, foco imediato na área operacional |
| **Skills (`.agents/skills/`)** | `meridian-ui-design` ainda citava `75-85%` full-bleed | **Expurgar & Unificar** | Remover qualquer menção legada a porcentagem universal de preenchimento |
| **Lógica & Cálculos** | 53/53 testes passando, 100% offline, 3 idiomas, zero `eval()` | **Manter Intacto** | Zero alteração em fórmulas matemáticas, elétricas, CSPRNG ou Diff Engine |
