---
name: testing-and-quality
description: Padrões de testes automatizados (tests/run-tests.mjs), cobertura de cálculos, Diff Studio, segurança, paridade trilíngue, auditoria de Skills, validação em navegador e regra absoluta de honestidade.
---

# Skill 11 — TESTING & QUALITY ASSURANCE

## 0. Gatilhos de Carregamento Seletivo
- **Quando carregar:** Antes de qualquer commit/push, ao criar novas ferramentas/cálculos, ao corrigir bugs ou ao executar auditoria de regressão/i18n/segurança/QA visual.
- **Quando NÃO carregar:** Fase inicial puramente exploratória antes de planejar alterações.
- **Handoffs:** `meridian-core` (critérios globais), `performance-offline-governance` (publicação GitHub Pages).

## 1. Suíte Automatizada Obrigatória (`node tests/run-tests.mjs`)
- Executar `node tests/run-tests.mjs` antes de qualquer commit (52+ testes usando `node:assert/strict`, zero dependências externas).
- Cobertura mínima obrigatória:
  - Cálculos elétricos, NBR 5410, motores e diagramas SVG.
  - Parser científico seguro, Geometria 2D/3D, Bases BigInt, Resistores, Ondas, Pressão e Energia.
  - World (IANA, Natural Earth 177 países, 62+ aeroportos IATA/ICAO), Colors (590 cores OKLCH, 8 técnicas + 32 inspirações + 23 moda determinísticas), Food (100+ alimentos), Everyday, Mobility, Image PDF 1.4.
  - Diff Studio Profissional (Myers/LCS, intra-linha, opções, XSS, Unicode, textos grandes 500+ linhas, TXT/HTML).
  - Segurança estática (zero `eval()`/`Function()` em `js/`), paridade 100% `pt-BR`/`en-US`/`es-ES`, arquitetura 3 níveis (14 hubs, 64 rotas) e cobertura de `docs/QUALITY_AUDIT.md` e `docs/VISUAL_AUDIT.md`.

## 2. Validação Visual e Regra Absoluta de Honestidade
- Sempre que navegador automatizado (Chromium/Chrome) estiver disponível, validar os 8 viewports obrigatórios (`1920×1080`, `1366×768`, `1280×720`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`), Light/Dark Mode e os 3 idiomas com 0 erros de console, 0 overflow horizontal e 0 SVGs cortados.
- **Regra de Honestidade:** Nunca declarar validação visual em navegador como concluída se o navegador não pôde ser conectado; registrar a limitação explicitamente.
