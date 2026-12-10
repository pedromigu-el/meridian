# MERIDIAN — Consistência Visual Global (`docs/IAS/GLOBAL_VISUAL_CONSISTENCY.md`)

## 1. Espinha Dorsal Compartilhada pelos 14 Módulos
Todos os 14 módulos compartilham a mesma estrutura de produto sem perder sua identidade de disciplina:
- **Trilho Unificado:** `max-width: 1320px; margin-inline: auto;` em Home, 14 Hubs e 64 Ferramentas.
- **Hero de Estúdio Calibrado:** `padding: 28px 36px; margin-bottom: 28px;` trazendo o catálogo para a primeira dobra em `1366×768` e `1280×720`, com ilustrações foscas `#14181F` sem brilhos radiais decorativos.
- **Proteção Grid/Flex:** `min-width: 0` obrigatório em containers de texto e mídia.
- **Contrato SVG:** `preserveAspectRatio="xMidYMid meet"`, `CARD_BG()` fosco `#161B22` sem faixa flutuante e zero `scale(1.22)`.
- **Slot Dedicado de Favoritos:** `.hub-fav-inline` dentro de `.hub-card-top-meta` em todas as famílias de card.
- **Contraste WCAG AA em Light e Dark Mode:** calibração automática de acentos de módulo em `[data-theme="light"]`.

## 2. Os 3 Arquétipos Sobre o Mesmo Sistema
1. **Technical (`electrical`, `science`, `digital`, `converters`):** Cards horizontais compactos (`.hub-card-tech`, `120–139px`) em 2 colunas com miniatura esquemática `96×60px` (`meet`), título, descrição e seta `→`.
2. **Visual (`world`, `colors`, `food`, `image`):** Destaque editorial horizontal em linha dedicada full-width (`.hub-card-featured`, `grid-column: 1 / -1`, `~240px` altura, nunca esticado por cards irmãos) + grade balanceada de 2 colunas (`21/10` em `.hub-grid-duo` para `world`, `food`, `image`) ou 3 colunas (`16/10` para `colors`) sem colunas órfãs.
3. **Utility (`security`, `everyday`, `mobility`, `general`, `text`, `productivity`):** Cards de ação horizontais (`.hub-card-utility`, `~186px`) em 2 colunas (`.hub-grid-utility`) com preview `128px`, metadados, descrição direta e CTA em pílula — empilhando limpo no mobile.
