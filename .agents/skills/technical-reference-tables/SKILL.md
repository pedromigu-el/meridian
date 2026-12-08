---
name: technical-reference-tables
description: Regras de estruturação, proveniência, classificação de confiabilidade e filtragem das tabelas técnicas do MERIDIAN.
---

# MERIDIAN Technical Reference Tables Skill

## 1. Classificação Obrigatória de Confiabilidade
Todo conjunto de dados técnicos exibido no MERIDIAN deve possuir um campo `reliability` com exatamente uma das categorias:
- `normative` — **Dado Normativo:** Baseado diretamente em norma técnica publicada (ex.: ABNT NBR 5410:2004, IEC 60364, NBR NM 247).
- `manufacturer` — **Dado de Fabricante:** Baseado em catálogos públicos de fabricantes (ex.: WEG, Prysmian).
- `reference` — **Valor de Referência:** Valores físicos ou de engenharia consolidados em literatura técnica (ex.: resistividade de metais).
- `didactic` — **Exemplo Didático:** Valores ilustrativos para fins educacionais.
- `pending` — **Pendente de Validação:** Informações incompletas ou sem fonte primária verificada (nunca usar em recomendações conclusivas).

## 2. Metadados Obrigatórios por Tabela
Cada tabela em `js/data/electrical-tables.js` deve conter:
- `id`: Identificador único.
- `title`: Título claro em português.
- `reliability`: Uma das 5 categorias acima.
- `source`: Fonte de referência (ex.: `ABNT NBR 5410:2004`).
- `tableRef`: Número da tabela ou seção (ex.: `Tabela 36`, `Item 6.2.6.1.1`).
- `conditions`: Condições de aplicação (ex.: `Condutores de cobre, isolação PVC 70 °C, temp. ambiente 30 °C`).
- `units`: Unidades das colunas.
- `reviewedAt`: Data de revisão (`YYYY-MM-DD`).
- `notes`: Observações técnicas e limitações (sem reproduzir texto integral protegido da norma).

## 3. Experiência de Consulta
- Busca instantânea por texto em todas as células.
- Filtro por categoria de confiabilidade e filtros específicos por tabela.
- Badge visual colorido indicando claramente o nível de confiabilidade.
