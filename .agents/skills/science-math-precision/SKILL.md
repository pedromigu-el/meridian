---
name: science-math-precision
description: Padrões de precisão matemática, científica e geométrica do MERIDIAN: parser seguro sem eval(), Calculadora Científica física (DEG/RAD/SHIFT), Geometria Visual 2D/3D, Bases Numéricas BigInt, Resistores, Ondas, Pressão e Energia.
---

# Skill 08 — SCIENCE & MATHEMATICAL PRECISION

## 1. Regras Matemáticas e de Parser
- **Zero `eval()` / `Function()`:** Expressões matemáticas devem usar exclusivamente o parser recursivo seguro (`js/modules/science/parser.js`).
- **Modos Angulares:** Suporte explícito a `DEG` e `RAD` com indicadores visuais na tela da calculadora científica física (`MERIDIAN FX-SCIENTIFIC`).
- **Bases Numéricas:** Usar `BigInt` para conversões precisas entre `BIN`, `OCT`, `DEC` e `HEX` sem perda de precisão acima de `2^53`.

## 2. Geometria Visual 2D e 3D
- Utilizar o **Estúdio Visual de Geometria** (`GEO_SHAPES` em `js/modules/science/ui.js`): 12 cards SVG clicáveis (6 figuras 2D + 6 sólidos 3D), campos dinâmicos com nomes reais das grandezas (`Raio r`, `Altura h`, `Base Maior B`, `Diagonal Maior D`, `Aresta a`), seletor de unidade (`mm`, `cm`, `m`, `in`) e diagrama SVG ao vivo.
- Nunca voltar a usar dropdown genérico com `"Dimensão A / B / C"`.
