---
name: i18n-localization
description: Padrões de internacionalização completa do MERIDIAN em 3 idiomas (pt-BR, en-US, es-ES): motor js/core/i18n.js, 100% paridade de chaves, formatação regional via Intl, bandeiras SVG embutidas e prevenção de textos esquecidos.
---

# Skill 10 — INTERNATIONALIZATION & LOCALIZATION (PT-BR / EN-US / ES-ES)

## 1. Arquitetura Trilíngue
- Idiomas suportados: **Português brasileiro (`pt-BR`, padrão)**, **Inglês americano (`en-US`)** e **Espanhol da Espanha (`es-ES`)**.
- Dicionários em `js/i18n/pt-BR.js`, `js/i18n/en-US.js` e `js/i18n/es-ES.js` com **100% de paridade de chaves** (validado automaticamente por `auditTranslations()` em `tests/run-tests.mjs`).
- Metadados de módulos e ferramentas em `js/core/registry.js` devem sempre incluir os 3 campos: `name`/`nameEn`/`nameEs`, `desc`/`descEn`/`descEs`, `heroTitle`/`heroTitleEn`/`heroTitleEs`, `heroDesc`/`heroDescEn`/`heroDescEs`.

## 2. Seletores com Bandeiras SVG Embutidas
- Preservar as bandeiras SVG embutidas via `backgroundImage` (`data:image/svg+xml`) dentro de `#lang-select-topbar` e `#lang-select-modal` (`🇧🇷 PT-BR`, `🇺🇸 EN-US`, `🇪🇸 ES-ES`), sem elementos externos duplicados nem prefixos `BR`/`US`/`ES`.

## 3. Formatação Regional e Preservação Técnica
- Usar `Intl.NumberFormat` / `Intl.DateTimeFormat` para datas, horários e números. Nunca converter moedas automaticamente (ex.: BRL → USD).
- Preservar identificadores técnicos oficiais (`ABNT NBR 5410`, `NR-10`, códigos `IATA`/`ICAO`, identificadores `IANA`), traduzindo todas as explicações, legendas e interface ao redor.
