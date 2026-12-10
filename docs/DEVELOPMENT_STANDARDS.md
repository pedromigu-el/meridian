# MERIDIAN — Padrões de Desenvolvimento & Guia de Testes

Consulte também `docs/TESTING_GUIDE.md` para comandos detalhados.

## 1. Segurança e Privacidade (Inviolável)
- Zero `eval()`, zero `Function()`, zero `innerHTML` sem `escapeHtml()` em entradas do usuário.
- Toda aleatoriedade sensível usa `crypto.getRandomValues()` sem viés de módulo.
- Senhas geradas ou analisadas nunca entram em `localStorage`, histórico ou logs.

## 2. Precisão Matemática, Científica e Elétrica
- Rejeitar `NaN`, `Infinity`, negativos impossíveis e divisão por zero com mensagens claras no idioma ativo.
- Usar `formatNumber()` e `font-variant-numeric: tabular-nums` em resultados e tabelas.
- Normas brasileiras (`ABNT NBR 5410`, `NR-10`) mantêm identificação oficial e avisos de caráter educacional/preliminar.

## 3. Código Limpo & Offline-First
- Custo adicional estritamente **R$ 0,00**, zero CDNs obrigatórias, caminhos relativos compatíveis com GitHub Pages.
- Não poluir arquivos `.js`/`.css`/`.html` com blocos extensos de instruções para IA (essas vivem em `AGENTS.md`, `.agents/skills/` e `docs/`).
