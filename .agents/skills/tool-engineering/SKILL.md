---
name: tool-engineering
description: Padrões de engenharia para construir e manter as 64 ferramentas individuais do MERIDIAN: contratos entrada/saída, validação rigorosa, precisão numérica, fórmulas, exportações e standalone mode.
---

# Skill 06 — MERIDIAN FUNCTIONALITY & TOOL ENGINEERING

## 1. Separação Arquitetural Obrigatória
Cada ferramenta deve separar:
1. **Lógica Pura (`calc.js` / `diff-engine.js` / `palettes.js` / `parser.js`):** 100% independente do DOM, importável e testável em Node.js (`tests/run-tests.mjs`).
2. **Dados Técnicos (`js/data/*.js`):** Imutáveis, com fonte, norma/licença e revisão documentadas.
3. **Interface (`ui.js`):** Suporta `{ standalone: true }` para renderização exclusiva na página Nível 3 (`#/<modulo>/<ferramenta>`).

## 2. Contratos de Validação e Precisão
- Rejeitar `NaN`, `Infinity`, strings vazias, divisão por zero e valores fisicamente impossíveis (ex.: resistência `<= 0`, comprimento negativo) com mensagens claras no idioma ativo.
- Evitar ruído de ponto flutuante (`0.30000000000000004`) usando `formatNumber(val, decimals)`.
- Sempre exibir a **unidade de medida** nos campos e resultados, e a **fórmula utilizada** em calculadoras técnicas.
- Exportações locais (JSON, CSV, TXT, HTML, PNG, SVG, PDF 1.4) devem ser 100% client-side com `Blob` + `URL.createObjectURL` e revogação do URL após download.

## 3. Registro Obrigatório em `js/core/registry.js`
Toda nova ferramenta deve possuir: `id` único, `category`, `route` única (`<cat>/<slug>`), `illustration`, `name`/`nameEn`/`nameEs`, `desc`/`descEn`/`descEs` e `keywords`.
