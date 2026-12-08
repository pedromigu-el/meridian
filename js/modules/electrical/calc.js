// MERIDIAN Electrical Engineering — Pure Calculation Engine (Node-testable)
import { parsePositive, parseNonNegative, roundSmart } from '../../core/utils.js';

const SQRT3 = Math.sqrt(3);

export const RESISTIVITY = {
  cu: 0.0172, // Ω·mm²/m a 20°C
  al: 0.0282  // Ω·mm²/m a 20°C
};

// 1. Lei de Ohm
export function calcOhm({ target, v, i, r }) {
  if (target === 'v') {
    const I = parsePositive(i, 'Corrente (I)');
    const R = parsePositive(r, 'Resistência (R)');
    const V = I * R;
    return {
      value: roundSmart(V, 4),
      unit: 'V',
      label: 'Tensão Elétrica (V)',
      formula: 'V = R × I',
      explanation: `Com corrente de ${I} A atravessando uma resistência de ${R} Ω, a diferença de potencial é ${roundSmart(V, 4)} V.`
    };
  }
  if (target === 'i') {
    const V = parsePositive(v, 'Tensão (V)');
    const R = parsePositive(r, 'Resistência (R)');
    const I = V / R;
    return {
      value: roundSmart(I, 4),
      unit: 'A',
      label: 'Corrente Elétrica (I)',
      formula: 'I = V / R',
      explanation: `Aplicando ${V} V sobre ${R} Ω, circula uma corrente elétrica de ${roundSmart(I, 4)} A.`
    };
  }
  if (target === 'r') {
    const V = parsePositive(v, 'Tensão (V)');
    const I = parsePositive(i, 'Corrente (I)');
    const R = V / I;
    return {
      value: roundSmart(R, 4),
      unit: 'Ω',
      label: 'Resistência Elétrica (R)',
      formula: 'R = V / I',
      explanation: `Para limitar a corrente a ${I} A sob tensão de ${V} V, a resistência equivalente é ${roundSmart(R, 4)} Ω.`
    };
  }
  throw new Error('Grandeza alvo inválida.');
}

// 2. Potência, Corrente e Resistência (CC, Monofásico CA, Trifásico CA)
export function calcPower({ system, mode, voltage, current, power, pf = 1 }) {
  const V = parsePositive(voltage, 'Tensão (V)');
  const FP = system === 'dc' ? 1 : parsePositive(pf, 'Fator de Potência');
  if (FP > 1) throw new Error('Fator de Potência deve estar entre 0,01 e 1,00.');

  const k = system === 'three' ? SQRT3 : 1;

  if (mode === 'from-current') {
    const I = parsePositive(current, 'Corrente (A)');
    const S = k * V * I;
    const P = S * FP;
    const Q = system === 'dc' ? 0 : Math.sqrt(Math.max(0, S * S - P * P));
    const R = system === 'dc' ? V / I : (V / I) * FP;
    return {
      P: roundSmart(P, 2),
      S: roundSmart(S, 2),
      Q: roundSmart(Q, 2),
      I: roundSmart(I, 4),
      R: roundSmart(R, 4),
      formula: system === 'three' ? 'P = √3 × V × I × cos(φ)' : system === 'ac1' ? 'P = V × I × cos(φ)' : 'P = V × I',
      explanation: `Potência ativa calculada para sistema ${system === 'three' ? 'trifásico' : system === 'ac1' ? 'monofásico CA' : 'CC'}.`
    };
  }

  // mode === 'from-power'
  const P = parsePositive(power, 'Potência Ativa (W)');
  const I = P / (k * V * FP);
  const S = P / FP;
  const Q = system === 'dc' ? 0 : Math.sqrt(Math.max(0, S * S - P * P));
  const R = (V * V) / P;
  return {
    P: roundSmart(P, 2),
    S: roundSmart(S, 2),
    Q: roundSmart(Q, 2),
    I: roundSmart(I, 4),
    R: roundSmart(R, 4),
    formula: system === 'three' ? 'I = P / (√3 × V × cos(φ))' : system === 'ac1' ? 'I = P / (V × cos(φ))' : 'I = P / V',
    explanation: `Corrente elétrica nominal estimada para potência ativa de ${P} W sob ${V} V.`
  };
}

