# MERIDIAN — MASTER VISUAL QA (`docs/IAS/MASTER_VISUAL_QA.md`)

## 1. Suíte Automatizada (`node tests/run-tests.mjs`)
- **Resultado:** **53 / 53 PASS** (zero falhas, zero `eval()`/`Function()`, 100% paridade PT-BR / EN-US / ES-ES, 14 módulos, 64 rotas individuais, 14 Skills permanentes válidas).

## 2. Comparação Antes (`75b474b`) × Depois (Operação Master IAS)
- **Removido:** Banner genérico da Home, grade uniforme de 14 cards repetitivos, menções legadas a porcentagem fixa `75–85%` em `meridian-ui-design/SKILL.md` e `ias-visual-assets/SKILL.md`.
- **Reconstruído do zero:** Home Editorial (`#/home`) com abertura em dois tempos tipográficos (`.editorial-lead` + `.editorial-sub`), faixa horizontal rolável com snap dos 14 módulos (`.home-cat-rail`) e vitrine horizontal curada de instrumentos (`.home-showcase-rail`).
- **Aprimorado:** Precisão numérica `font-variant-numeric: tabular-nums` em resultados, tabelas e Diff Studio; 3 arquétipos de Hub (`technical`, `visual`, `utility`) sem ruído decorativo.
- **Preservado:** 100% da lógica de cálculo, 64 ferramentas, 3 idiomas, temas Light/Dark, offline-first e R$ 0,00.

## 3. Ambiente de Inspeção Visual
- Navegador local detectado: `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`.
- Captura automatizada via Chrome remote debugging permanece pendente de habilitação da porta `DevToolsActivePort` no ambiente; validação ao vivo disponível em `https://pedromigu-el.github.io/meridian/`.
