# MERIDIAN — Matriz de QA Responsivo (`docs/IAS/RESPONSIVE_QA_MATRIX.md`)

## 1. Validação Automatizada (`node tests/run-tests.mjs`)
- **Suíte completa:** 55/55 PASS (incluindo portabilidade de caminhos, contrato `preserveAspectRatio="xMidYMid meet"`, ausência de `scale(1.22)`, paridade de ícones dos 14 módulos, ilustração dedicada `tzconverter`, zero `<radialGradient>` em Heroes, contrato dos 3 arquétipos em `css/components.css` e zero contradição nas 14 Skills).

## 2. Inspeção Real em Navegador (Chromium 156 Headless)
Executada varredura real de DOM, geometria computada, console e screenshots em **15 rotas (Home + 14 módulos) × 8 viewports = 120 verificações**, além de 8 ferramentas representativas de Nível 3, Light/Dark Mode e 3 idiomas (`pt-BR`, `en-US`, `es-ES`):

| Faixa | Resoluções Validadas | Overflow X | SVGs Cortados | Ícones Ausentes | Erros Console | Status |
|---|---|---|---|---|---|---|
| **Desktop Amplo** | `1920 × 1080` | 0 | 0 | 0 | 0 | **PASS (Chromium)** |
| **Desktop Padrão** | `1366 × 768` | 0 | 0 | 0 | 0 | **PASS (Chromium)** |
| **Notebook** | `1280 × 720` | 0 | 0 | 0 | 0 | **PASS (Chromium)** |
| **Tablet Horizontal** | `1024 × 768` | 0 | 0 | 0 | 0 | **PASS (Chromium)** |
| **Tablet Vertical** | `768 × 1024` | 0 | 0 | 0 | 0 | **PASS (Chromium)** |
| **Mobile Grande** | `430 × 932` | 0 | 0 | 0 | 0 | **PASS (Chromium)** |
| **Mobile Padrão** | `390 × 844` | 0 | 0 | 0 | 0 | **PASS (Chromium)** |
| **Mobile Compacto** | `360 × 800` | 0 | 0 | 0 | 0 | **PASS (Chromium)** |

## 3. Evidências Visuais Reais Salvas em `docs/IAS/qa-shots/`
- `world_catalog_1366.png` — Módulo Mundo com destaque full-width (`240px`), nova ilustração `tzconverter` e cards balanceados.
- `colors_catalog_1366.png` — Módulo Cores com destaque full-width e 3 cards alinhados sem coluna órfã.
- `security_catalog_1366.png` — Módulo Segurança com novo arquétipo `.hub-card-utility` (`186px`).
- `world_light_catalog_1366.png` — Modo Claro com contraste WCAG AA calibrado.
- `world_mobile_390.png` — Mobile 390×844 preservado sem regressões.
