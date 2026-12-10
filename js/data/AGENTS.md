# AGENTS.md — `js/data/` (Camada 1 — Bases de Dados Estáticas Locais)

- **Finalidade:** Armazenar datasets técnicos e científicos locais 100% offline-first (zero API externa).
- **Arquivos críticos:** `electrical-tables.js` (ABNT NBR 5410), `color-library.js` (500 cores OKLCH + 90 pastel = 590 HEX únicos em 50 famílias A–Z), `world-timezones.js` (9 regiões IANA), `world-airports.js` (62+ aeroportos IATA/ICAO, 1 principal por cidade), `world-countries-110m.js` (177 países Natural Earth), `food-database.js` (100+ alimentos TACO/TBCA/USDA).
- **Padrões obrigatórios:** Nunca inventar valores normativos, coordenadas ou códigos IATA/ICAO; declarar sempre fonte, licença e condições de aplicação.
- **Erros a evitar:** Duplicar códigos HEX ou IDs de registros; quebrar a ordenação alfabética por idioma nas famílias de cores.
- **Validação:** `node tests/run-tests.mjs` (valida integridade de todas as bases).
- **Skills obrigatórias:** `meridian-core`, `technical-reference-tables`, `testing-and-quality` | **Docs:** `docs/FILE_GUIDE.md`, `docs/MODULES_REFERENCE.md`.
