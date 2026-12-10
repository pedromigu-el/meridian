# MERIDIAN — Consistência Visual Global (`docs/IAS/GLOBAL_VISUAL_CONSISTENCY.md`)

## 1. Contrato Visual Compartilhado pelos 14 Módulos
Todos os 14 módulos compartilham a mesma espinha dorsal sem perder sua personalidade de domínio:
- **Trilho de Página Unificado:** `max-width: 1320px; margin-inline: auto;` em Home, 14 Hubs e 64 Ferramentas.
- **Proteção Grid/Flex:** `min-width: 0` obrigatório em containers de texto e mídia para impedir estouro horizontal.
- **Contrato de SVG (`js/core/illustrations.js`):** `preserveAspectRatio="xMidYMid meet"` com `viewBox` limpo e zero zoom artificial (`scale(1.22)` removido) — garantindo enquadramento integral de textos, diagramas, mapas e amostras em qualquer proporção de card.
- **Slot Dedicado de Favoritos:** Em todas as famílias de card (`technical`, `visual`, `utility`, `featured`), o botão de favorito reside em `.hub-card-top-meta` ao lado do eyebrow — nunca sobrepondo ilustrações.

## 2. Os 3 Arquétipos Sobre o Mesmo Sistema
- **Technical (`electrical`, `science`, `digital`, `converters`):** Cards técnicos horizontais em 2 colunas com miniatura esquemática limpa (`96×60px`, `meet`), título, descrição e seta.
- **Visual (`colors`, `world`, `food`, `image`):** Card destaque horizontal balanceado em grid (`42% / 58%`) no desktop + cards visuais com palco `aspect-ratio: 16 / 10` e `meet`.
- **Utility (`security`, `everyday`, `mobility`, `general`, `text`, `productivity`):** Mesmo contrato editorial limpo para acesso rápido e imediato.
