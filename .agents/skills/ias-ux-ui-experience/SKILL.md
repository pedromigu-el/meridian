---
name: ias-ux-ui-experience
description: Diretrizes IAS de UX/UI, arquitetura de informação em 3 níveis, jornadas de descoberta, acessibilidade WCAG, navegação por teclado, estados vazios e responsividade real (Desktop, Tablet e Mobile).
---

# Skill 03 — IAS: UX/UI & PRODUCT EXPERIENCE

## 0. Gatilhos de Carregamento Seletivo
- **Quando carregar:** Fluxos de navegação (3 níveis), formulários, busca global, acessibilidade WCAG, responsividade (`360px–1920px`) ou estados vazios/erro.
- **Quando NÃO carregar:** Ajustes puros de fórmula matemática, otimização de datasets estáticos ou workflows de deploy.
- **Handoffs:** `ias-human-premium-design` (direção de arte), `frontend-development` (DOM/eventos), `testing-and-quality` (QA).

## 1. Arquitetura de Navegação em 3 Níveis
1. **Nível 1 (`#/home`):** Descoberta imediata — Hero principal, busca global (`/`), favoritos, ferramentas em destaque, 14 cards visuais de módulos e histórico global com exclusão individual (`✕`).
2. **Nível 2 (`#/<modulo>`):** Central do módulo (`renderModuleHub`) — Hero editorial com CTA de rolagem suave + catálogo agrupado por subcategoria quando houver muitas ferramentas.
3. **Nível 3 (`#/<modulo>/<ferramenta>`):** Foco total na tarefa (`renderToolPageShell`) — Breadcrumb traduzido (`Início / Módulo / Ferramenta`), botão `← Voltar para <Módulo>`, emblema SVG contextual, botão Favoritar, estágio isolado da ferramenta e pílulas de ferramentas relacionadas.

## 2. Regras de Interação e Ergonomia
- **Seleção Visual quando apropriado:** Preferir cards clicáveis ou botões segmentados para escolhas visuais (figuras geométricas, modos de visualização do Diff, categorias) e manter `<select>` para listas longas (países, fusos IANA, 50 famílias de cores).
- **Feedback Imediato:** Todo botão de cópia, exportação, erro de validação ou ação destrutiva deve emitir feedback claro (toast ou banner contextual).
- **Estados Vazios:** Nunca deixar áreas em branco sem orientação; exibir estado vazio claro e, quando útil, botão *"Inserir Exemplo"* (ex.: Diff Studio).
- **Sem dependência exclusiva de cor:** Diferenças, alertas e status devem combinar cor + símbolo (`+`, `−`, `~`, `✓`, `✕`) + texto.

## 3. Responsividade Obrigatória (Desktop e Mobile como Cidadãos de Primeira Classe)
Validar layouts sem overflow horizontal (`scrollWidth <= innerWidth`) em 8 viewports: `1920×1080`, `1366×768`, `1280×720`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`.
- **Desktop nunca é mobile esticado:** Usar trilho máximo unificado (`max-width: 1320px`), `min-width: 0` em itens Grid/Flex, `.hub-card-featured` em linha dedicada full-width (`grid-column: 1 / -1`, `minmax(280px, 380px) minmax(0, 1fr)`) no primeiro item do primeiro grupo (`>= 3` ferramentas) para nunca ser esticado por cards irmãos, grades balanceadas sem colunas órfãs (`3` colunas `16:10` ou `.hub-grid-duo` `2` colunas `21:10`), e cabeçalhos de subcategoria (`.hub-group-head` com título + linha + contador) em módulos com múltiplos grupos.
- **Proibido esconder defeitos:** Nunca usar `overflow: hidden` para amputar SVGs vazando, alturas fixas arbitrárias (`height: 178px`) brigando com `aspect-ratio`, ou ocultação de conteúdo no desktop.

## 4. Acessibilidade (WCAG AA/AAA)
- Todos os cards interativos possuem `tabindex="0"`, `role="button"`, `aria-label` e suporte a `Enter`/`Space`.
- Labels explícitos (`<label for="...">`) em todos os inputs e selects; estados `:focus-visible` nítidos.
- Respeitar `@media (prefers-reduced-motion: reduce)` em todas as transições e animações.
