// MERIDIAN Electrical Engineering — Pure Calculation Engine (Node-testable)
import { parsePositive, parseNonNegative, roundSmart } from '../../core/utils.js';
import { L, getCurrencySymbol } from '../../core/i18n.js';

const SQRT3 = Math.sqrt(3);

export const RESISTIVITY = {
  cu: 0.0172, // Ω·mm²/m a 20°C
  al: 0.0282  // Ω·mm²/m a 20°C
};

// 1. Lei de Ohm
export function calcOhm({ target, v, i, r }) {
  if (target === 'v') {
    const I = parsePositive(i, L('Corrente (I)', 'Current (I)', 'Corriente (I)'));
    const R = parsePositive(r, L('Resistência (R)', 'Resistance (R)', 'Resistencia (R)'));
    const V = I * R;
    const vr = roundSmart(V, 4);
    return {
      value: vr,
      unit: 'V',
      label: L('Tensão Elétrica (V)', 'Voltage (V)', 'Tensión Eléctrica (V)'),
      formula: 'V = R × I',
      explanation: L(
        `Com corrente de ${I} A atravessando uma resistência de ${R} Ω, a diferença de potencial é ${vr} V.`,
        `With a current of ${I} A flowing through a ${R} Ω resistance, the potential difference is ${vr} V.`,
        `Con una corriente de ${I} A circulando por una resistencia de ${R} Ω, la diferencia de potencial es ${vr} V.`
      )
    };
  }
  if (target === 'i') {
    const V = parsePositive(v, L('Tensão (V)', 'Voltage (V)', 'Tensión (V)'));
    const R = parsePositive(r, L('Resistência (R)', 'Resistance (R)', 'Resistencia (R)'));
    const I = V / R;
    const ir = roundSmart(I, 4);
    return {
      value: ir,
      unit: 'A',
      label: L('Corrente Elétrica (I)', 'Electric Current (I)', 'Corriente Eléctrica (I)'),
      formula: 'I = V / R',
      explanation: L(
        `Aplicando ${V} V sobre ${R} Ω, circula uma corrente elétrica de ${ir} A.`,
        `Applying ${V} V across ${R} Ω produces an electric current of ${ir} A.`,
        `Aplicando ${V} V sobre ${R} Ω circula una corriente eléctrica de ${ir} A.`
      )
    };
  }
  if (target === 'r') {
    const V = parsePositive(v, L('Tensão (V)', 'Voltage (V)', 'Tensión (V)'));
    const I = parsePositive(i, L('Corrente (I)', 'Current (I)', 'Corriente (I)'));
    const R = V / I;
    const rr = roundSmart(R, 4);
    return {
      value: rr,
      unit: 'Ω',
      label: L('Resistência Elétrica (R)', 'Electrical Resistance (R)', 'Resistencia Eléctrica (R)'),
      formula: 'R = V / I',
      explanation: L(
        `Para limitar a corrente a ${I} A sob tensão de ${V} V, a resistência equivalente é ${rr} Ω.`,
        `To limit the current to ${I} A at ${V} V, the equivalent resistance is ${rr} Ω.`,
        `Para limitar la corriente a ${I} A bajo una tensión de ${V} V, la resistencia equivalente es ${rr} Ω.`
      )
    };
  }
  throw new Error(L('Grandeza alvo inválida.', 'Invalid target quantity.', 'Magnitud objetivo no válida.'));
}

