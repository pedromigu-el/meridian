# MERIDIAN — Consistência Visual Global (`docs/IAS/GLOBAL_VISUAL_CONSISTENCY.md`)

## 1. Espinha Dorsal Compartilhada pelos 14 Módulos
Todos os 14 módulos compartilham a mesma estrutura de produto sem perder sua identidade de disciplina:
- **Trilho Unificado:** `max-width: 1320px; margin-inline: auto;` em Home, 14 Hubs e 64 Ferramentas.
- **Hero de Estúdio Calibrado:** `padding: 28px 36px; margin-bottom: 28px;` trazendo o catálogo para a primeira dobra em `1366×768` e `1280×720`, com ilustrações foscas `#14181F` sem brilhos radiais decorativos.
- **Proteção Grid/Flex:** `min-width: 0` obrigatório em containers de texto e mídia.
- **Contrato SVG:** `preserveAspectRatio="xMidYMid meet"`, `CARD_BG()` fosco `#161B22` sem faixa flutuante e zero `scale(1.22)`.
- **Slot Dedicado de Favoritos:** `.hub-fav-inline` dentro de `.hub-card-top-meta` em todas as famílias de card.
- **Contraste WCAG AA em Light e Dark Mode:** calibração automática de acentos de módulo em `[data-theme="light"]`.

## 2. Padrão Visual Unificado com Divisão por Subcategorias nos 14 Módulos
Todos os 14 módulos compartilham a mesma família visual de cards de estúdio (modelo de referência *Food & Nutrição*), eliminando a ruptura entre cards compactos sem botão, cards laterais e cards verticais:
1. **Card Destaque Horizontal Full-Width (`.hub-card-featured`):** Aplicado automaticamente ao primeiro item do primeiro grupo sempre que o grupo possuir `>= 3` ferramentas (`grid-column: 1 / -1`, `minmax(280px, 380px) minmax(0, 1fr)`), mantendo proporção equilibrada sem jamais ser esticado por cards irmãos.
2. **Cards Visuais de Estúdio (`.hub-tool-card`):** Palco superior fosco (`#161B22`, `aspect-ratio: 16 / 10` em 3 colunas ou `21 / 10` em `.hub-grid-duo` para grupos de 2 ou 4 cards regulares, garantindo zero colunas órfãs), eyebrow de subcategoria, botão de favorito inline no topo (`.hub-fav-inline`), título, descrição e CTA em pílula *"Abrir ferramenta →"* (traduzido em `pt-BR`, `en-US` e `es-ES`).
3. **Divisão Clara por Subcategorias (`.hub-group-head`):** Cabeçalho padronizado com título + linha horizontal contínua (`::after`) + contador tabular de ferramentas (`.hub-group-count`), presente em todos os módulos com múltiplos grupos (`electrical`, `science`, `world`, `everyday`, `converters`, `productivity`) nos 3 idiomas.
