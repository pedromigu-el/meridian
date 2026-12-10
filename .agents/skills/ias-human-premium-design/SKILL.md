---
name: ias-human-premium-design
description: Padrão oficial IAS — Human Premium Design Standard do MERIDIAN. Obrigatório em toda criação ou alteração visual: direção de arte, originalidade, hierarquia tipográfica, composição editorial, 11 referências de mercado e critérios anti-template-IA.
---

# Skill 02 — IAS: HUMAN PREMIUM DESIGN STANDARD

## 0. Gatilhos de Carregamento Seletivo
- **Quando carregar:** Redesign de Home/módulos/ferramentas, criação de novos componentes visuais, auditoria de direção de arte ou revisão estética.
- **Quando NÃO carregar:** Correção pura de cálculo matemático/elétrico, tradução isolada de strings ou ajuste exclusivo de `localStorage`/testes unitários.
- **Handoffs:** Acione `ias-ux-ui-experience` (fluxos/acessibilidade), `ias-visual-assets` (SVGs/ícones) e `meridian-ui-design` (tokens CSS).

## 1. Filosofia Central
**IAS (Human Premium Design Standard)** é o padrão permanente de direção de arte do MERIDIAN. Toda tela deve parecer concebida por uma equipe sênior de design de produto e engenharia de interface — nunca por um template genérico.

### Pilares Obrigatórios
1. **Originalidade com Identidade:** Preservar grafite (`#15191F`), superfícies (`#222933`) e amarelo institucional (`#F5CB45`) combinados às 14 paletas assinadas de módulo (`[data-module="..."]`).
2. **Composição Orientada ao Conteúdo (Content-Driven Design & Restraint):** A composição e o tamanho da ilustração são determinados pela função da ferramenta — **nunca** por uma regra universal de preenchimento de espaço. Módulos técnicos (`electrical`, `science`, `digital`, `converters`) usam arquétipo técnico compacto (precisão Linear/Stripe); módulos visuais (`colors`, `world`, `food`, `image`) usam arquétipo editorial visual; módulos utilitários usam arquétipo de decisão rápida.
3. **Contenção Visual (Restraint):** Proibido acumular grades de fundo, brilhos radiais decorativos, sombras pesadas e bordas neon simultâneas. Premium significa precisão tipográfica, superfícies foscas limpas e hierarquia clara.
4. **Funcionalidade acima de Decoração:** Nenhum efeito visual pode prejudicar leitura, contraste WCAG ou performance em dispositivos modestos.

## 2. O que o IAS Rejeita Explicitamente
- **Proibido:** Aparência de "template de IA" (caixas roxas/azuis genéricas idênticas, glassmorphism excessivo, sombras difusas exageradas, emojis substituindo ícones profissionais).
- **Proibido:** Repetir a mesma grade uniforme e o mesmo ícone genérico para ferramentas distintas.
- **Proibido:** Transformar toda a interface em blocos amarelos; o amarelo é destaque cirúrgico.
- **Proibido:** Declarar melhoria visual concluída apenas por ajustes cosméticos mínimos de borda ou sombra.

## 3. Tradução das 11 Referências de Excelência para o MERIDIAN
- **Apple:** Arte protagonista, narrativa de produto nos Heroes, espaço negativo generoso, tipografia marcante.
- **Spotify:** Personalidade cromática por módulo, contraste expressivo, descoberta visual.
- **Stripe:** Clareza na apresentação de conceitos técnicos complexos, diagramas limpos, precisão de formulários.
- **Linear:** Minimalismo funcional, microinterações rápidas (`150–220ms`), foco no teclado e precisão de alinhamento.
- **Vercel:** Geometria arquitetônica, grades sutis de fundo, profundidade por camadas sem ruído.
- **Cloudflare:** Comunicação técnica confiável, diagramas claros e identidade de engenharia.
- **Airbnb:** Enquadramento visual impecável de cards (`slice`/proporção) e navegação intuitiva.
- **Google / Meta:** Simplicidade, consistência entre 14 módulos e acessibilidade universal.
- **Amazon / Wikipedia:** Organização de grandes catálogos (590 cores, 177 países, 64 ferramentas) com busca, filtros e legibilidade.

## 4. Exemplos de Decisões (Correto vs. Incorreto)
- **Correto:** Card Bento em destaque (2 colunas no desktop) + cards full-bleed (`height: 178px`, `padding: 0`, SVG `100% × 100%`) com paleta própria do módulo e CTA em pílula.
- **Incorreto:** Card com `padding: 24px` ao redor de um ícone de `48px` centralizado num fundo cinza plano.
- **Correto:** Calculadora Geométrica com 12 cards SVG clicáveis e campos dinâmicos (`Raio r`, `Altura h`).
- **Incorreto:** Dropdown genérico com campos fixos `"Dimensão A"`, `"Dimensão B"`, `"Dimensão C"`.

## 5. Checklist de Aprovação IAS
- [ ] A hierarquia visual (Hero → Catálogo → Card → CTA) é imediata em 2 segundos?
- [ ] As ilustrações ocupam 75%–85%+ da área visual sem distorção?
- [ ] Existe variedade intencional (ex.: card destaque Bento, grade duo para 2 ferramentas) sem perder consistência?
- [ ] Funciona com contraste AA/AAA nos temas escuro e claro e respeita `prefers-reduced-motion`?
