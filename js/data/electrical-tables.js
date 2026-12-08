// MERIDIAN Technical Reference Tables — Electrical Engineering
// Cada tabela declara explicitamente: reliability, source, tableRef, conditions, units, reviewedAt, notes.

export const RELIABILITY_LABELS = {
  normative: { label: 'Dado Normativo', badgeClass: 'badge-normative' },
  manufacturer: { label: 'Dado de Fabricante', badgeClass: 'badge-manufacturer' },
  reference: { label: 'Valor de Referência', badgeClass: 'badge-reference' },
  didactic: { label: 'Exemplo Didático', badgeClass: 'badge-didactic' },
  pending: { label: 'Pendente de Validação', badgeClass: 'badge-pending' }
};

// Dados numéricos usados pelo motor de dimensionamento (ABNT NBR 5410:2004 — Tabela 36, Cobre, PVC 70°C, 30°C ambiente)
export const AMPACITY_CU_PVC_30C = {
  B1: {
    2: { 1.5: 17.5, 2.5: 24, 4: 32, 6: 41, 10: 57, 16: 76, 25: 101, 35: 125, 50: 151, 70: 192, 95: 232, 120: 269 },
    3: { 1.5: 15.5, 2.5: 21, 4: 28, 6: 36, 10: 50, 16: 68, 25: 89, 35: 110, 50: 134, 70: 171, 95: 207, 120: 239 }
  },
  B2: {
    2: { 1.5: 16.5, 2.5: 23, 4: 30, 6: 38, 10: 52, 16: 69, 25: 90, 35: 111, 50: 133, 70: 168, 95: 201, 120: 232 },
    3: { 1.5: 15, 2.5: 20, 4: 27, 6: 34, 10: 46, 16: 62, 25: 80, 35: 99, 50: 118, 70: 149, 95: 179, 120: 206 }
  },
  C: {
    2: { 1.5: 19.5, 2.5: 27, 4: 36, 6: 46, 10: 63, 16: 85, 25: 112, 35: 138, 50: 168, 70: 213, 95: 258, 120: 299 },
    3: { 1.5: 17.5, 2.5: 24, 4: 32, 6: 41, 10: 57, 16: 76, 25: 96, 35: 119, 50: 144, 70: 184, 95: 223, 120: 259 }
  }
};

// ABNT NBR 5410:2004 — Tabela 37 (Cobre, EPR/XLPE 90°C, 30°C ambiente)
export const AMPACITY_CU_XLPE_30C = {
  B1: {
    2: { 1.5: 23, 2.5: 31, 4: 42, 6: 54, 10: 75, 16: 100, 25: 133, 35: 164, 50: 198, 70: 253, 95: 306, 120: 354 },
    3: { 1.5: 20, 2.5: 28, 4: 37, 6: 48, 10: 66, 16: 88, 25: 117, 35: 144, 50: 175, 70: 222, 95: 269, 120: 312 }
  },
  B2: {
    2: { 1.5: 22, 2.5: 30, 4: 40, 6: 51, 10: 69, 16: 91, 25: 119, 35: 146, 50: 175, 70: 221, 95: 265, 120: 305 },
    3: { 1.5: 19.5, 2.5: 26, 4: 35, 6: 44, 10: 60, 16: 80, 25: 105, 35: 128, 50: 154, 70: 194, 95: 233, 120: 268 }
  },
  C: {
    2: { 1.5: 24, 2.5: 33, 4: 45, 6: 58, 10: 80, 16: 107, 25: 138, 35: 171, 50: 209, 70: 269, 95: 328, 120: 382 },
    3: { 1.5: 22, 2.5: 30, 4: 40, 6: 52, 10: 71, 16: 96, 25: 119, 35: 147, 50: 179, 70: 229, 95: 278, 120: 322 }
  }
};

