# MERIDIAN — Matriz de QA Responsivo (`docs/IAS/RESPONSIVE_QA_MATRIX.md`)

## 1. Validação Automatizada (`node tests/run-tests.mjs`)
- **Suíte completa:** 54/54 PASS (incluindo contrato `preserveAspectRatio="xMidYMid meet"`, ausência de `scale(1.22)`, 14 módulos, 64 rotas únicas, paridade PT-BR/EN-US/ES-ES, zero `eval()`/`Function()`, 14 Skills e 10 `AGENTS.md` locais).

## 2. Cobertura de Contratos por Breakpoint
| Faixa | Resoluções | Contrato Aplicado em `css/components.css` | Status |
|---|---|---|---|
| Desktop Amplo / Padrão | `1920×1080`, `1366×768`, `1280×720` | Trilho `max-width: 1320px`, `.hub-card-featured` em Grid `42%/58%`, `.hub-card-visual` `16/10` + SVG `meet` | Implementado (CSS/Unit) |
| Tablet | `1024×768`, `768×1024` | Reflow `.hub-card-featured` para 1 coluna `<= 960px`, `.hub-grid-tech` 1 coluna `<= 820px` | Implementado (CSS/Unit) |
| Mobile | `430×932`, `390×844`, `360×800` | Preservação integral da Home e dos Hubs em 1 coluna com `min-width: 0` e zero overlap de favoritos | Implementado (CSS/Unit) |

## 3. Limitação Explícita de Ambiente (Transparência Radical)
A captura visual automatizada via Chrome remote debugging não está disponível no ambiente atual (`DevToolsActivePort` inativo). Nenhuma captura visual não executada foi declarada; a conferência visual ao vivo deve ser realizada diretamente em `https://pedromigu-el.github.io/meridian/` (`Ctrl+Shift+R`).
