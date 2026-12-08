---
name: frontend-development
description: Padrões de arquitetura frontend, organização de módulos ES6, roteamento SPA, LocalStorage, pesquisa global e processamento offline do MERIDIAN.
---

# MERIDIAN Frontend Development Skill

## 1. Estrutura de Diretórios
```
index.html
css/
  tokens.css          # Variáveis de tema (dark/light) e tipografia
  base.css            # Reset, layout principal, sidebar, header
  components.css      # Cards, inputs, botões, tabelas, toasts, modais
  modules.css         # Estilos específicos (Elétrica, Imagem, Produtividade)
js/
  app.js              # Bootstrap da aplicação, roteador e eventos globais
  core/
    storage.js        # LocalStorage (favoritos, histórico, tema, export/import JSON)
    router.js         # Roteamento hash (#/categoria/ferramenta)
    registry.js       # Catálogo central de todas as ferramentas e metadados de busca
    utils.js          # Formatação numérica, clipboard, sanitização HTML, debounce
    icons.js          # Biblioteca de ícones SVG inline
  data/
    electrical-tables.js  # Dados técnicos normativos/referência com metadados de fonte
  modules/
    electrical/
      calc.js         # Lógica pura de cálculos elétricos (testável em Node.js)
      sizing.js       # Motor de dimensionamento preliminar de condutores
      ui.js           # Interface das calculadoras, tabelas, motores e fórmulas
    general/
      calc.js         # Lógica pura das calculadoras gerais
      ui.js           # Interface
    converters/
      calc.js         # Lógica pura de conversão de unidades
      ui.js           # Interface
    text/
      calc.js         # Lógica pura de ferramentas de texto + Web Crypto senhas
      ui.js           # Interface
    productivity/
      calc.js         # Lógica pura de datas e tempo
      ui.js           # Interface (inclui cronômetro e temporizador)
    image/
      ui.js           # Processamento via Canvas API + conversor HEX/RGB
tests/
  run-tests.mjs       # Suíte automatizada de testes matemáticos e de validação (Node.js)
```

## 2. Regras de Implementação
- **Sem dependências de CDN:** Todo CSS, JS, SVG e JSON geográfico (`world-geo.json`) é local.
- **Lazy Loading:** `js/app.js` carrega módulos de página sob demanda via `import()` com cache e proteção contra *race conditions*.
- **Lógica Pura Separada:** Todos os arquivos `calc.js`, `sizing.js`, `parser.js` e `qrcode.js` são módulos ES puros sem acesso ao `document`/`window`, testáveis diretamente em Node.js.
- **Segurança DOM & Parser:** Proibido `eval()` e `Function()`; usar `escapeHtml()` ao interpolar conteúdo dinâmico em `innerHTML`.
- **Internacionalização:** Centralizada em `js/core/i18n.js` + `js/i18n/pt-BR.js` + `js/i18n/en-US.js` + `js/i18n/en-US-phrases.js`. `localizeDOM()` ignora `INPUT`, `TEXTAREA`, `CODE`, `PRE` e valores numéricos.
- **Acessibilidade:** Labels associados (`for`/`id`), `:focus-visible`, `prefers-reduced-motion`, `aria-label` em controles de ícone, atalhos `/` e `Escape`.
- **Persistência:** Prefixo `meridian_v1_` no `localStorage` (favoritos, histórico, tema, idioma, eventos). Senhas nunca são persistidas.
