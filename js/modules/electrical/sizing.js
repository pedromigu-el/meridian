// MERIDIAN Preliminary Conductor Sizing Engine (Reference: ABNT NBR 5410:2004)
import { parsePositive, roundSmart } from '../../core/utils.js';
import { L } from '../../core/i18n.js';
import {
  AMPACITY_CU_PVC_30C,
  AMPACITY_CU_XLPE_30C,
  TEMP_CORRECTION_AIR,
  GROUPING_CORRECTION,
  STANDARD_BREAKERS_A
} from '../../data/electrical-tables.js';
import { RESISTIVITY } from './calc.js';

const SQRT3 = Math.sqrt(3);

export function sizeConductor(params) {
  const powerW = parsePositive(params.powerW, L('Potência (W)', 'Power (W)', 'Potencia (W)'));
  const voltage = parsePositive(params.voltage, L('Tensão (V)', 'Voltage (V)', 'Tensión (V)'));
  const lengthM = parsePositive(params.lengthM, L('Comprimento (m)', 'Length (m)', 'Longitud (m)'));
  const pf = parsePositive(params.pf, L('Fator de Potência', 'Power Factor', 'Factor de Potencia'));
  if (pf > 1) {
    throw new Error(L(
      'Fator de Potência deve estar entre 0,01 e 1,00.',
      'Power Factor must be between 0.01 and 1.00.',
      'El Factor de Potencia debe estar entre 0,01 y 1,00.'
    ));
  }

  const {
    circuitType,      // 'lighting' | 'power' | 'control'
    material,         // 'cu' | 'al'
    insulation,       // 'PVC' | 'XLPE'
    installMethod,    // 'B1' | 'B2' | 'C'
    loadedConductors, // 2 | 3
    ambientTemp,      // 10..60
    groupedCircuits,  // 1..9
    supplySystem,     // 'mono' | 'bi' | 'tri'
    maxDropPct = 4
  } = params;

  const steps = [];

  // 1. Corrente de projeto (IB)
  const kSys = supplySystem === 'tri' ? SQRT3 : 1;
  const ib = powerW / (kSys * voltage * pf);
  const ibR = roundSmart(ib, 2);
  steps.push({
    title: L('1. Corrente de Projeto (IB)', '1. Design Current (IB)', '1. Corriente de Diseño (IB)'),
    detail: `IB = ${powerW} / (${supplySystem === 'tri' ? '√3 × ' : ''}${voltage} × ${pf}) = ${ibR} A`,
    status: 'ok'
  });

  // Verificação de disponibilidade normativa para Alumínio
  if (material === 'al') {
    return {
      conclusive: false,
      ib: ibR,
      steps,
      reason: L(
        'Condutores de alumínio possuem restrições normativas severas na ABNT NBR 5410 (item 6.2.3.8: uso proibido em residências e seção mínima de 16 mm²). As tabelas de ampacidade de alumínio não estão habilitadas para recomendação automática neste módulo preliminar.',
        'Aluminum conductors are subject to strict normative restrictions in ABNT NBR 5410 (clause 6.2.3.8: prohibited in residential installations and 16 mm² minimum cross-section). Aluminum ampacity tables are not enabled for automatic recommendation in this preliminary module.',
        'Los conductores de aluminio tienen restricciones normativas estrictas en la ABNT NBR 5410 (punto 6.2.3.8: prohibido en viviendas y sección mínima de 16 mm²). Las tablas de intensidad admisible de aluminio no están habilitadas para recomendación automática en este módulo preliminar.'
      )
    };
  }

  const ampTable = insulation === 'XLPE' ? AMPACITY_CU_XLPE_30C : AMPACITY_CU_PVC_30C;
  const methodTable = ampTable[installMethod]?.[Number(loadedConductors)];
  if (!methodTable) {
    return {
      conclusive: false,
      ib: ibR,
      steps,
      reason: L(
        'Combinação de método de instalação e número de condutores carregados não disponível na tabela normativa carregada.',
        'This combination of installation method and number of loaded conductors is not available in the loaded normative table.',
        'La combinación de método de instalación y número de conductores cargados no está disponible en la tabla normativa cargada.'
      )
    };
  }

  // 2. Fatores de correção
  const ft = TEMP_CORRECTION_AIR[insulation]?.[Number(ambientTemp)];
  const fg = GROUPING_CORRECTION[Number(groupedCircuits)];
  if (!ft || !fg) {
    return {
      conclusive: false,
      ib: ibR,
      steps,
      reason: L(
        'Temperatura ambiente ou quantidade de circuitos agrupados fora da faixa tabelada (10–60 °C / 1–9 circuitos). Consulte a ABNT NBR 5410 diretamente.',
        'Ambient temperature or number of grouped circuits is outside the tabulated range (10–60 °C / 1–9 circuits). Consult ABNT NBR 5410 directly.',
        'Temperatura ambiente o número de circuitos agrupados fuera del rango tabulado (10–60 °C / 1–9 circuitos). Consulta directamente la ABNT NBR 5410.'
      )
    };
  }

  const fTotal = ft * fg;
  const izRequired = ib / fTotal;
  const fTotalR = roundSmart(fTotal, 3);
  const izReqR = roundSmart(izRequired, 2);
  steps.push({
    title: L(
      '2. Fatores de Correção (NBR 5410 Tab. 40 e 42)',
      '2. Correction Factors (ABNT NBR 5410 Tables 40 & 42)',
      '2. Factores de Corrección (ABNT NBR 5410 Tablas 40 y 42)'
    ),
    detail: L(
      `ft (${ambientTemp}°C, ${insulation}) = ${ft.toFixed(2)} | fg (${groupedCircuits} circ.) = ${fg.toFixed(2)} | Fator combinado = ${fTotalR} | Iz mín. tabelada = ${izReqR} A`,
      `ft (${ambientTemp} °C, ${insulation}) = ${ft.toFixed(2)} | fg (${groupedCircuits} circ.) = ${fg.toFixed(2)} | Combined factor = ${fTotalR} | Min. tabulated Iz = ${izReqR} A`,
      `ft (${ambientTemp} °C, ${insulation}) = ${ft.toFixed(2)} | fg (${groupedCircuits} circ.) = ${fg.toFixed(2)} | Factor combinado = ${fTotalR} | Iz mín. tabulada = ${izReqR} A`
    ),
    status: 'ok'
  });

  // 3. Seção mínima normativa (Tabela 47)
  const minSection = circuitType === 'lighting' ? 1.5 : circuitType === 'power' ? 2.5 : 1.5;
  const typeLabel = circuitType === 'lighting'
    ? L('iluminação', 'lighting', 'alumbrado')
    : circuitType === 'power'
      ? L('força/tomadas', 'power/outlets', 'fuerza/tomas')
      : L('controle', 'control', 'control');
  steps.push({
    title: L(
      '3. Seção Mínima Normativa (NBR 5410 Tab. 47)',
      '3. Normative Minimum Cross-Section (ABNT NBR 5410 Table 47)',
      '3. Sección Mínima Normativa (ABNT NBR 5410 Tabla 47)'
    ),
    detail: L(
      `Mínimo para ${typeLabel}: ${minSection} mm² (Cobre)`,
      `Minimum for ${typeLabel}: ${minSection} mm² (Copper)`,
      `Mínimo para ${typeLabel}: ${minSection} mm² (Cobre)`
    ),
    status: 'ok'
  });

  // 4. Seleção por capacidade de condução + seção mínima + queda de tensão
  const sections = Object.keys(methodTable).map(Number).sort((a, b) => a - b);
  const rho = RESISTIVITY.cu;
  const dropFactor = supplySystem === 'tri' ? SQRT3 : 2;

  let chosen = null;
  for (const s of sections) {
    if (s < minSection) continue;
    const izTab = methodTable[s];
    const izCorr = izTab * fTotal;
    if (izCorr < ib) continue;

    const deltaV = (dropFactor * rho * lengthM * ib * pf) / s;
    const deltaVPct = (deltaV / voltage) * 100;
    if (deltaVPct <= maxDropPct) {
      chosen = { section: s, izTab, izCorr, deltaV, deltaVPct };
      break;
    }
  }

  if (!chosen) {
    return {
      conclusive: false,
      ib: ibR,
      ft,
      fg,
      steps,
      reason: L(
        `Nenhuma seção entre ${minSection} mm² e 120 mm² atendeu simultaneamente à capacidade de condução corrigida (${izReqR} A) e ao limite de queda de tensão (${maxDropPct}%). Avalie cabos em paralelo, seção maior ou redução de comprimento.`,
        `No cross-section between ${minSection} mm² and 120 mm² simultaneously met the corrected ampacity (${izReqR} A) and voltage drop limit (${maxDropPct}%). Consider parallel cables, a larger section, or shorter run length.`,
        `Ninguna sección entre ${minSection} mm² y 120 mm² cumplió simultáneamente la capacidad de conducción corregida (${izReqR} A) y el límite de caída de tensión (${maxDropPct}%). Evalúa cables en paralelo, mayor sección o menor longitud.`
      )
    };
  }

  const izCorrR = roundSmart(chosen.izCorr, 2);
  const deltaVR = roundSmart(chosen.deltaV, 2);
  const deltaVPctR = roundSmart(chosen.deltaVPct, 2);

  steps.push({
    title: L(
      "4. Capacidade de Condução Corrigida (Iz')",
      "4. Corrected Ampacity (Iz')",
      "4. Capacidad de Conducción Corregida (Iz')"
    ),
    detail: L(
      `Seção ${chosen.section} mm²: Iz tabelada = ${chosen.izTab} A → Iz' = ${izCorrR} A (≥ IB = ${ibR} A)`,
      `Section ${chosen.section} mm²: Tabulated Iz = ${chosen.izTab} A → Iz' = ${izCorrR} A (≥ IB = ${ibR} A)`,
      `Sección ${chosen.section} mm²: Iz tabulada = ${chosen.izTab} A → Iz' = ${izCorrR} A (≥ IB = ${ibR} A)`
    ),
    status: 'ok'
  });

  steps.push({
    title: L('5. Verificação de Queda de Tensão', '5. Voltage Drop Verification', '5. Verificación de Caída de Tensión'),
    detail: L(
      `ΔV = ${deltaVR} V (${deltaVPctR}% ≤ limite ${maxDropPct}%)`,
      `ΔV = ${deltaVR} V (${deltaVPctR}% ≤ limit ${maxDropPct}%)`,
      `ΔV = ${deltaVR} V (${deltaVPctR}% ≤ límite ${maxDropPct}%)`
    ),
    status: 'ok'
  });

  // 6. Coordenação preliminar de proteção contra sobrecarga (IB <= In <= Iz')
  const breaker = STANDARD_BREAKERS_A.find((inA) => inA >= ib && inA <= chosen.izCorr) || null;
  if (breaker) {
    steps.push({
      title: L(
        "6. Proteção contra Sobrecarga (IB ≤ In ≤ Iz')",
        "6. Overload Protection (IB ≤ In ≤ Iz')",
        "6. Protección contra Sobrecarga (IB ≤ In ≤ Iz')"
      ),
      detail: L(
        `Disjuntor comercial compatível: ${breaker} A (${ibR} A ≤ ${breaker} A ≤ ${izCorrR} A)`,
        `Compatible standard breaker: ${breaker} A (${ibR} A ≤ ${breaker} A ≤ ${izCorrR} A)`,
        `Interruptor comercial compatible: ${breaker} A (${ibR} A ≤ ${breaker} A ≤ ${izCorrR} A)`
      ),
      status: 'ok'
    });
  } else {
    steps.push({
      title: L(
        "6. Proteção contra Sobrecarga (IB ≤ In ≤ Iz')",
        "6. Overload Protection (IB ≤ In ≤ Iz')",
        "6. Protección contra Sobrecarga (IB ≤ In ≤ Iz')"
      ),
      detail: L(
        `Nenhum disjuntor padrão encontrado entre IB (${ibR} A) e Iz' (${izCorrR} A). Considere elevar a seção do condutor.`,
        `No standard breaker found between IB (${ibR} A) and Iz' (${izCorrR} A). Consider increasing the conductor cross-section.`,
        `No se encontró ningún interruptor estándar entre IB (${ibR} A) e Iz' (${izCorrR} A). Considera aumentar la sección del conductor.`
      ),
      status: 'warn'
    });
  }

  return {
    conclusive: true,
    ib: ibR,
    ft,
    fg,
    section: chosen.section,
    izTab: chosen.izTab,
    izCorr: izCorrR,
    deltaV: deltaVR,
    deltaVPct: deltaVPctR,
    breaker,
    steps,
    justification: L(
      `Seção preliminar de ${chosen.section} mm² (Cobre, ${insulation}, método ${installMethod}) atende à seção mínima (${minSection} mm²), à ampacidade corrigida (${izCorrR} A ≥ ${ibR} A) e à queda de tensão (${deltaVPctR}% ≤ ${maxDropPct}%).`,
      `Preliminary cross-section of ${chosen.section} mm² (Copper, ${insulation}, method ${installMethod}) meets the minimum section (${minSection} mm²), corrected ampacity (${izCorrR} A ≥ ${ibR} A), and voltage drop (${deltaVPctR}% ≤ ${maxDropPct}%).`,
      `La sección preliminar de ${chosen.section} mm² (Cobre, ${insulation}, método ${installMethod}) cumple la sección mínima (${minSection} mm²), la capacidad de conducción corregida (${izCorrR} A ≥ ${ibR} A) y la caída de tensión (${deltaVPctR}% ≤ ${maxDropPct}%).`
    )
  };
}
