// MERIDIAN Preliminary Conductor Sizing Engine (Reference: ABNT NBR 5410:2004)
import { parsePositive, roundSmart } from '../../core/utils.js';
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
  const powerW = parsePositive(params.powerW, 'Potência (W)');
  const voltage = parsePositive(params.voltage, 'Tensão (V)');
  const lengthM = parsePositive(params.lengthM, 'Comprimento (m)');
  const pf = parsePositive(params.pf, 'Fator de Potência');
  if (pf > 1) throw new Error('Fator de Potência deve estar entre 0,01 e 1,00.');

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
  steps.push({
    title: '1. Corrente de Projeto (IB)',
    detail: `IB = ${powerW} / (${supplySystem === 'tri' ? '√3 × ' : ''}${voltage} × ${pf}) = ${roundSmart(ib, 2)} A`,
    status: 'ok'
  });

  // Verificação de disponibilidade normativa para Alumínio
  if (material === 'al') {
    return {
      conclusive: false,
      ib: roundSmart(ib, 2),
      steps,
      reason: 'Condutores de alumínio possuem restrições normativas severas na ABNT NBR 5410 (item 6.2.3.8: uso proibido em residências e seção mínima de 16 mm²). As tabelas de ampacidade de alumínio não estão habilitadas para recomendação automática neste módulo preliminar.'
    };
  }

  const ampTable = insulation === 'XLPE' ? AMPACITY_CU_XLPE_30C : AMPACITY_CU_PVC_30C;
  const methodTable = ampTable[installMethod]?.[Number(loadedConductors)];
  if (!methodTable) {
    return {
      conclusive: false,
      ib: roundSmart(ib, 2),
      steps,
      reason: 'Combinação de método de instalação e número de condutores carregados não disponível na tabela normativa carregada.'
    };
  }

  // 2. Fatores de correção
  const ft = TEMP_CORRECTION_AIR[insulation]?.[Number(ambientTemp)];
  const fg = GROUPING_CORRECTION[Number(groupedCircuits)];
  if (!ft || !fg) {
    return {
      conclusive: false,
      ib: roundSmart(ib, 2),
      steps,
      reason: 'Temperatura ambiente ou quantidade de circuitos agrupados fora da faixa tabelada (10–60 °C / 1–9 circuitos). Consulte a ABNT NBR 5410 diretamente.'
    };
  }

  const fTotal = ft * fg;
  const izRequired = ib / fTotal;
  steps.push({
    title: '2. Fatores de Correção (NBR 5410 Tab. 40 e 42)',
    detail: `ft (${ambientTemp}°C, ${insulation}) = ${ft.toFixed(2)} | fg (${groupedCircuits} circ.) = ${fg.toFixed(2)} | Fator combinado = ${roundSmart(fTotal, 3)} | Iz mín. tabelada = ${roundSmart(izRequired, 2)} A`,
    status: 'ok'
  });

  // 3. Seção mínima normativa (Tabela 47)
  const minSection = circuitType === 'lighting' ? 1.5 : circuitType === 'power' ? 2.5 : 1.5;
  steps.push({
    title: '3. Seção Mínima Normativa (NBR 5410 Tab. 47)',
    detail: `Mínimo para ${circuitType === 'lighting' ? 'iluminação' : circuitType === 'power' ? 'força/tomadas' : 'controle'}: ${minSection} mm² (Cobre)`,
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
      ib: roundSmart(ib, 2),
      ft,
      fg,
      steps,
      reason: `Nenhuma seção entre ${minSection} mm² e 120 mm² atendeu simultaneamente à capacidade de condução corrigida (${roundSmart(izRequired, 2)} A) e ao limite de queda de tensão (${maxDropPct}%). Avalie cabos em paralelo, seção maior ou redução de comprimento.`
    };
  }

  steps.push({
    title: '4. Capacidade de Condução Corrigida (Iz\')',
    detail: `Seção ${chosen.section} mm²: Iz tabelada = ${chosen.izTab} A → Iz' = ${roundSmart(chosen.izCorr, 2)} A (≥ IB = ${roundSmart(ib, 2)} A)`,
    status: 'ok'
  });

  steps.push({
    title: '5. Verificação de Queda de Tensão',
    detail: `ΔV = ${roundSmart(chosen.deltaV, 2)} V (${roundSmart(chosen.deltaVPct, 2)}% ≤ limite ${maxDropPct}%)`,
    status: 'ok'
  });

  // 6. Coordenação preliminar de proteção contra sobrecarga (IB <= In <= Iz')
  const breaker = STANDARD_BREAKERS_A.find((inA) => inA >= ib && inA <= chosen.izCorr) || null;
  if (breaker) {
    steps.push({
      title: '6. Proteção contra Sobrecarga (IB ≤ In ≤ Iz\')',
      detail: `Disjuntor comercial compatível: ${breaker} A (${roundSmart(ib, 2)} A ≤ ${breaker} A ≤ ${roundSmart(chosen.izCorr, 2)} A)`,
      status: 'ok'
    });
  } else {
    steps.push({
      title: '6. Proteção contra Sobrecarga (IB ≤ In ≤ Iz\')',
      detail: `Nenhum disjuntor padrão encontrado entre IB (${roundSmart(ib, 2)} A) e Iz' (${roundSmart(chosen.izCorr, 2)} A). Considere elevar a seção do condutor.`,
      status: 'warn'
    });
  }

  return {
    conclusive: true,
    ib: roundSmart(ib, 2),
    ft,
    fg,
    section: chosen.section,
    izTab: chosen.izTab,
    izCorr: roundSmart(chosen.izCorr, 2),
    deltaV: roundSmart(chosen.deltaV, 2),
    deltaVPct: roundSmart(chosen.deltaVPct, 2),
    breaker,
    steps,
    justification: `Seção preliminar de ${chosen.section} mm² (Cobre, ${insulation}, método ${installMethod}) atende à seção mínima (${minSection} mm²), à ampacidade corrigida (${roundSmart(chosen.izCorr, 2)} A ≥ ${roundSmart(ib, 2)} A) e à queda de tensão (${roundSmart(chosen.deltaVPct, 2)}% ≤ ${maxDropPct}%).`
  };
}
