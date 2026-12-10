---
name: ias-visual-assets
description: Padrões IAS para criação de ilustrações SVG locais full-bleed (75-85% ocupação visual), viewBox, preserveAspectRatio, diagramas técnicos elétricos/geométricos e otimização offline-first.
---

# Skill 04 — IAS: VISUAL ASSETS & ILLUSTRATION

## 1. Regra de Ouro das Ilustrações de Cards
- **Ocupação Visual:** Toda ilustração de card e Hero deve preencher **75% a 85%+** da área visual disponível, sem margens mortas.
- **Full-Bleed Técnico:** Em `js/core/illustrations.js`, utilizar `preserveAspectRatio="xMidYMid slice"` com fundo integrado (`CARD_BG(accent)` contendo iluminação radial + grade técnica sutil) e container `.hub-card-visual` com `padding: 0` e SVG `width: 100%; height: 100%;`.
- **Zero Dependências Externas:** Todas as ilustrações devem ser SVG inline 100% locais e leves — nunca URLs externas, CDNs ou imagens pesadas sem necessidade.

## 2. Coerência Temática e Diferenciação
- Cada ferramenta deve ter composição visual fiel ao seu domínio:
  - Elétrica: circuitos (V=I·R), medidores kWh, seção mm², motores M3~, ligações estrela/triângulo, contatores K1.
  - Ciência: calculadora física, binário/hex, sólidos 2D/3D, ondas senoidais, manômetro.
  - Digital: matriz QR, `{ JSON }`, dois documentos lado a lado com `+`/`−`.
  - Segurança: caracteres CSPRNG, frase-senha, medidor de força `92/100`.
- **Proibido:** Usar emojis como substitutos de ícones técnicos em ilustrações ou diagramas.

## 3. Padrão para Diagramas Técnicos (Elétrica & Geometria)
- Margens internas generosas para impedir sobreposição de rótulos (`L1`, `L2`, `L3`, terminais `1–12`, `K1/K2/K3`, dimensões `r`, `b`, `h`).
- Separação visual clara entre circuito de potência e comando, alimentação, pontes e enrolamentos.
- Todos os SVGs decorativos levam `aria-hidden="true"`; SVGs informativos levam título/descrição acessível.