// 2. Potência, Corrente e Resistência (CC, Monofásico CA, Trifásico CA)
export function calcPower({ system, mode, voltage, current, power, pf = 1 }) {
  const V = parsePositive(voltage, L('Tensão (V)', 'Voltage (V)', 'Tensión (V)'));
  const FP = system === 'dc' ? 1 : parsePositive(pf, L('Fator de Potência', 'Power Factor', 'Factor de Potencia'));
  if (FP > 1) {
    throw new Error(L(
      'Fator de Potência deve estar entre 0,01 e 1,00.',
      'Power Factor must be between 0.01 and 1.00.',
      'El Factor de Potencia debe estar entre 0,01 y 1,00.'
    ));
  }

  const k = system === 'three' ? SQRT3 : 1;

  if (mode === 'from-current') {
    const I = parsePositive(current, L('Corrente (A)', 'Current (A)', 'Corriente (A)'));
    const S = k * V * I;
    const P = S * FP;
    const Q = system === 'dc' ? 0 : Math.sqrt(Math.max(0, S * S - P * P));
    const R = system === 'dc' ? V / I : (V / I) * FP;
    const sysName = system === 'three'
      ? L('trifásico', 'three-phase', 'trifásico')
      : system === 'ac1'
        ? L('monofásico CA', 'single-phase AC', 'monofásico CA')
        : L('CC', 'DC', 'CC');
    return {
      P: roundSmart(P, 2),
      S: roundSmart(S, 2),
      Q: roundSmart(Q, 2),
      I: roundSmart(I, 4),
      R: roundSmart(R, 4),
      formula: system === 'three' ? 'P = √3 × V × I × cos(φ)' : system === 'ac1' ? 'P = V × I × cos(φ)' : 'P = V × I',
      explanation: L(
        `Potência ativa calculada para sistema ${sysName}.`,
        `Active power calculated for a ${sysName} system.`,
        `Potencia activa calculada para un sistema ${sysName}.`
      )
    };
  }

  // mode === 'from-power'
  const P = parsePositive(power, L('Potência Ativa (W)', 'Active Power (W)', 'Potencia Activa (W)'));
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
    explanation: L(
      `Corrente elétrica nominal estimada para potência ativa de ${P} W sob ${V} V.`,
      `Estimated nominal current for ${P} W active power at ${V} V.`,
      `Corriente eléctrica nominal estimada para una potencia activa de ${P} W a ${V} V.`
    )
  };
}

// 3. Consumo e Custo de Energia
export function calcEnergyCost({ powerW, hoursPerDay, days, tariff }) {
  const P = parsePositive(powerW, L('Potência (W)', 'Power (W)', 'Potencia (W)'));
  const H = parsePositive(hoursPerDay, L('Horas por dia', 'Hours per day', 'Horas al día'));
  if (H > 24) {
    throw new Error(L(
      'Horas por dia não pode ultrapassar 24h.',
      'Hours per day cannot exceed 24 h.',
      'Las horas al día no pueden superar las 24 h.'
    ));
  }
  const D = parsePositive(days, L('Número de dias', 'Number of days', 'Número de días'));
  const sym = getCurrencySymbol();
  const T = parseNonNegative(tariff, L(`Tarifa (${sym}/kWh)`, `Rate (${sym}/kWh)`, `Tarifa (${sym}/kWh)`));

  const kwhDay = (P * H) / 1000;
  const kwhTotal = kwhDay * D;
  const costTotal = kwhTotal * T;
  const kwhTotalR = roundSmart(kwhTotal, 3);

  return {
    kwhDay: roundSmart(kwhDay, 3),
    kwhTotal: kwhTotalR,
    costTotal: roundSmart(costTotal, 2),
    formula: L(
      'E (kWh) = (P × t) / 1000 | Custo = E × Tarifa',
      'E (kWh) = (P × t) / 1000 | Cost = E × Rate',
      'E (kWh) = (P × t) / 1000 | Coste = E × Tarifa'
    ),
    explanation: L(
      `Um equipamento de ${P} W ligado ${H} h/dia durante ${D} dia(s) consome ${kwhTotalR} kWh.`,
      `A ${P} W device running ${H} h/day for ${D} day(s) consumes ${kwhTotalR} kWh.`,
      `Un equipo de ${P} W encendido ${H} h/día durante ${D} día(s) consume ${kwhTotalR} kWh.`
    )
  };
}

