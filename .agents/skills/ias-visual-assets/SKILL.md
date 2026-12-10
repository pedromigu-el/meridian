---
name: ias-visual-assets
description: Padrões IAS Master para ilustrações SVG locais orientadas ao conteúdo (sem porcentagem fixa), diagramas técnicos elétricos/geométricos, contenção visual e otimização offline-first.
---

# Skill 04 — IAS: VISUAL ASSETS & ILLUSTRATION

## 0. Gatilhos de Carregamento Seletivo
- **Quando carregar:** Criação ou revisão de ilustrações em `js/core/illustrations.js`, ícones em `js/core/icons.js`, diagramas elétricos (`motors-diagrams.js`) ou figuras geométricas (`science/ui.js`).
- **Quando NÃO carregar:** Edição pura de lógica de cálculo, traduções ou políticas de segurança/CSPRNG.
- **Handoffs:** `ias-human-premium-design` (direção de arte) e `electrical-engineering` (quando o diagrama for elétrico).

## 1. Regra de Ouro: Composição Orientada ao Conteúdo (Sem Preenchimento Artificial)
- **A composição é determinada pelo conteúdo, pela função e pela direção de arte — nunca pelo desejo de preencher espaço.**
- Não existe uma porcentagem universal de ocupação visual:
  - Em todos os 14 módulos, os cards visuais unificados (`.hub-tool-card` e `.hub-card-featured`) usam palcos foscas limpos (`#161B22` nos cards `16:10`/`21:10` e `#14181F` nos Heroes `16:9`) com composições de estúdio Apple/Linear orientadas ao conteúdo real da ferramenta, sem grades de pontos nem brilhos radiais repetitivos.
- **Enquadramento Íntegro (`RCA-01`):** Usar `preserveAspectRatio="xMidYMid meet"` em `SVG_BASE` e **nunca** aplicar `scale(1.22)` artificial nem `slice` cego em diagramas/cartografias/amostras que contenham textos ou dados.
- **Zero Colisão com Controles (`RCA-04`):** Nunca posicionar botões flutuantes (`position: absolute`) sobre áreas de texto/rótulos de um SVG.
- **Superfície Limpa Sem Costura:** `CARD_BG()` usa fundo fosco `#161B22` sem faixa flutuante interna, e `getHeroIllustration()` usa `#14181F` fosco sem `<radialGradient>` decorativo; todos os 14 módulos em `registry.js` possuem ícone correspondente em `js/core/icons.js`.
- **Zero Dependências Externas:** Todas as ilustrações devem ser SVG inline 100% locais e leves.

## 2. Coerência Temática e Diferenciação
- Cada ferramenta deve ter composição visual fiel ao seu domínio:
  - Elétrica: circuitos (V=I·R), medidores kWh, seção mm², motores M3~, ligações estrela/triângulo, contatores K1.
  - Ciência: calculadora física, binário/hex, sólidos 2D/3D, ondas senoidais, manômetro.
  - Digital: matriz QR, `{ JSON }`, dois documentos lado a lado com `+`/`−`.
  - Segurança: painel CSPRNG com entropia, chips de frase-senha e medidor de força `92/100`.
  - Food & Nutrição: anel macro segmentado com legenda técnica (`food`), comparador lado a lado `ITEM A × ITEM B` (`foodcompare`) e ficha nutricional editorial com barras rotuladas `PROT/CARB/GORD` (`meal`).
  - Mobilidade: painel de telemetria e eficiência energética estilo estúdio (`mobility`: curva de autonomia + comparação tabular `EV / FLEX / KM/L`) e comparador de cenários `A × B` (`mobcompare`), proibindo desenhos infantis de carros geométricos.
- **Proibido (Regra Anti-Símbolo Preguiçoso):**
  - Usar emojis como substitutos de ícones técnicos.
  - Usar desenhos simplistas/infantis (carro geométrico, roleta rudimentar de 4 fatias, calendário solto `31`, montanha de triângulos) ou textos/setas soltas sem enquadramento de estúdio (`-30%`, `Aa`, `{ JSON }`, setas genéricas).
  - Usar relógio gigante ou setas genéricas no módulo Mundo (usar cartografia limpa, coordenadas e telemetria `GRU -03:00` / `TYO +09:00`).
  - Usar barras coloridas gigantes sem contexto ou 3 círculos sobrepostos no módulo Cores (usar cartões de amostra com códigos `#HEX` / `OKLCH` / `WCAG`).
  - Usar átomo caricato em Ciência ou raio isolado em Elétrica (usar curvas `f(x)`, diagramas e esquemas reais).

## 3. Padrão para Diagramas Técnicos (Elétrica & Geometria)
- Margens internas generosas para impedir sobreposição de rótulos (`L1`, `L2`, `L3`, terminais `1–12`, `K1/K2/K3`, dimensões `r`, `b`, `h`).
- Separação visual clara entre circuito de potência e comando, alimentação, pontes e enrolamentos.
- Todos os SVGs decorativos levam `aria-hidden="true"`; SVGs informativos levam título/descrição acessível.
