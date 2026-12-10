# AGENTS.md — Regras Gerais de Desenvolvimento do MERIDIAN

## 1. Identidade do Projeto
- **Nome:** MERIDIAN
- **Slogan:** Everything you need. One place.
- **Propósito:** Plataforma digital profissional de ferramentas, calculadoras, conversores e recursos técnicos, com destaque para Engenharia Elétrica e manutenção, operando 100% localmente e offline.

## 2. Arquitetura e Stack Tecnológica
- **Core:** HTML5 semântico, CSS3 modular (Design Tokens + CSS Variables), JavaScript ES6+ (ES Modules nativos, sem bundler obrigatório).
- **Persistência:** `localStorage` para favoritos, histórico, tema e preferências, com suporte a exportação/importação JSON.
- **Gráficos e Mídia:** SVG inline para ícones e diagramas; HTML5 Canvas API para processamento local de imagens.
- **Restrições Estritas:**
  - Zero APIs pagas, backend externo, banco de dados externo ou CDNs obrigatórias.
  - Zero bibliotecas externas que comprometam o funcionamento offline.
  - Separação clara entre **UI** (`src/ui/`, `src/views/`), **Lógica de Cálculo** (`src/core/`, `src/modules/*/calc.js`) e **Dados Técnicos** (`src/data/`).

## 3. Skills Permanentes do Projeto (`.agents/skills/`) e Padrão IAS
A MERIDIAN possui um sistema permanente de Skills em `.agents/skills/` (documentado em `docs/SKILLS_ARCHITECTURE.md`). **Antes de executar qualquer tarefa, consulte `meridian-core` e carregue seletivamente apenas as Skills relevantes.** Para qualquer trabalho visual, o padrão **IAS — Human Premium Design Standard** (`ias-human-premium-design`, `ias-ux-ui-experience`, `ias-visual-assets`, `meridian-ui-design`) é obrigatório.

- `meridian-core` — Ponto de entrada central, arquitetura 3 níveis (14 módulos, 64 ferramentas) e matriz seletiva.
- `ias-human-premium-design` / `ias-ux-ui-experience` / `ias-visual-assets` / `meridian-ui-design` — Padrão IAS, direção de arte, UX/UI, ilustrações full-bleed e Design System.
- `frontend-development` / `tool-engineering` — Arquitetura Vanilla ES6+, roteamento 3 níveis e contratos das 64 ferramentas.
- `electrical-engineering` / `technical-reference-tables` / `science-math-precision` — Engenharia elétrica (NBR 5410/NR-10), tabelas técnicas e precisão científica/geométrica.
- `security-privacy` / `i18n-localization` / `testing-and-quality` / `performance-offline-governance` — CSPRNG/privacidade, trilíngue (`pt-BR`/`en-US`/`es-ES`), QA e governança offline-first.

## 4. Padrões de Qualidade Obrigatórios
1. **Zero funcionalidades falsas:** Nenhum botão decorativo ou mockado. Todo controle deve executar uma ação real.
2. **Validação rigorosa:** Rejeitar entradas inválidas (`NaN`, `Infinity`, negativos onde fisicamente impossível, divisão por zero) com mensagens claras no idioma ativo.
3. **Precisão e Unidades:** Exibir unidades corretas em todos os campos e resultados; evitar ruído de ponto flutuante (`0.30000000000000004`).
4. **Confiabilidade Técnica:** Nunca inventar valores normativos, coordenadas ou aeroportos. Sempre declarar fonte, norma, licença, condições de aplicação e status de validação.
5. **Segurança Frontend:** Proibido o uso de `eval()` e `Function()` para interpretar expressões do usuário (usar parser recursivo seguro). Senhas geradas/analisadas jamais são persistidas no `localStorage` ou histórico.
6. **Internacionalização Bilíngue (`pt-BR` / `en-US`):** Usar o motor centralizado `js/core/i18n.js` com `pt-BR` como idioma padrão e formatação regional via `Intl`.
7. **Desempenho e Lazy Loading:** Carregar módulos sob demanda via `import()` dinâmico com cache, usar event delegation e renderização progressiva em listas grandes (ex.: 590 cores, 177 países Natural Earth).
8. **Testes Reais:** Toda função de cálculo, i18n, geografia, cores e segurança deve ser coberta por testes automatizados em Node.js (`tests/run-tests.mjs`) e validada em navegador real (Desktop e Mobile).