// ABNT NBR 5410:2004 — Tabela 40 (Fatores de correção por temperatura ambiente — ar, ref. 30°C)
export const TEMP_CORRECTION_AIR = {
  PVC: { 10: 1.22, 15: 1.17, 20: 1.12, 25: 1.06, 30: 1.00, 35: 0.94, 40: 0.87, 45: 0.79, 50: 0.71, 55: 0.61, 60: 0.50 },
  XLPE: { 10: 1.15, 15: 1.12, 20: 1.08, 25: 1.04, 30: 1.00, 35: 0.96, 40: 0.91, 45: 0.87, 50: 0.82, 55: 0.76, 60: 0.71 }
};

// ABNT NBR 5410:2004 — Tabela 42 (Item 1: em feixe ao ar livre, sobre superfície, embutidos ou em conduto fechado)
export const GROUPING_CORRECTION = {
  1: 1.00, 2: 0.80, 3: 0.70, 4: 0.65, 5: 0.60, 6: 0.57, 7: 0.54, 8: 0.52, 9: 0.50
};

export const STANDARD_BREAKERS_A = [6, 10, 16, 20, 25, 32, 40, 50, 63, 70, 80, 100, 125, 150, 175, 200, 225, 250];

export const TECHNICAL_TABLES = [
  {
    id: 'ampacity-cu-pvc',
    title: 'Capacidade de Condução de Corrente — Cobre, PVC 70 °C',
    reliability: 'normative',
    source: 'ABNT NBR 5410:2004',
    tableRef: 'Tabela 36 (extrato de consulta rápida)',
    conditions: 'Condutores de cobre, isolação PVC (70 °C), temperatura ambiente de 30 °C, 2 ou 3 condutores carregados.',
    units: 'Seção: mm² | Corrente: A',
    reviewedAt: '2026-12-08',
    notes: 'Aplicar fatores de correção por temperatura (Tabela 40) e agrupamento (Tabela 42) quando fora das condições de referência.',
    columns: ['Seção (mm²)', 'B1 (2 cond.)', 'B1 (3 cond.)', 'B2 (2 cond.)', 'B2 (3 cond.)', 'C (2 cond.)', 'C (3 cond.)'],
    rows: [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120].map((s) => [
      `${s} mm²`,
      `${AMPACITY_CU_PVC_30C.B1[2][s]} A`,
      `${AMPACITY_CU_PVC_30C.B1[3][s]} A`,
      `${AMPACITY_CU_PVC_30C.B2[2][s]} A`,
      `${AMPACITY_CU_PVC_30C.B2[3][s]} A`,
      `${AMPACITY_CU_PVC_30C.C[2][s]} A`,
      `${AMPACITY_CU_PVC_30C.C[3][s]} A`
    ])
  },
  {
    id: 'nominal-sections',
    title: 'Seções Nominais Padronizadas de Cabos Elétricos',
    reliability: 'normative',
    source: 'ABNT NBR NM 280 / IEC 60228',
    tableRef: 'Série métrica padronizada',
    conditions: 'Condutores de cobre e alumínio para instalações fixas e flexíveis.',
    units: 'mm²',
    reviewedAt: '2026-12-08',
    notes: 'Seções comerciais mais comuns em instalações prediais e industriais de baixa tensão.',
    columns: ['Seção Nominal', 'Aplicação Típica (Cobre)', 'Uso em Alumínio (NBR 5410)'],
    rows: [
      ['0,5 a 1,0 mm²', 'Sinalização, comando e controle', 'Não permitido'],
      ['1,5 mm²', 'Iluminação (mínimo normativo)', 'Não permitido'],
      ['2,5 mm²', 'Tomadas de uso geral / força (mínimo)', 'Não permitido'],
      ['4,0 mm²', 'Circuitos de força, chuveiros 220V', 'Não permitido'],
      ['6,0 mm²', 'Chuveiros 127V, ar-condicionado, alimentação', 'Não permitido'],
      ['10,0 mm²', 'Alimentadores residenciais, subquadros', 'Não permitido'],
      ['16,0 mm²', 'Alimentadores e ramais principais', 'Permitido apenas em instalações industriais/comerciais (item 6.2.3.8)'],
      ['25,0 a 120,0 mm²', 'Distribuição principal, barramentos, motores', 'Permitido conforme critérios da NBR 5410']
    ]
  },
  {
    id: 'install-methods',
    title: 'Métodos de Instalação de Referência',
    reliability: 'normative',
    source: 'ABNT NBR 5410:2004',
    tableRef: 'Tabela 33 (resumo dos métodos mais utilizados)',
    conditions: 'Instalações elétricas de baixa tensão.',
    units: 'Código normativo',
    reviewedAt: '2026-12-08',
    notes: 'A escolha incorreta do método altera significativamente a dissipação térmica do cabo.',
    columns: ['Método', 'Descrição Resumida', 'Exemplo Comum'],
    rows: [
      ['A1', 'Condutores isolados em eletroduto em parede termicamente isolante', 'Drywall com lã de vidro'],
      ['B1', 'Condutores isolados em eletroduto aparente ou embutido em alvenaria', 'Eletroduto embutido em parede de alvenaria'],
      ['B2', 'Cabo multipolar em eletroduto aparente ou embutido em alvenaria', 'Cabo PP/HEPR multipolar em eletroduto'],
      ['C', 'Cabos unipolares ou multipolares sobre parede ou teto (sem afastamento)', 'Cabo fixado diretamente em alvenaria ou bandeja não perfurada'],
      ['D', 'Cabos em eletroduto enterrado no solo', 'Ramal subterrâneo em duto corrugado'],
      ['E / F', 'Cabos ao ar livre (bandeja perfurada, leito, escada)', 'Instalações industriais em eletrocalha perfurada']
    ]
  },
  {
    id: 'temp-factors',
    title: 'Fatores de Correção por Temperatura Ambiente (Ar)',
    reliability: 'normative',
    source: 'ABNT NBR 5410:2004',
    tableRef: 'Tabela 40',
    conditions: 'Temperatura ambiente de referência: 30 °C (ar).',
    units: '°C | Fator adimensional',
    reviewedAt: '2026-12-08',
    notes: 'Multiplicar a capacidade tabelada pelo fator correspondente à temperatura ambiente do local.',
    columns: ['Temp. Ambiente (°C)', 'PVC (70 °C)', 'EPR / XLPE (90 °C)'],
    rows: Object.keys(TEMP_CORRECTION_AIR.PVC).map((t) => [
      `${t} °C`,
      TEMP_CORRECTION_AIR.PVC[t].toFixed(2),
      TEMP_CORRECTION_AIR.XLPE[t].toFixed(2)
    ])
  },
  {
    id: 'grouping-factors',
    title: 'Fatores de Correção por Agrupamento de Circuitos',
    reliability: 'normative',
    source: 'ABNT NBR 5410:2004',
    tableRef: 'Tabela 42 (Item 1 — em feixe / conduto fechado)',
    conditions: 'Circuitos ou cabos multipolares agrupados no mesmo eletroduto, calha ou feixe.',
    units: 'Nº de circuitos | Fator adimensional',
    reviewedAt: '2026-12-08',
    notes: 'Aplicável quando todos os circuitos operam simultaneamente próximos à corrente nominal.',
    columns: ['Nº de Circuitos', 'Fator de Correção (fg)'],
    rows: Object.entries(GROUPING_CORRECTION).map(([n, f]) => [`${n} circuito(s)`, f.toFixed(2)])
  },
  {
    id: 'voltage-drop-limits',
    title: 'Limites de Referência para Queda de Tensão',
    reliability: 'normative',
    source: 'ABNT NBR 5410:2004',
    tableRef: 'Item 6.2.7.1',
    conditions: 'Queda de tensão calculada entre a origem da instalação e qualquer ponto de utilização.',
    units: '% da tensão nominal',
    reviewedAt: '2026-12-08',
    notes: 'Em nenhum caso a queda de tensão nos circuitos terminais pode ser superior a 4%.',
    columns: ['Origem da Instalação', 'Iluminação / Outros Usos (Total)', 'Máximo em Circuitos Terminais'],
    rows: [
      ['Rede pública de distribuição em BT', '5% (total da origem ao ponto)', '4%'],
      ['Subestação própria ou transformador exclusivo', '7% (total da origem ao ponto)', '4%'],
      ['Gerador próprio', '7% (total da origem ao ponto)', '4%']
    ]
  },
  {
    id: 'breakers',
    title: 'Disjuntores Termomagnéticos — Curvas e Correntes Usuais',
    reliability: 'normative',
    source: 'ABNT NBR NM 60898 / IEC 60898',
    tableRef: 'Classificação de curvas de disparo magnético',
    conditions: 'Minidisjuntores (DIN) para instalações residenciais, comerciais e similares.',
    units: 'Múltiplo de In | Correntes em A',
    reviewedAt: '2026-12-08',
    notes: 'Correntes nominais comerciais típicas: 6, 10, 16, 20, 25, 32, 40, 50, 63 A.',
    columns: ['Curva', 'Faixa de Disparo Magnético', 'Aplicação Típica'],
    rows: [
      ['Curva B', '3 × In a 5 × In', 'Cargas resistivas (chuveiros, aquecedores, iluminação incandescente/LED, tomadas)'],
      ['Curva C', '5 × In a 10 × In', 'Cargas indutivas moderadas (ar-condicionado, micro-ondas, motores pequenos, iluminação fluorescente)'],
      ['Curva D', '10 × In a 20 × In', 'Cargas com alta corrente de partida (motores pesados, transformadores, máquinas de solda)']
    ]
  },
  {
    id: 'conduits',
    title: 'Eletrodutos — Taxa Máxima de Ocupação',
    reliability: 'normative',
    source: 'ABNT NBR 5410:2004',
    tableRef: 'Item 6.2.11.1.6',
    conditions: 'Relação entre a área total dos condutores (incluindo isolação) e a área interna útil do eletroduto.',
    units: '% da área interna',
    reviewedAt: '2026-12-08',
    notes: 'Facilita o enfiação/desenfiação e evita superaquecimento e danos mecânicos à isolação.',
    columns: ['Quantidade de Condutores no Eletroduto', 'Taxa Máxima de Ocupação'],
    rows: [
      ['1 condutor ou cabo', '53%'],
      ['2 condutores ou cabos', '31%'],
      ['3 ou mais condutores ou cabos', '40%']
    ]
  },
  {
    id: 'conductor-colors',
    title: 'Identificação por Cores dos Condutores',
    reliability: 'normative',
    source: 'ABNT NBR 5410:2004',
    tableRef: 'Item 6.1.5.3',
    conditions: 'Identificação visual obrigatória quando feita pela cor da isolação.',
    units: 'Cor padronizada',
    reviewedAt: '2026-12-08',
    notes: 'Nunca utilizar azul-claro ou verde/amarelo para condutor fase.',
    columns: ['Função do Condutor', 'Cor Normativa', 'Observação'],
    rows: [
      ['Neutro (N)', 'Azul-claro', 'Uso exclusivo para neutro'],
      ['Proteção / Terra (PE)', 'Verde-amarelo ou Verde', 'Uso exclusivo para aterramento de proteção'],
      ['PEN (Neutro + Proteção)', 'Azul-claro com anilhas verde-amarelo nos pontos visíveis', 'Permitido apenas em seções >= 10 mm² (Cu)'],
      ['Fase (L1, L2, L3)', 'Qualquer cor exceto azul-claro, verde ou verde-amarelo', 'Usualmente preto, vermelho, branco ou marrom']
    ]
  },
  {
    id: 'min-sections',
    title: 'Seções Mínimas de Condutores em Instalações Fixas',
    reliability: 'normative',
    source: 'ABNT NBR 5410:2004',
    tableRef: 'Tabela 47',
    conditions: 'Condutores isolados e cabos em instalações fixas de baixa tensão.',
    units: 'mm²',
    reviewedAt: '2026-12-08',
    notes: 'Mesmo que a corrente de projeto seja baixa, respeitar sempre a seção mínima mecânica.',
    columns: ['Tipo de Circuito', 'Cobre (Mínimo)', 'Alumínio (Mínimo)'],
    rows: [
      ['Circuitos de iluminação', '1,5 mm²', '16 mm² (onde permitido)'],
      ['Circuitos de força (incluindo tomadas)', '2,5 mm²', '16 mm² (onde permitido)'],
      ['Circuitos de sinalização e controle', '0,5 mm²', 'Não aplicável']
    ]
  },
  {
    id: 'resistivity',
    title: 'Resistividade Elétrica dos Materiais Condutores',
    reliability: 'reference',
    source: 'IEC 60028 / Literatura de Física e Engenharia Elétrica',
    tableRef: 'Constantes físicas a 20 °C',
    conditions: 'Temperatura de referência de 20 °C.',
    units: 'Ω·mm²/m | Ω·m',
    reviewedAt: '2026-12-08',
    notes: 'A resistividade aumenta com a temperatura: ρ(T) = ρ20 · [1 + α · (T - 20)].',
    columns: ['Material', 'Resistividade a 20 °C (Ω·mm²/m)', 'Coef. de Temperatura α (1/°C)'],
    rows: [
      ['Prata (Ag)', '0,0159', '0,0038'],
      ['Cobre eletrolítico (Cu)', '0,0172', '0,00393'],
      ['Ouro (Au)', '0,0244', '0,0034'],
      ['Alumínio (Al)', '0,0282', '0,00403'],
      ['Latão', '0,0700', '0,0015'],
      ['Aço carbono (ref.)', '0,1430', '0,0050']
    ]
  },
  {
    id: 'motors-ref',
    title: 'Características Típicas de Motores de Indução Trifásicos (4 Polos, 60 Hz)',
    reliability: 'manufacturer',
    source: 'Referência típica de catálogos de fabricantes (ex.: WEG W22 IR3)',
    tableRef: 'Valores médios de referência — confirmar no catálogo do modelo exato',
    conditions: 'Motores trifásicos 60 Hz, 4 polos (~1740 rpm), rendimento IR3, 220V / 380V.',
    units: 'CV | kW | A',
    reviewedAt: '2026-12-08',
    notes: 'Valores típicos de referência. Para projeto definitivo, consultar sempre a placa do motor ou folha de dados do fabricante.',
    columns: ['Potência (CV)', 'Potência (kW)', 'Corrente Típica 220V (A)', 'Corrente Típica 380V (A)', 'Rendimento Típico (%)'],
    rows: [
      ['1 CV', '0,75 kW', '3,0 A', '1,7 A', '82,5%'],
      ['2 CV', '1,5 kW', '5,6 A', '3,2 A', '86,5%'],
      ['3 CV', '2,2 kW', '8,0 A', '4,6 A', '87,5%'],
      ['5 CV', '3,7 kW', '13,2 A', '7,6 A', '89,5%'],
      ['7,5 CV', '5,5 kW', '19,4 A', '11,2 A', '91,0%'],
      ['10 CV', '7,5 kW', '26,0 A', '15,0 A', '91,7%'],
      ['15 CV', '11,0 kW', '38,0 A', '22,0 A', '92,4%'],
      ['20 CV', '15,0 kW', '51,0 A', '29,5 A', '93,0%']
    ]
  }
];
