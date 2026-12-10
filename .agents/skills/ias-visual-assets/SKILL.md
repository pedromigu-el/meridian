---
name: ias-visual-assets
description: Padrões IAS para criação de ilustrações SVG locais full-bleed (75-85% ocupação visual), viewBox, preserveAspectRatio, diagramas técnicos elétricos/geométricos e otimização offline-first.
---

# Skill 04 — IAS: VISUAL ASSETS & ILLUSTRATION

## 1. Regra de Ouro: Composição Orientada ao Conteúdo (Sem Preenchimento Artificial)
- **A composição é determinada pelo conteúdo, pela função e pela direção de arte — nunca pelo desejo de preencher espaço.**
- Não existe uma porcentagem universal de ocupação visual:
  - Em **módulos técnicos** (`electrical`, `science`, `digital`, `converters`), usar miniaturas técnicas compactas e limpas (`88×58px`) ao lado da hierarquia tipográfica, eliminando ruído decorativo.
  - Em **módulos visuais** (`colors`, `world`, `food`, `image`), usar palcos visuais calmos e superfícies foscas (`#161B22`) sem grades de pontos nem brilhos radiais repetitivos.
- **Zero Dependências Externas:** Todas as ilustrações devem ser SVG inline 100% locais e leves.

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
