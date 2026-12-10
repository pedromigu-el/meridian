---
name: i18n-localization
description: Padrões de internacionalização completa do MERIDIAN em 3 idiomas (pt-BR, en-US, es-ES): motor js/core/i18n.js, 100% paridade de chaves, pureza linguística total (UI, SVGs, badges, diagramas e dados), formatação regional via Intl e bandeiras SVG embutidas.
---

# Skill 10 — INTERNATIONALIZATION & LOCALIZATION (PT-BR / EN-US / ES-ES)

## 1. Arquitetura Trilíngue e Pureza Linguística Total
- Idiomas suportados: **Português brasileiro (`pt-BR`, padrão)**, **Inglês americano (`en-US`)** e **Espanhol da Espanha (`es-ES`)**.
- Dicionários em `js/i18n/pt-BR.js`, `js/i18n/en-US.js` e `js/i18n/es-ES.js` com **100% de paridade de chaves** (validado automaticamente por `auditTranslations()` em `tests/run-tests.mjs`), além do helper `L(pt, en, es, locale)` em `js/core/i18n.js`.
- Metadados de módulos e ferramentas em `js/core/registry.js` devem sempre incluir os 3 campos: `name`/`nameEn`/`nameEs`, `desc`/`descEn`/`descEs`, `heroTitle`/`heroTitleEn`/`heroTitleEs`, `heroDesc`/`heroDescEn`/`heroDescEs`, `groupLabel`/`groupLabelEn`/`groupLabelEs`.
- **Regra Permanente de Pureza Linguística Total (Cláusula Zero de Vazamento):**
  - **100% da interface visível** (shell, sidebar, topbar, busca, favoritos, histórico, modais, toasts, estados vazios, placeholders, opções de `<select>`, erros de validação, `aria-label`, `title`, `alt`, exportações CSV/TXT/HTML, badges de módulo `getModuleBadges()`, tabelas técnicas, bases de dados de alimentos/cores/países/aeroportos/palavras e **todos os textos internos de SVGs e diagramas**) deve adaptar-se imediatamente ao idioma ativo (`pt-BR`, `en-US` ou `es-ES`).
  - **`pt-BR`:** Português do Brasil natural (sem termos não traduzidos em inglês como `"SCENARIO A × B"`, `"ITEM A"`, `"Safe Parser"`, `"Zero Storage"`, `"Studio 590"`, `"TRIAD · AI · LOOK"`, `"Featured"`, `"Food & Nutrição"` ou `"Local & Offline Ready"`).
  - **`en-US`:** Inglês Americano natural (zero termos em português como `"REFEIÇÃO"`, `"GORD"`, `"SVG Técnico"`, `"Alta Precisão"`, `"Tempo Real"`, `"177 Países"`, `"590 Cores"`, `"Cronômetros"`, `"Datas Exatas"`, `"Custo/km"`).
  - **`es-ES`:** Espanhol da Espanha natural (`coste`, `cuenta atrás`, `sin conexión`, `ajustes`, `ordenador`), sem vazamentos de português nem de inglês.
  - **Exceções estritamente permitidas:** marca própria `MERIDIAN`, normas/siglas técnicas universais e códigos padronizados (`ABNT NBR 5410`, `NR-10`, `SI`, `IEC`, `ISO`, `IANA`, `UTC`, `IATA`, `ICAO`, `GRU`, `TYO`, `JFK`, `NYC`, `HEX`, `RGB`, `HSL`, `OKLCH`, `WCAG AA/AAA`, `CSPRNG`, `JSON`, `CSV`, `PDF`, `JPG`, `PNG`, `WebP`, `kWh`, `km/L`, `kcal`, `V`, `I`, `R`, `mm²`, `sin(x)`, `f(x)`, URLs e sintaxe CSS literal em demonstração de código).

## 2. Seletores com Bandeiras SVG Embutidas
- Preservar as bandeiras SVG embutidas via `backgroundImage` (`data:image/svg+xml`) dentro de `#lang-select-topbar` e `#lang-select-modal` (`PT-BR`, `EN-US`, `ES-ES`), sem elementos externos duplicados nem prefixos `BR`/`US`/`ES`.

## 3. Formatação Regional e Preservação Técnica
- Usar `Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.DisplayNames` e `getCurrencySymbol()` para datas, horários, países, números e moedas. Nunca converter taxas de câmbio automaticamente (ex.: BRL → USD).
- Preservar identificadores técnicos oficiais (`ABNT NBR 5410`, `NR-10`, códigos `IATA`/`ICAO`, identificadores `IANA`), traduzindo todas as explicações, legendas, cabeçalhos e interface ao redor.