// 3. Consumo e Custo de Energia
export function calcEnergyCost({ powerW, hoursPerDay, days, tariff }) {
  const P = parsePositive(powerW, 'Potência (W)');
  const H = parsePositive(hoursPerDay, 'Horas por dia');
  if (H > 24) throw new Error('Horas por dia não pode ultrapassar 24h.');
  const D = parsePositive(days, 'Número de dias');
  const T = parseNonNegative(tariff, 'Tarifa (R$/kWh)');

  const kwhDay = (P * H) / 1000;
  const kwhTotal = kwhDay * D;
  const costTotal = kwhTotal * T;

  return {
    kwhDay: roundSmart(kwhDay, 3),
    kwhTotal: roundSmart(kwhTotal, 3),
    costTotal: roundSmart(costTotal, 2),
    formula: 'E (kWh) = (P × t) / 1000 | Custo = E × Tarifa',
    explanation: `Um equipamento de ${P} W ligado ${H} h/dia durante ${D} dia(s) consome ${roundSmart(kwhTotal, 3)} kWh.`
  };
}

// 4. Queda de Tensão
export function calcVoltageDrop({ system, material, voltage, current, lengthM, sectionMm2, pf = 1 }) {
  const V = parsePositive(voltage, 'Tensão (V)');
  const I = parsePositive(current, 'Corrente (A)');
  const L = parsePositive(lengthM, 'Comprimento (m)');
  const S = parsePositive(sectionMm2, 'Seção do condutor (mm²)');
  const FP = parsePositive(pf, 'Fator de Potência');
  if (FP > 1) throw new Error('Fator de Potência deve estar entre 0,01 e 1,00.');

  const rho = RESISTIVITY[material];
  if (!rho) throw new Error('Material condutor inválido.');

  const factor = system === 'three' ? SQRT3 : 2;
  const deltaV = (factor * rho * L * I * FP) / S;
  const deltaVPct = (deltaV / V) * 100;
  const endVoltage = V - deltaV;

  return {
    deltaV: roundSmart(deltaV, 3),
    deltaVPct: roundSmart(deltaVPct, 2),
    endVoltage: roundSmart(endVoltage, 2),
    status: deltaVPct <= 4 ? 'ok' : deltaVPct <= 5 ? 'warn' : 'fail',
    formula: system === 'three' ? 'ΔV = (√3 × ρ × L × I × cos(φ)) / S' : 'ΔV = (2 × ρ × L × I × cos(φ)) / S',
    explanation: `Considerando resistividade de referência a 20 °C (${rho} Ω·mm²/m) e aproximação resistiva (adequada até 50 mm²).`
  };
}

// 5. Associação de Resistores (Série e Paralelo)
export function calcResistors(values, mode) {
  if (!Array.isArray(values) || values.length < 2) {
    throw new Error('Informe pelo menos 2 resistores.');
  }
  const nums = values.map((v, idx) => parsePositive(v, `Resistor R${idx + 1}`));
  if (mode === 'series') {
    const req = nums.reduce((a, b) => a + b, 0);
    return {
      value: roundSmart(req, 4),
      unit: 'Ω',
      formula: 'Req = R1 + R2 + ... + Rn',
      explanation: 'Em série, a corrente é a mesma em todos os resistores e as resistências se somam.'
    };
  }
  const invSum = nums.reduce((a, b) => a + 1 / b, 0);
  const req = 1 / invSum;
  return {
    value: roundSmart(req, 4),
    unit: 'Ω',
    formula: '1/Req = 1/R1 + 1/R2 + ... + 1/Rn',
    explanation: 'Em paralelo, a tensão é igual em todos os ramos e a resistência equivalente é sempre menor que o menor resistor.'
  };
}

// 6. Associação de Capacitores (Série e Paralelo)
export function calcCapacitors(values, mode) {
  if (!Array.isArray(values) || values.length < 2) {
    throw new Error('Informe pelo menos 2 capacitores.');
  }
  const nums = values.map((v, idx) => parsePositive(v, `Capacitor C${idx + 1}`));
  if (mode === 'parallel') {
    const ceq = nums.reduce((a, b) => a + b, 0);
    return {
      value: roundSmart(ceq, 4),
      formula: 'Ceq = C1 + C2 + ... + Cn',
      explanation: 'Em paralelo, as capacitâncias se somam diretamente.'
    };
  }
  const invSum = nums.reduce((a, b) => a + 1 / b, 0);
  const ceq = 1 / invSum;
  return {
    value: roundSmart(ceq, 4),
    formula: '1/Ceq = 1/C1 + 1/C2 + ... + 1/Cn',
    explanation: 'Em série, a capacitância equivalente é sempre menor que a do menor capacitor.'
  };
}