// 4. Queda de Tensão
export function calcVoltageDrop({ system, material, voltage, current, lengthM, sectionMm2, pf = 1 }) {
  const V = parsePositive(voltage, L('Tensão (V)', 'Voltage (V)', 'Tensión (V)'));
  const I = parsePositive(current, L('Corrente (A)', 'Current (A)', 'Corriente (A)'));
  const len = parsePositive(lengthM, L('Comprimento (m)', 'Length (m)', 'Longitud (m)'));
  const S = parsePositive(sectionMm2, L('Seção do condutor (mm²)', 'Conductor cross-section (mm²)', 'Sección del conductor (mm²)'));
  const FP = parsePositive(pf, L('Fator de Potência', 'Power Factor', 'Factor de Potencia'));
  if (FP > 1) {
    throw new Error(L(
      'Fator de Potência deve estar entre 0,01 e 1,00.',
      'Power Factor must be between 0.01 and 1.00.',
      'El Factor de Potencia debe estar entre 0,01 y 1,00.'
    ));
  }

  const rho = RESISTIVITY[material];
  if (!rho) {
    throw new Error(L('Material condutor inválido.', 'Invalid conductor material.', 'Material conductor no válido.'));
  }

  const factor = system === 'three' ? SQRT3 : 2;
  const deltaV = (factor * rho * len * I * FP) / S;
  const deltaVPct = (deltaV / V) * 100;
  const endVoltage = V - deltaV;

  return {
    deltaV: roundSmart(deltaV, 3),
    deltaVPct: roundSmart(deltaVPct, 2),
    endVoltage: roundSmart(endVoltage, 2),
    status: deltaVPct <= 4 ? 'ok' : deltaVPct <= 5 ? 'warn' : 'fail',
    formula: system === 'three' ? 'ΔV = (√3 × ρ × L × I × cos(φ)) / S' : 'ΔV = (2 × ρ × L × I × cos(φ)) / S',
    explanation: L(
      `Considerando resistividade de referência a 20 °C (${rho} Ω·mm²/m) e aproximação resistiva (adequada até 50 mm²).`,
      `Using reference resistivity at 20 °C (${rho} Ω·mm²/m) and resistive approximation (suitable up to 50 mm²).`,
      `Considerando resistividad de referencia a 20 °C (${rho} Ω·mm²/m) y aproximación resistiva (adecuada hasta 50 mm²).`
    )
  };
}

// 5. Associação de Resistores (Série e Paralelo)
export function calcResistors(values, mode) {
  if (!Array.isArray(values) || values.length < 2) {
    throw new Error(L(
      'Informe pelo menos 2 resistores.',
      'Enter at least 2 resistors.',
      'Indica al menos 2 resistencias.'
    ));
  }
  const nums = values.map((v, idx) => parsePositive(v, L(`Resistor R${idx + 1}`, `Resistor R${idx + 1}`, `Resistencia R${idx + 1}`)));
  if (mode === 'series') {
    const req = nums.reduce((a, b) => a + b, 0);
    return {
      value: roundSmart(req, 4),
      unit: 'Ω',
      formula: 'Req = R1 + R2 + ... + Rn',
      explanation: L(
        'Em série, a corrente é a mesma em todos os resistores e as resistências se somam.',
        'In series, the same current flows through all resistors and resistances add up.',
        'En serie, la corriente es la misma en todas las resistencias y sus valores se suman.'
      )
    };
  }
  const invSum = nums.reduce((a, b) => a + 1 / b, 0);
  const req = 1 / invSum;
  return {
    value: roundSmart(req, 4),
    unit: 'Ω',
    formula: '1/Req = 1/R1 + 1/R2 + ... + 1/Rn',
    explanation: L(
      'Em paralelo, a tensão é igual em todos os ramos e a resistência equivalente é sempre menor que o menor resistor.',
      'In parallel, voltage is equal across all branches and the equivalent resistance is always smaller than the smallest resistor.',
      'En paralelo, la tensión es igual en todas las ramas y la resistencia equivalente siempre es menor que la resistencia más pequeña.'
    )
  };
}

