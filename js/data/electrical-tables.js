// MERIDIAN Technical Reference Tables — Electrical Engineering
// Cada tabela declara explicitamente: reliability, source, tableRef, conditions, units, reviewedAt, notes.
import { L } from '../core/i18n.js';

export const RELIABILITY_LABELS = {
  normative: { label: 'Dado Normativo', badgeClass: 'badge-normative' },
  manufacturer: { label: 'Dado de Fabricante', badgeClass: 'badge-manufacturer' },
  reference: { label: 'Valor de Referência', badgeClass: 'badge-reference' },
  didactic: { label: 'Exemplo Didático', badgeClass: 'badge-didactic' },
  pending: { label: 'Pendente de Validação', badgeClass: 'badge-pending' }
};

export function getReliabilityLabel(key, locale = null) {
  const map = {
    normative: {
      label: L('Dado Normativo', 'Normative Data', 'Dato Normativo', locale),
      badgeClass: 'badge-normative'
    },
    manufacturer: {
      label: L('Dado de Fabricante', 'Manufacturer Data', 'Dato de Fabricante', locale),
      badgeClass: 'badge-manufacturer'
    },
    reference: {
      label: L('Valor de Referência', 'Reference Value', 'Valor de Referencia', locale),
      badgeClass: 'badge-reference'
    },
    didactic: {
      label: L('Exemplo Didático', 'Educational Example', 'Ejemplo Didáctico', locale),
      badgeClass: 'badge-didactic'
    },
    pending: {
      label: L('Pendente de Validação', 'Pending Validation', 'Pendiente de Validación', locale),
      badgeClass: 'badge-pending'
    }
  };
  return map[key] || map.pending;
}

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

