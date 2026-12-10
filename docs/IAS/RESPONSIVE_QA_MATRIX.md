# MERIDIAN — Matriz de QA Responsivo (`docs/IAS/RESPONSIVE_QA_MATRIX.md`)

## 1. Validação Automatizada (`node tests/run-tests.mjs`)
- **Suíte completa:** **56/56 PASS** (incluindo unificação do padrão visual de cards em todos os 14 módulos sem `.hub-card-tech`/`.hub-card-utility`, subcategorias trilíngues em `electrical`, `science`, `world`, `everyday`, `converters` e `productivity`, ilustrações dedicadas `foodcompare`, `meal` editorial, `food` refinado e telemetria `mobility`/`mobcompare` sem carro geométrico, ausência da ilustração genérica `converter`, `preserveAspectRatio="xMidYMid meet"`, fundos foscas `#14181F`/`#161B22`, zero `<radialGradient>`, contraste WCAG AA em Light Mode e zero contradição nas 14 Skills).

## 2. Inspeção Real em Navegador (Google Chrome Headless — CDP)
Executada varredura automatizada de DOM, geometria computada (`scrollWidth <= innerWidth`), detecção de clipping de textos SVG (`getBoundingClientRect` vs container `<svg>`), validação de CTAs/cards unificados e erros de console em **15 rotas (Home + 14 módulos) × 7 perfis de viewport/tema = 105 verificações reais**:

| Faixa | Resolução / Tema | Rotas | Overflow X | SVGs Cortados | Erros Console | Status |
|---|---|---|---|---|---|---|
| **Desktop Amplo** | `1920 × 1080` (Dark & Light) | 15 × 2 | 0 | 0 | 0 | **PASS (Chrome)** |
| **Desktop Padrão** | `1366 × 768` (Dark & Light) | 15 × 2 | 0 | 0 | 0 | **PASS (Chrome)** |
| **Mobile Padrão** | `390 × 844` (Dark & Light) | 15 × 2 | 0 | 0 | 0 | **PASS (Chrome)** |
| **Mobile Compacto** | `360 × 800` (Dark) | 15 × 1 | 0 | 0 | 0 | **PASS (Chrome)** |

## 3. Evidências Visuais Reais Salvas em `docs/IAS/qa-shots/`
- `electrical_1366.png` — Módulo Elétrica (Dark, 1366×768) com cards visuais unificados, destaque full-width, subcategoria *"Calculadoras Elétricas (4)"* e SVGs de estúdio.
- `food_1366.png` — Módulo Food & Nutrição (Dark, 1366×768) com anel macro refinado, novo comparador lado a lado `foodcompare` e ficha editorial `meal`.
- `mobility_1366.png` — Módulo Mobilidade (Dark, 1366×768) com novo painel de telemetria `EV / FLEX / KM/L` e comparador `A × B`, sem carro geométrico.
- `science_light_1366.png` — Módulo Ciência (Light Mode, 1366×768) com subcategoria *"Cálculo & Geometria (3)"*, destaque full-width e contraste WCAG AA calibrado.
- `converters_1920.png` — Módulo Conversores (Dark, 1920×1080) sobre trilho `1320px`, subcategorias *"Dimensões & Massa (4)"* e *"Temperatura, Dados & Movimento (4)"* e SVGs dedicados.
- `everyday_1366.png` — Módulo Cotidiano (Dark, 1366×768) com subcategoria *"Compras, Culinária & Viagens (3)"* e SVGs de estúdio (`PRICE DELTA`, `CUP ↔ g · °C`, `ROUTE SPLIT`).
- `electrical_mobile_390.png` — Módulo Elétrica em Mobile `390×844` (Dark) com zero overflow horizontal e cabeçalho de subcategoria preservado.
- `food_mobile_390.png` — Módulo Food & Nutrição em Mobile `390×844` (Light) com zero overflow e contraste WCAG AA.