// 6. Associação de Capacitores (Série e Paralelo)
export function calcCapacitors(values, mode) {
  if (!Array.isArray(values) || values.length < 2) {
    throw new Error(L(
      'Informe pelo menos 2 capacitores.',
      'Enter at least 2 capacitors.',
      'Indica al menos 2 condensadores.'
    ));
  }
  const nums = values.map((v, idx) => parsePositive(v, L(`Capacitor C${idx + 1}`, `Capacitor C${idx + 1}`, `Condensador C${idx + 1}`)));
  if (mode === 'parallel') {
    const ceq = nums.reduce((a, b) => a + b, 0);
    return {
      value: roundSmart(ceq, 4),
      formula: 'Ceq = C1 + C2 + ... + Cn',
      explanation: L(
        'Em paralelo, as capacitâncias se somam diretamente.',
        'In parallel, capacitances add directly.',
        'En paralelo, las capacidades se suman directamente.'
      )
    };
  }
  const invSum = nums.reduce((a, b) => a + 1 / b, 0);
  const ceq = 1 / invSum;
  return {
    value: roundSmart(ceq, 4),
    formula: '1/Ceq = 1/C1 + 1/C2 + ... + 1/Cn',
    explanation: L(
      'Em série, a capacitância equivalente é sempre menor que a do menor capacitor.',
      'In series, the equivalent capacitance is always smaller than the smallest capacitor.',
      'En serie, la capacidad equivalente siempre es menor que la del condensador más pequeño.'
    )
  };
}

// 7. Divisor de Tensão
export function calcVoltageDivider({ vin, r1, r2 }) {
  const Vin = parsePositive(vin, L('Tensão de Entrada (Vin)', 'Input Voltage (Vin)', 'Tensión de Entrada (Vin)'));
  const R1 = parsePositive(r1, L('Resistor R1', 'Resistor R1', 'Resistencia R1'));
  const R2 = parsePositive(r2, L('Resistor R2', 'Resistor R2', 'Resistencia R2'));
  const vout = Vin * (R2 / (R1 + R2));
  const currentMa = (Vin / (R1 + R2)) * 1000;
  const voutR = roundSmart(vout, 4);
  const ratioR = roundSmart((R2 / (R1 + R2)) * 100, 2);
  return {
    vout: voutR,
    currentMa: roundSmart(currentMa, 4),
    ratio: ratioR,
    formula: 'Vout = Vin × [R2 / (R1 + R2)]',
    explanation: L(
      `A tensão sobre R2 é ${voutR} V (${ratioR}% de Vin), sem carga conectada.`,
      `The voltage across R2 is ${voutR} V (${ratioR}% of Vin), with no load connected.`,
      `La tensión sobre R2 es ${voutR} V (${ratioR}% de Vin), sin carga conectada.`
    )
  };
}

// 8. Conversão de Potência de Motores (CV, HP, kW, W)
export function convertMotorPower(value, fromUnit) {
  const val = parseNonNegative(value, L('Potência', 'Power', 'Potencia'));
  const toWatts = {
    cv: 735.49875,
    hp: 745.69987,
    kw: 1000,
    w: 1
  };
  if (!toWatts[fromUnit]) {
    throw new Error(L('Unidade inválida.', 'Invalid unit.', 'Unidad no válida.'));
  }
  const watts = val * toWatts[fromUnit];
  return {
    cv: roundSmart(watts / toWatts.cv, 4),
    hp: roundSmart(watts / toWatts.hp, 4),
    kw: roundSmart(watts / toWatts.kw, 4),
    w: roundSmart(watts, 2),
    formula: L(
      '1 CV = 735,5 W | 1 HP = 745,7 W | 1 kW = 1000 W',
      '1 CV = 735.5 W | 1 HP = 745.7 W | 1 kW = 1000 W',
      '1 CV = 735,5 W | 1 HP = 745,7 W | 1 kW = 1000 W'
    )
  };
}