export function getTechnicalTables(locale = null) {
  const loc = (pt, en, es) => L(pt, en, es, locale);
  const dec = (str) => (loc(',', '.', ',') === '.' ? str.replace(/,/g, '.') : str);

  return [
    {
      id: 'ampacity-cu-pvc',
      title: loc(
        'Capacidade de Condução de Corrente — Cobre, PVC 70 °C',
        'Current-Carrying Capacity (Ampacity) — Copper, PVC 70 °C',
        'Capacidad de Conducción de Corriente — Cobre, PVC 70 °C'
      ),
      reliability: 'normative',
      source: 'ABNT NBR 5410:2004',
      tableRef: loc(
        'Tabela 36 (extrato de consulta rápida)',
        'Table 36 (quick reference excerpt)',
        'Tabla 36 (extracto de consulta rápida)'
      ),
      conditions: loc(
        'Condutores de cobre, isolação PVC (70 °C), temperatura ambiente de 30 °C, 2 ou 3 condutores carregados.',
        'Copper conductors, PVC insulation (70 °C), 30 °C ambient temperature, 2 or 3 loaded conductors.',
        'Conductores de cobre, aislamiento PVC (70 °C), temperatura ambiente de 30 °C, 2 o 3 conductores cargados.'
      ),
      units: loc(
        'Seção: mm² | Corrente: A',
        'Cross-section: mm² | Current: A',
        'Sección: mm² | Corriente: A'
      ),
      reviewedAt: '2026-12-08',
      notes: loc(
        'Aplicar fatores de correção por temperatura (Tabela 40) e agrupamento (Tabela 42) quando fora das condições de referência.',
        'Apply ambient temperature correction factors (Table 40) and grouping factors (Table 42) when outside reference conditions.',
        'Aplicar factores de corrección por temperatura (Tabla 40) y agrupamiento (Tabla 42) fuera de las condiciones de referencia.'
      ),
      columns: [
        loc('Seção (mm²)', 'Section (mm²)', 'Sección (mm²)'),
        loc('B1 (2 cond.)', 'B1 (2 cond.)', 'B1 (2 cond.)'),
        loc('B1 (3 cond.)', 'B1 (3 cond.)', 'B1 (3 cond.)'),
        loc('B2 (2 cond.)', 'B2 (2 cond.)', 'B2 (2 cond.)'),
        loc('B2 (3 cond.)', 'B2 (3 cond.)', 'B2 (3 cond.)'),
        loc('C (2 cond.)', 'C (2 cond.)', 'C (2 cond.)'),
        loc('C (3 cond.)', 'C (3 cond.)', 'C (3 cond.)')
      ],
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
      title: loc(
        'Seções Nominais Padronizadas de Cabos Elétricos',
        'Standard Nominal Cross-Sections of Electrical Cables',
        'Secciones Nominales Normalizadas de Cables Eléctricos'
      ),
      reliability: 'normative',
      source: 'ABNT NBR NM 280 / IEC 60228',
      tableRef: loc(
        'Série métrica padronizada',
        'Standardized metric series',
        'Serie métrica normalizada'
      ),
      conditions: loc(
        'Condutores de cobre e alumínio para instalações fixas e flexíveis.',
        'Copper and aluminum conductors for fixed and flexible installations.',
        'Conductores de cobre y aluminio para instalaciones fijas y flexibles.'
      ),
      units: 'mm²',
      reviewedAt: '2026-12-08',
      notes: loc(
        'Seções comerciais mais comuns em instalações prediais e industriais de baixa tensão.',
        'Most common commercial cross-sections in low-voltage building and industrial installations.',
        'Secciones comerciales más habituales en instalaciones edificatorias e industriales de baja tensión.'
      ),
      columns: [
        loc('Seção Nominal', 'Nominal Section', 'Sección Nominal'),
        loc('Aplicação Típica (Cobre)', 'Typical Application (Copper)', 'Aplicación Típica (Cobre)'),
        loc('Uso em Alumínio (NBR 5410)', 'Aluminum Use (NBR 5410)', 'Uso en Aluminio (NBR 5410)')
      ],
      rows: [
        [
          loc('0,5 a 1,0 mm²', '0.5 to 1.0 mm²', '0,5 a 1,0 mm²'),
          loc('Sinalização, comando e controle', 'Signaling, switching and control', 'Señalización, mando y control'),
          loc('Não permitido', 'Not permitted', 'No permitido')
        ],
        [
          dec('1,5 mm²'),
          loc('Iluminação (mínimo normativo)', 'Lighting (normative minimum)', 'Alumbrado (mínimo normativo)'),
          loc('Não permitido', 'Not permitted', 'No permitido')
        ],
        [
          dec('2,5 mm²'),
          loc('Tomadas de uso geral / força (mínimo)', 'General-purpose outlets / power (minimum)', 'Tomas de uso general / fuerza (mínimo)'),
          loc('Não permitido', 'Not permitted', 'No permitido')
        ],
        [
          dec('4,0 mm²'),
          loc('Circuitos de força, chuveiros 220V', 'Power circuits, 220V electric showers', 'Circuitos de fuerza, calentadores 220 V'),
          loc('Não permitido', 'Not permitted', 'No permitido')
        ],
        [
          dec('6,0 mm²'),
          loc('Chuveiros 127V, ar-condicionado, alimentação', '127V showers, air conditioning, feeders', 'Calentadores 127 V, climatización, acometidas'),
          loc('Não permitido', 'Not permitted', 'No permitido')
        ],
        [
          dec('10,0 mm²'),
          loc('Alimentadores residenciais, subquadros', 'Residential feeders, subpanels', 'Derivaciones individuales, subcuadros'),
          loc('Não permitido', 'Not permitted', 'No permitido')
        ],
        [
          dec('16,0 mm²'),
          loc('Alimentadores e ramais principais', 'Main feeders and distribution runs', 'Líneas generales y derivaciones principales'),
          loc(
            'Permitido apenas em instalações industriais/comerciais (item 6.2.3.8)',
            'Permitted only in industrial/commercial installations (clause 6.2.3.8)',
            'Permitido solo en instalaciones industriales/comerciales (punto 6.2.3.8)'
          )
        ],
        [
          loc('25,0 a 120,0 mm²', '25.0 to 120.0 mm²', '25,0 a 120,0 mm²'),
          loc('Distribuição principal, barramentos, motores', 'Main distribution, busbars, motors', 'Distribución principal, embarrados, motores'),
          loc(
            'Permitido conforme critérios da NBR 5410',
            'Permitted according to ABNT NBR 5410 criteria',
            'Permitido según los criterios de la ABNT NBR 5410'
          )
        ]
      ]
    },
    {
      id: 'install-methods',
      title: loc(
        'Métodos de Instalação de Referência',
        'Reference Installation Methods',
        'Métodos de Instalación de Referencia'
      ),
      reliability: 'normative',
      source: 'ABNT NBR 5410:2004',
      tableRef: loc(
        'Tabela 33 (resumo dos métodos mais utilizados)',
        'Table 33 (summary of most common methods)',
        'Tabla 33 (resumen de los métodos más utilizados)'
      ),
      conditions: loc(
        'Instalações elétricas de baixa tensão.',
        'Low-voltage electrical installations.',
        'Instalaciones eléctricas de baja tensión.'
      ),
      units: loc('Código normativo', 'Normative code', 'Código normativo'),
      reviewedAt: '2026-12-08',
      notes: loc(
        'A escolha incorreta do método altera significativamente a dissipação térmica do cabo.',
        'Selecting the wrong installation method significantly affects cable heat dissipation.',
        'Elegir un método incorrecto altera de forma significativa la disipación térmica del cable.'
      ),
      columns: [
        loc('Método', 'Method', 'Método'),
        loc('Descrição Resumida', 'Brief Description', 'Descripción Resumida'),
        loc('Exemplo Comum', 'Common Example', 'Ejemplo Común')
      ],
      rows: [
        [
          'A1',
          loc(
            'Condutores isolados em eletroduto em parede termicamente isolante',
            'Insulated conductors in conduit inside a thermally insulated wall',
            'Conductores aislados en tubo dentro de pared térmicamente aislante'
          ),
          loc('Drywall com lã de vidro', 'Drywall with fiberglass insulation', 'Tabique seco con lana de vidrio')
        ],
        [
          'B1',
          loc(
            'Condutores isolados em eletroduto aparente ou embutido em alvenaria',
            'Insulated conductors in surface or embedded conduit in masonry',
            'Conductores aislados en tubo visto o empotrado en obra'
          ),
          loc('Eletroduto embutido em parede de alvenaria', 'Conduit embedded in a masonry wall', 'Tubo empotrado en pared de ladrillo')
        ],
        [
          'B2',
          loc(
            'Cabo multipolar em eletroduto aparente ou embutido em alvenaria',
            'Multicore cable in surface or embedded conduit in masonry',
            'Cable multiconductor en tubo visto o empotrado en obra'
          ),
          loc('Cabo PP/HEPR multipolar em eletroduto', 'Multicore sheathed/XLPE cable in conduit', 'Cable manguera/XLPE multiconductor bajo tubo')
        ],
        [
          'C',
          loc(
            'Cabos unipolares ou multipolares sobre parede ou teto (sem afastamento)',
            'Single-core or multicore cables clipped directly to wall or ceiling',
            'Cables unipolares o multiconductores fijados sobre pared o techo'
          ),
          loc(
            'Cabo fixado diretamente em alvenaria ou bandeja não perfurada',
            'Cable clipped directly to masonry or unperforated cable tray',
            'Cable fijado directamente sobre pared o bandeja no perforada'
          )
        ],
        [
          'D',
          loc(
            'Cabos em eletroduto enterrado no solo',
            'Cables in conduit buried underground',
            'Cables bajo tubo enterrado en el terreno'
          ),
          loc('Ramal subterrâneo em duto corrugado', 'Underground feeder in corrugated duct', 'Acometida subterránea en tubo corrugado')
        ],
        [
          'E / F',
          loc(
            'Cabos ao ar livre (bandeja perfurada, leito, escada)',
            'Cables in free air (perforated tray, cable ladder, cleats)',
            'Cables al aire libre (bandeja perforada, escalera portacables)'
          ),
          loc(
            'Instalações industriais em eletrocalha perfurada',
            'Industrial runs on perforated cable trays',
            'Instalaciones industriales en bandeja perforada'
          )
        ]
      ]
    },
    {
      id: 'temp-factors',
      title: loc(
        'Fatores de Correção por Temperatura Ambiente (Ar)',
        'Ambient Temperature Correction Factors (Air)',
        'Factores de Corrección por Temperatura Ambiente (Aire)'
      ),
      reliability: 'normative',
      source: 'ABNT NBR 5410:2004',
      tableRef: loc('Tabela 40', 'Table 40', 'Tabla 40'),
      conditions: loc(
        'Temperatura ambiente de referência: 30 °C (ar).',
        'Reference ambient temperature: 30 °C (air).',
        'Temperatura ambiente de referencia: 30 °C (aire).'
      ),
      units: loc('°C | Fator adimensional', '°C | Dimensionless factor', '°C | Factor adimensional'),
      reviewedAt: '2026-12-08',
      notes: loc(
        'Multiplicar a capacidade tabelada pelo fator correspondente à temperatura ambiente do local.',
        'Multiply the tabulated ampacity by the factor corresponding to the site ambient temperature.',
        'Multiplicar la intensidad admisible tabulada por el factor correspondiente a la temperatura ambiente del local.'
      ),
      columns: [
        loc('Temp. Ambiente (°C)', 'Ambient Temp. (°C)', 'Temp. Ambiente (°C)'),
        'PVC (70 °C)',
        'EPR / XLPE (90 °C)'
      ],
      rows: Object.keys(TEMP_CORRECTION_AIR.PVC).map((t) => [
        `${t} °C`,
        TEMP_CORRECTION_AIR.PVC[t].toFixed(2),
        TEMP_CORRECTION_AIR.XLPE[t].toFixed(2)
      ])
    },
    {
      id: 'grouping-factors',
      title: loc(
        'Fatores de Correção por Agrupamento de Circuitos',
        'Circuit Grouping Correction Factors',
        'Factores de Corrección por Agrupamiento de Circuitos'
      ),
      reliability: 'normative',
      source: 'ABNT NBR 5410:2004',
      tableRef: loc(
        'Tabela 42 (Item 1 — em feixe / conduto fechado)',
        'Table 42 (Item 1 — bundled / enclosed conduit)',
        'Tabla 42 (Punto 1 — en haz / conducto cerrado)'
      ),
      conditions: loc(
        'Circuitos ou cabos multipolares agrupados no mesmo eletroduto, calha ou feixe.',
        'Circuits or multicore cables grouped in the same conduit, trunking, or bundle.',
        'Circuitos o cables multiconductores agrupados en el mismo tubo, canal o haz.'
      ),
      units: loc('Nº de circuitos | Fator adimensional', 'No. of circuits | Dimensionless factor', 'N.º de circuitos | Factor adimensional'),
      reviewedAt: '2026-12-08',
      notes: loc(
        'Aplicável quando todos os circuitos operam simultaneamente próximos à corrente nominal.',
        'Applicable when all grouped circuits operate simultaneously close to their rated current.',
        'Aplicable cuando todos los circuitos funcionan simultáneamente cerca de su corriente nominal.'
      ),
      columns: [
        loc('Nº de Circuitos', 'No. of Circuits', 'N.º de Circuitos'),
        loc('Fator de Correção (fg)', 'Correction Factor (fg)', 'Factor de Corrección (fg)')
      ],
      rows: Object.entries(GROUPING_CORRECTION).map(([n, f]) => [
        loc(
          `${n} circuito(s)`,
          `${n} ${Number(n) === 1 ? 'circuit' : 'circuits'}`,
          `${n} ${Number(n) === 1 ? 'circuito' : 'circuitos'}`
        ),
        f.toFixed(2)
      ])
    },
    {
      id: 'voltage-drop-limits',
      title: loc(
        'Limites de Referência para Queda de Tensão',
        'Reference Limits for Voltage Drop',
        'Límites de Referencia para Caída de Tensión'
      ),
      reliability: 'normative',
      source: 'ABNT NBR 5410:2004',
      tableRef: loc('Item 6.2.7.1', 'Clause 6.2.7.1', 'Punto 6.2.7.1'),
      conditions: loc(
        'Queda de tensão calculada entre a origem da instalação e qualquer ponto de utilização.',
        'Voltage drop calculated between the origin of the installation and any point of utilization.',
        'Caída de tensión calculada entre el origen de la instalación y cualquier punto de utilización.'
      ),
      units: loc('% da tensão nominal', '% of nominal voltage', '% de la tensión nominal'),
      reviewedAt: '2026-12-08',
      notes: loc(
        'Em nenhum caso a queda de tensão nos circuitos terminais pode ser superior a 4%.',
        'In no case may the voltage drop in final branch circuits exceed 4%.',
        'En ningún caso la caída de tensión en los circuitos terminales puede superar el 4%.'
      ),
      columns: [
        loc('Origem da Instalação', 'Installation Origin', 'Origen de la Instalación'),
        loc('Iluminação / Outros Usos (Total)', 'Lighting / Other Uses (Total)', 'Alumbrado / Otros Usos (Total)'),
        loc('Máximo em Circuitos Terminais', 'Max. in Final Circuits', 'Máximo en Circuitos Terminales')
      ],
      rows: [
        [
          loc('Rede pública de distribuição em BT', 'Public LV distribution grid', 'Red pública de distribución en BT'),
          loc('5% (total da origem ao ponto)', '5% (total from origin to load)', '5% (total del origen al punto)'),
          '4%'
        ],
        [
          loc('Subestação própria ou transformador exclusivo', 'Private substation or dedicated transformer', 'Centro de transformación propio o exclusivo'),
          loc('7% (total da origem ao ponto)', '7% (total from origin to load)', '7% (total del origen al punto)'),
          '4%'
        ],
        [
          loc('Gerador próprio', 'Private generator', 'Grupo electrógeno propio'),
          loc('7% (total da origem ao ponto)', '7% (total from origin to load)', '7% (total del origen al punto)'),
          '4%'
        ]
      ]
    },
    {
      id: 'breakers',
      title: loc(
        'Disjuntores Termomagnéticos — Curvas e Correntes Usuais',
        'Thermal-Magnetic Circuit Breakers — Trip Curves and Ratings',
        'Interruptores Magnetotérmicos — Curvas y Corrientes Habituales'
      ),
      reliability: 'normative',
      source: 'ABNT NBR NM 60898 / IEC 60898',
      tableRef: loc(
        'Classificação de curvas de disparo magnético',
        'Magnetic trip curve classification',
        'Clasificación de curvas de disparo magnético'
      ),
      conditions: loc(
        'Minidisjuntores (DIN) para instalações residenciais, comerciais e similares.',
        'Miniature circuit breakers (DIN rail) for residential, commercial, and similar installations.',
        'Interruptores automáticos modulares (DIN) para instalaciones residenciales, comerciales y similares.'
      ),
      units: loc('Múltiplo de In | Correntes em A', 'Multiple of In | Currents in A', 'Múltiplo de In | Corrientes en A'),
      reviewedAt: '2026-12-08',
      notes: loc(
        'Correntes nominais comerciais típicas: 6, 10, 16, 20, 25, 32, 40, 50, 63 A.',
        'Typical commercial rated currents: 6, 10, 16, 20, 25, 32, 40, 50, 63 A.',
        'Corrientes nominales comerciales habituales: 6, 10, 16, 20, 25, 32, 40, 50, 63 A.'
      ),
      columns: [
        loc('Curva', 'Curve', 'Curva'),
        loc('Faixa de Disparo Magnético', 'Magnetic Trip Range', 'Rango de Disparo Magnético'),
        loc('Aplicação Típica', 'Typical Application', 'Aplicación Típica')
      ],
      rows: [
        [
          loc('Curva B', 'Curve B', 'Curva B'),
          loc('3 × In a 5 × In', '3 × In to 5 × In', '3 × In a 5 × In'),
          loc(
            'Cargas resistivas (chuveiros, aquecedores, iluminação incandescente/LED, tomadas)',
            'Resistive loads (electric heaters, LED/incandescent lighting, general outlets)',
            'Cargas resistivas (calentadores, alumbrado LED/incandescente, tomas generales)'
          )
        ],
        [
          loc('Curva C', 'Curve C', 'Curva C'),
          loc('5 × In a 10 × In', '5 × In to 10 × In', '5 × In a 10 × In'),
          loc(
            'Cargas indutivas moderadas (ar-condicionado, micro-ondas, motores pequenos, iluminação fluorescente)',
            'Moderate inductive loads (air conditioning, microwaves, small motors, fluorescent lighting)',
            'Cargas inductivas moderadas (aire acondicionado, microondas, pequeños motores, fluorescencia)'
          )
        ],
        [
          loc('Curva D', 'Curve D', 'Curva D'),
          loc('10 × In a 20 × In', '10 × In to 20 × In', '10 × In a 20 × In'),
          loc(
            'Cargas com alta corrente de partida (motores pesados, transformadores, máquinas de solda)',
            'High-inrush loads (heavy motors, transformers, welding equipment)',
            'Cargas con alta corriente de arranque (motores pesados, transformadores, equipos de soldadura)'
          )
        ]
      ]
    },
    {
      id: 'conduits',
      title: loc(
        'Eletrodutos — Taxa Máxima de Ocupação',
        'Conduits — Maximum Fill Ratio',
        'Tubos Protectores — Tasa Máxima de Ocupación'
      ),
      reliability: 'normative',
      source: 'ABNT NBR 5410:2004',
      tableRef: loc('Item 6.2.11.1.6', 'Clause 6.2.11.1.6', 'Punto 6.2.11.1.6'),
      conditions: loc(
        'Relação entre a área total dos condutores (incluindo isolação) e a área interna útil do eletroduto.',
        'Ratio of total conductor cross-sectional area (including insulation) to internal conduit cross-sectional area.',
        'Relación entre el área total de los conductores (incluido el aislamiento) y la sección interna útil del tubo.'
      ),
      units: loc('% da área interna', '% of internal area', '% del área interna'),
      reviewedAt: '2026-12-08',
      notes: loc(
        'Facilita o enfiação/desenfiação e evita superaquecimento e danos mecânicos à isolação.',
        'Facilitates wire pulling/replacement and prevents overheating and mechanical damage to insulation.',
        'Facilita el cableado y sustitución, y evita el sobrecalentamiento y daños mecánicos en el aislamiento.'
      ),
      columns: [
        loc('Quantidade de Condutores no Eletroduto', 'Number of Conductors in Conduit', 'Cantidad de Conductores en el Tubo'),
        loc('Taxa Máxima de Ocupação', 'Maximum Fill Ratio', 'Tasa Máxima de Ocupación')
      ],
      rows: [
        [loc('1 condutor ou cabo', '1 conductor or cable', '1 conductor o cable'), '53%'],
        [loc('2 condutores ou cabos', '2 conductors or cables', '2 conductores o cables'), '31%'],
        [loc('3 ou mais condutores ou cabos', '3 or more conductors or cables', '3 o más conductores o cables'), '40%']
      ]
    },
    {
      id: 'conductor-colors',
      title: loc(
        'Identificação por Cores dos Condutores',
        'Conductor Color Identification',
        'Identificación por Colores de los Conductores'
      ),
      reliability: 'normative',
      source: 'ABNT NBR 5410:2004',
      tableRef: loc('Item 6.1.5.3', 'Clause 6.1.5.3', 'Punto 6.1.5.3'),
      conditions: loc(
        'Identificação visual obrigatória quando feita pela cor da isolação.',
        'Mandatory visual identification when performed by insulation color.',
        'Identificación visual obligatoria cuando se realiza mediante el color del aislamiento.'
      ),
      units: loc('Cor padronizada', 'Standardized color', 'Color normalizado'),
      reviewedAt: '2026-12-08',
      notes: loc(
        'Nunca utilizar azul-claro ou verde/amarelo para condutor fase.',
        'Never use light blue or green/yellow for a phase (live) conductor.',
        'Nunca utilizar azul claro ni verde-amarillo para un conductor de fase.'
      ),
      columns: [
        loc('Função do Condutor', 'Conductor Function', 'Función del Conductor'),
        loc('Cor Normativa', 'Normative Color', 'Color Normativo'),
        loc('Observação', 'Note', 'Observación')
      ],
      rows: [
        [
          loc('Neutro (N)', 'Neutral (N)', 'Neutro (N)'),
          loc('Azul-claro', 'Light blue', 'Azul claro'),
          loc('Uso exclusivo para neutro', 'Exclusive for neutral conductor', 'Uso exclusivo para neutro')
        ],
        [
          loc('Proteção / Terra (PE)', 'Protective Earth (PE)', 'Protección / Tierra (PE)'),
          loc('Verde-amarelo ou Verde', 'Green-yellow or Green', 'Verde-amarillo o Verde'),
          loc('Uso exclusivo para aterramento de proteção', 'Exclusive for protective grounding', 'Uso exclusivo para puesta a tierra de protección')
        ],
        [
          loc('PEN (Neutro + Proteção)', 'PEN (Neutral + Earth)', 'PEN (Neutro + Protección)'),
          loc(
            'Azul-claro com anilhas verde-amarelo nos pontos visíveis',
            'Light blue with green-yellow bands at visible terminations',
            'Azul claro con marcas verde-amarillo en los puntos visibles'
          ),
          loc(
            'Permitido apenas em seções >= 10 mm² (Cu)',
            'Permitted only for cross-sections >= 10 mm² (Cu)',
            'Permitido solo en secciones >= 10 mm² (Cu)'
          )
        ],
        [
          loc('Fase (L1, L2, L3)', 'Phase / Line (L1, L2, L3)', 'Fase (L1, L2, L3)'),
          loc(
            'Qualquer cor exceto azul-claro, verde ou verde-amarelo',
            'Any color except light blue, green, or green-yellow',
            'Cualquier color excepto azul claro, verde o verde-amarillo'
          ),
          loc(
            'Usualmente preto, vermelho, branco ou marrom',
            'Commonly black, red, white, or brown',
            'Habitualmente negro, marrón, gris o rojo'
          )
        ]
      ]
    },
    {
      id: 'min-sections',
      title: loc(
        'Seções Mínimas de Condutores em Instalações Fixas',
        'Minimum Conductor Cross-Sections in Fixed Installations',
        'Secciones Mínimas de Conductores en Instalaciones Fijas'
      ),
      reliability: 'normative',
      source: 'ABNT NBR 5410:2004',
      tableRef: loc('Tabela 47', 'Table 47', 'Tabla 47'),
      conditions: loc(
        'Condutores isolados e cabos em instalações fixas de baixa tensão.',
        'Insulated conductors and cables in fixed low-voltage installations.',
        'Conductores aislados y cables en instalaciones fijas de baja tensión.'
      ),
      units: 'mm²',
      reviewedAt: '2026-12-08',
      notes: loc(
        'Mesmo que a corrente de projeto seja baixa, respeitar sempre a seção mínima mecânica.',
        'Even if the design current is low, always observe the minimum mechanical cross-section.',
        'Aunque la corriente de diseño sea baja, respetar siempre la sección mínima mecánica.'
      ),
      columns: [
        loc('Tipo de Circuito', 'Circuit Type', 'Tipo de Circuito'),
        loc('Cobre (Mínimo)', 'Copper (Minimum)', 'Cobre (Mínimo)'),
        loc('Alumínio (Mínimo)', 'Aluminum (Minimum)', 'Aluminio (Mínimo)')
      ],
      rows: [
        [
          loc('Circuitos de iluminação', 'Lighting circuits', 'Circuitos de alumbrado'),
          dec('1,5 mm²'),
          loc('16 mm² (onde permitido)', '16 mm² (where permitted)', '16 mm² (donde esté permitido)')
        ],
        [
          loc('Circuitos de força (incluindo tomadas)', 'Power circuits (including outlets)', 'Circuitos de fuerza (incluidas tomas)'),
          dec('2,5 mm²'),
          loc('16 mm² (onde permitido)', '16 mm² (where permitted)', '16 mm² (donde esté permitido)')
        ],
        [
          loc('Circuitos de sinalização e controle', 'Signaling and control circuits', 'Circuitos de señalización y control'),
          dec('0,5 mm²'),
          loc('Não aplicável', 'Not applicable', 'No aplicable')
        ]
      ]
    },
    {
      id: 'resistivity',
      title: loc(
        'Resistividade Elétrica dos Materiais Condutores',
        'Electrical Resistivity of Conductor Materials',
        'Resistividad Eléctrica de los Materiales Conductores'
      ),
      reliability: 'reference',
      source: loc(
        'IEC 60028 / Literatura de Física e Engenharia Elétrica',
        'IEC 60028 / Physics and Electrical Engineering Literature',
        'IEC 60028 / Literatura de Física e Ingeniería Eléctrica'
      ),
      tableRef: loc('Constantes físicas a 20 °C', 'Physical constants at 20 °C', 'Constantes físicas a 20 °C'),
      conditions: loc('Temperatura de referência de 20 °C.', 'Reference temperature of 20 °C.', 'Temperatura de referencia de 20 °C.'),
      units: 'Ω·mm²/m | Ω·m',
      reviewedAt: '2026-12-08',
      notes: loc(
        'A resistividade aumenta com a temperatura: ρ(T) = ρ20 · [1 + α · (T - 20)].',
        'Resistivity increases with temperature: ρ(T) = ρ20 · [1 + α · (T - 20)].',
        'La resistividad aumenta con la temperatura: ρ(T) = ρ20 · [1 + α · (T - 20)].'
      ),
      columns: [
        loc('Material', 'Material', 'Material'),
        loc('Resistividade a 20 °C (Ω·mm²/m)', 'Resistivity at 20 °C (Ω·mm²/m)', 'Resistividad a 20 °C (Ω·mm²/m)'),
        loc('Coef. de Temperatura α (1/°C)', 'Temp. Coeff. α (1/°C)', 'Coef. de Temperatura α (1/°C)')
      ],
      rows: [
        [loc('Prata (Ag)', 'Silver (Ag)', 'Plata (Ag)'), dec('0,0159'), dec('0,0038')],
        [loc('Cobre eletrolítico (Cu)', 'Electrolytic copper (Cu)', 'Cobre electrolítico (Cu)'), dec('0,0172'), dec('0,00393')],
        [loc('Ouro (Au)', 'Gold (Au)', 'Oro (Au)'), dec('0,0244'), dec('0,0034')],
        [loc('Alumínio (Al)', 'Aluminum (Al)', 'Aluminio (Al)'), dec('0,0282'), dec('0,00403')],
        [loc('Latão', 'Brass', 'Latón'), dec('0,0700'), dec('0,0015')],
        [loc('Aço carbono (ref.)', 'Carbon steel (ref.)', 'Acero al carbono (ref.)'), dec('0,1430'), dec('0,0050')]
      ]
    },
    {
      id: 'motors-ref',
      title: loc(
        'Características Típicas de Motores de Indução Trifásicos (4 Polos, 60 Hz)',
        'Typical Characteristics of 3-Phase Induction Motors (4 Poles, 60 Hz)',
        'Características Típicas de Motores de Inducción Trifásicos (4 Polos, 60 Hz)'
      ),
      reliability: 'manufacturer',
      source: loc(
        'Referência típica de catálogos de fabricantes (ex.: WEG W22 IR3)',
        'Typical manufacturer catalog reference (e.g., WEG W22 IE3/IR3)',
        'Referencia típica de catálogos de fabricantes (p. ej., WEG W22 IE3/IR3)'
      ),
      tableRef: loc(
        'Valores médios de referência — confirmar no catálogo do modelo exato',
        'Typical reference values — verify in the exact model datasheet',
        'Valores medios de referencia — confirmar en la ficha del modelo exacto'
      ),
      conditions: loc(
        'Motores trifásicos 60 Hz, 4 polos (~1740 rpm), rendimento IR3, 220V / 380V.',
        'Three-phase motors 60 Hz, 4 poles (~1740 rpm), IE3/IR3 efficiency, 220 V / 380 V.',
        'Motores trifásicos 60 Hz, 4 polos (~1740 rpm), rendimiento IE3/IR3, 220 V / 380 V.'
      ),
      units: 'CV | kW | A',
      reviewedAt: '2026-12-08',
      notes: loc(
        'Valores típicos de referência. Para projeto definitivo, consultar sempre a placa do motor ou folha de dados do fabricante.',
        'Typical reference values. For final design, always consult the motor nameplate or manufacturer datasheet.',
        'Valores típicos de referencia. Para el proyecto definitivo, consultar siempre la placa del motor o la ficha técnica del fabricante.'
      ),
      columns: [
        loc('Potência (CV)', 'Power (CV)', 'Potencia (CV)'),
        loc('Potência (kW)', 'Power (kW)', 'Potencia (kW)'),
        loc('Corrente Típica 220V (A)', 'Typical Current 220V (A)', 'Corriente Típica 220 V (A)'),
        loc('Corrente Típica 380V (A)', 'Typical Current 380V (A)', 'Corriente Típica 380 V (A)'),
        loc('Rendimento Típico (%)', 'Typical Efficiency (%)', 'Rendimiento Típico (%)')
      ],
      rows: [
        ['1 CV', dec('0,75 kW'), dec('3,0 A'), dec('1,7 A'), dec('82,5%')],
        ['2 CV', dec('1,5 kW'), dec('5,6 A'), dec('3,2 A'), dec('86,5%')],
        ['3 CV', dec('2,2 kW'), dec('8,0 A'), dec('4,6 A'), dec('87,5%')],
        ['5 CV', dec('3,7 kW'), dec('13,2 A'), dec('7,6 A'), dec('89,5%')],
        [dec('7,5 CV'), dec('5,5 kW'), dec('19,4 A'), dec('11,2 A'), dec('91,0%')],
        ['10 CV', dec('7,5 kW'), dec('26,0 A'), dec('15,0 A'), dec('91,7%')],
        ['15 CV', dec('11,0 kW'), dec('38,0 A'), dec('22,0 A'), dec('92,4%')],
        ['20 CV', dec('15,0 kW'), dec('51,0 A'), dec('29,5 A'), dec('93,0%')]
      ]
    }
  ];
}

export const TECHNICAL_TABLES = getTechnicalTables('pt-BR');
