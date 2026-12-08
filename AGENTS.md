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

## 3. Skills do Projeto (`.agents/skills/`)
Consulte e siga a Skill correspondente à natureza da tarefa:
- `meridian-ui-design` — Paleta de cores, tipografia, componentes, responsividade, temas escuro/claro e acessibilidade.
- `frontend-development` — Arquitetura modular JS/CSS, roteamento SPA hash-based, estado global, LocalStorage, pesquisa e performance.
- `electrical-engineering` — Fórmulas elétricas, validações físicas, dimensionamento preliminar de condutores (NBR 5410) e alertas de segurança.
- `technical-reference-tables` — Estrutura, proveniência, classificação de confiabilidade e filtros das tabelas técnicas.
- `testing-and-quality` — Testes unitários matemáticos, validação de entradas, testes de UI/responsividade e verificação no navegador.

## 4. Padrões de Qualidade Obrigatórios
1. **Zero funcionalidades falsas:** Nenhum botão decorativo ou mockado. Todo controle deve executar uma ação real.
2. **Validação rigorosa:** Rejeitar entradas inválidas (`NaN`, `Infinity`, negativos onde fisicamente impossível, divisão por zero) com mensagens claras no idioma ativo.
3. **Precisão e Unidades:** Exibir unidades corretas em todos os campos e resultados; evitar ruído de ponto flutuante (`0.30000000000000004`).
4. **Confiabilidade Técnica:** Nunca inventar valores normativos, coordenadas ou aeroportos. Sempre declarar fonte, norma, licença, condições de aplicação e status de validação.
5. **Segurança Frontend:** Proibido o uso de `eval()` e `Function()` para interpretar expressões do usuário (usar parser recursivo seguro). Senhas geradas/analisadas jamais são persistidas no `localStorage` ou histórico.
6. **Internacionalização Bilíngue (`pt-BR` / `en-US`):** Usar o motor centralizado `js/core/i18n.js` com `pt-BR` como idioma padrão e formatação regional via `Intl`.
7. **Desempenho e Lazy Loading:** Carregar módulos sob demanda via `import()` dinâmico com cache, usar event delegation e renderização progressiva em listas grandes (ex.: 590 cores, 177 países Natural Earth).
8. **Testes Reais:** Toda função de cálculo, i18n, geografia, cores e segurança deve ser coberta por testes automatizados em Node.js (`tests/run-tests.mjs`) e validada em navegador real (Desktop e Mobile).