// 9. Rotação Síncrona e Escorregamento de Motores
export function calcMotorSpeed({ freqHz, poles, rotorRpm }) {
  const f = parsePositive(freqHz, L('Frequência (Hz)', 'Frequency (Hz)', 'Frecuencia (Hz)'));
  const p = parsePositive(poles, L('Número de Polos', 'Number of Poles', 'Número de Polos'));
  if (!Number.isInteger(p) || p < 2 || p % 2 !== 0) {
    throw new Error(L(
      'O número de polos deve ser um inteiro par (2, 4, 6, 8...).',
      'Number of poles must be an even integer (2, 4, 6, 8...).',
      'El número de polos debe ser un entero par (2, 4, 6, 8...).'
    ));
  }
  const ns = (120 * f) / p;
  let slipPct = null;
  if (rotorRpm !== '' && rotorRpm !== null && rotorRpm !== undefined) {
    const n = parseNonNegative(rotorRpm, L('Rotação do Rotor (rpm)', 'Rotor Speed (rpm)', 'Velocidad del Rotor (rpm)'));
    if (n > ns) {
      throw new Error(L(
        `A rotação do rotor (${n} rpm) não pode superar a rotação síncrona (${ns} rpm) em modo motor.`,
        `Rotor speed (${n} rpm) cannot exceed synchronous speed (${ns} rpm) in motor mode.`,
        `La velocidad del rotor (${n} rpm) no puede superar la velocidad síncrona (${ns} rpm) en modo motor.`
      ));
    }
    slipPct = roundSmart(((ns - n) / ns) * 100, 2);
  }
  const nsR = roundSmart(ns, 2);
  return {
    ns: nsR,
    slipPct,
    formula: 'ns = (120 × f) / p | s(%) = [(ns - n) / ns] × 100',
    explanation: L(
      `Para ${f} Hz e ${p} polos, o campo girante gira a ${nsR} rpm.`,
      `At ${f} Hz with ${p} poles, the rotating magnetic field turns at ${nsR} rpm.`,
      `Para ${f} Hz y ${p} polos, el campo giratorio rota a ${nsR} rpm.`
    )
  };
}

// 10. Corrente Nominal de Motor Elétrico
export function calcMotorCurrent({ powerVal, powerUnit, voltage, system, efficiencyPct, pf }) {
  const conv = convertMotorPower(powerVal, powerUnit);
  const Pmec = conv.w;
  if (Pmec <= 0) {
    throw new Error(L(
      'Potência deve ser maior que zero.',
      'Power must be greater than zero.',
      'La potencia debe ser mayor que cero.'
    ));
  }
  const V = parsePositive(voltage, L('Tensão (V)', 'Voltage (V)', 'Tensión (V)'));
  const eta = parsePositive(efficiencyPct, L('Rendimento (%)', 'Efficiency (%)', 'Rendimiento (%)')) / 100;
  if (eta > 1) {
    throw new Error(L(
      'Rendimento não pode exceder 100%.',
      'Efficiency cannot exceed 100%.',
      'El rendimiento no puede superar el 100%.'
    ));
  }
  const FP = parsePositive(pf, L('Fator de Potência', 'Power Factor', 'Factor de Potencia'));
  if (FP > 1) {
    throw new Error(L(
      'Fator de Potência não pode exceder 1,00.',
      'Power Factor cannot exceed 1.00.',
      'El Factor de Potencia no puede superar 1,00.'
    ));
  }

  const k = system === 'three' ? SQRT3 : 1;
  const Pelec = Pmec / eta;
  const In = Pelec / (k * V * FP);

  return {
    currentA: roundSmart(In, 2),
    elecPowerW: roundSmart(Pelec, 1),
    mechPowerW: roundSmart(Pmec, 1),
    formula: system === 'three' ? 'In = Pmec / (√3 × V × η × cos(φ))' : 'In = Pmec / (V × η × cos(φ))',
    explanation: L(
      `Corrente nominal estimada considerando rendimento de ${efficiencyPct}% e fator de potência ${FP}.`,
      `Estimated nominal current assuming ${efficiencyPct}% efficiency and ${FP} power factor.`,
      `Corriente nominal estimada considerando un rendimiento del ${efficiencyPct}% y factor de potencia ${FP}.`
    )
  };
}