// 7. Divisor de Tensão
export function calcVoltageDivider({ vin, r1, r2 }) {
  const Vin = parsePositive(vin, 'Tensão de Entrada (Vin)');
  const R1 = parsePositive(r1, 'Resistor R1');
  const R2 = parsePositive(r2, 'Resistor R2');
  const vout = Vin * (R2 / (R1 + R2));
  const currentMa = (Vin / (R1 + R2)) * 1000;
  return {
    vout: roundSmart(vout, 4),
    currentMa: roundSmart(currentMa, 4),
    ratio: roundSmart((R2 / (R1 + R2)) * 100, 2),
    formula: 'Vout = Vin × [R2 / (R1 + R2)]',
    explanation: `A tensão sobre R2 é ${roundSmart(vout, 4)} V (${roundSmart((R2 / (R1 + R2)) * 100, 2)}% de Vin), sem carga conectada.`
  };
}

// 8. Conversão de Potência de Motores (CV, HP, kW, W)
export function convertMotorPower(value, fromUnit) {
  const val = parseNonNegative(value, 'Potência');
  const toWatts = {
    cv: 735.49875,
    hp: 745.69987,
    kw: 1000,
    w: 1
  };
  if (!toWatts[fromUnit]) throw new Error('Unidade inválida.');
  const watts = val * toWatts[fromUnit];
  return {
    cv: roundSmart(watts / toWatts.cv, 4),
    hp: roundSmart(watts / toWatts.hp, 4),
    kw: roundSmart(watts / toWatts.kw, 4),
    w: roundSmart(watts, 2),
    formula: '1 CV = 735,5 W | 1 HP = 745,7 W | 1 kW = 1000 W'
  };
}

// 9. Rotação Síncrona e Escorregamento de Motores
export function calcMotorSpeed({ freqHz, poles, rotorRpm }) {
  const f = parsePositive(freqHz, 'Frequência (Hz)');
  const p = parsePositive(poles, 'Número de Polos');
  if (!Number.isInteger(p) || p < 2 || p % 2 !== 0) {
    throw new Error('O número de polos deve ser um inteiro par (2, 4, 6, 8...).');
  }
  const ns = (120 * f) / p;
  let slipPct = null;
  if (rotorRpm !== '' && rotorRpm !== null && rotorRpm !== undefined) {
    const n = parseNonNegative(rotorRpm, 'Rotação do Rotor (rpm)');
    if (n > ns) {
      throw new Error(`A rotação do rotor (${n} rpm) não pode superar a rotação síncrona (${ns} rpm) em modo motor.`);
    }
    slipPct = roundSmart(((ns - n) / ns) * 100, 2);
  }
  return {
    ns: roundSmart(ns, 2),
    slipPct,
    formula: 'ns = (120 × f) / p | s(%) = [(ns - n) / ns] × 100',
    explanation: `Para ${f} Hz e ${p} polos, o campo girante gira a ${roundSmart(ns, 2)} rpm.`
  };
}

// 10. Corrente Nominal de Motor Elétrico
export function calcMotorCurrent({ powerVal, powerUnit, voltage, system, efficiencyPct, pf }) {
  const conv = convertMotorPower(powerVal, powerUnit);
  const Pmec = conv.w;
  if (Pmec <= 0) throw new Error('Potência deve ser maior que zero.');
  const V = parsePositive(voltage, 'Tensão (V)');
  const eta = parsePositive(efficiencyPct, 'Rendimento (%)') / 100;
  if (eta > 1) throw new Error('Rendimento não pode exceder 100%.');
  const FP = parsePositive(pf, 'Fator de Potência');
  if (FP > 1) throw new Error('Fator de Potência não pode exceder 1,00.');

  const k = system === 'three' ? SQRT3 : 1;
  const Pelec = Pmec / eta;
  const In = Pelec / (k * V * FP);

  return {
    currentA: roundSmart(In, 2),
    elecPowerW: roundSmart(Pelec, 1),
    mechPowerW: roundSmart(Pmec, 1),
    formula: system === 'three' ? 'In = Pmec / (√3 × V × η × cos(φ))' : 'In = Pmec / (V × η × cos(φ))',
    explanation: `Corrente nominal estimada considerando rendimento de ${efficiencyPct}% e fator de potência ${FP}.`
  };
}
