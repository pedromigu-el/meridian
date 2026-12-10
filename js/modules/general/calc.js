// MERIDIAN General Calculators — Pure Logic (Node-testable, zero eval/Function)
import { parseNumber, parsePositive, parseNonNegative, roundSmart } from '../../core/utils.js';
import { L } from '../../core/i18n.js';
import { evaluateScientificExpression } from '../science/parser.js';

export function evalBasicExpression(expr) {
  const cleaned = String(expr ?? '').replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '.').trim();
  if (!cleaned || !/^[0-9+\-*/().\s]+$/.test(cleaned)) {
    throw new Error(L(
      'Expressão matemática inválida.',
      'Invalid mathematical expression.',
      'Expresión matemática no válida.'
    ));
  }
  const result = evaluateScientificExpression(cleaned, 'DEG');
  if (!Number.isFinite(result)) {
    throw new Error(L(
      'Resultado indefinido (ex.: divisão por zero).',
      'Undefined result (e.g., division by zero).',
      'Resultado indefinido (p. ej., división entre cero).'
    ));
  }
  return roundSmart(result, 8);
}

export function calcPercentage({ mode, a, b }) {
  const A = parseNumber(a, L('Valor A', 'Value A', 'Valor A'));
  const B = parseNumber(b, L('Valor B', 'Value B', 'Valor B'));

  if (mode === 'of') {
    // A% de B
    return {
      value: roundSmart((A / 100) * B, 4),
      label: L(`${A}% de ${B}`, `${A}% of ${B}`, `${A}% de ${B}`)
    };
  }
  if (mode === 'what-pct') {
    // A é quantos % de B?
    if (B === 0) {
      throw new Error(L(
        'O valor base (B) não pode ser zero.',
        'Base value (B) cannot be zero.',
        'El valor base (B) no puede ser cero.'
      ));
    }
    return {
      value: roundSmart((A / B) * 100, 4),
      unit: '%',
      label: L(`${A} em relação a ${B}`, `${A} out of ${B}`, `${A} respecto a ${B}`)
    };
  }
  if (mode === 'increase') {
    // B com acréscimo de A%
    return { value: roundSmart(B * (1 + A / 100), 4), label: `${B} + ${A}%` };
  }
  if (mode === 'decrease') {
    // B com desconto de A%
    return { value: roundSmart(B * (1 - A / 100), 4), label: `${B} - ${A}%` };
  }
  if (mode === 'variation') {
    if (A === 0) {
      throw new Error(L(
        'O valor inicial (A) não pode ser zero.',
        'Initial value (A) cannot be zero.',
        'El valor inicial (A) no puede ser cero.'
      ));
    }
    return {
      value: roundSmart(((B - A) / A) * 100, 4),
      unit: '%',
      label: L(`Variação de ${A} para ${B}`, `Change from ${A} to ${B}`, `Variación de ${A} a ${B}`)
    };
  }
  throw new Error(L(
    'Modo de porcentagem inválido.',
    'Invalid percentage mode.',
    'Modo de porcentaje no válido.'
  ));
}

export function calcCompoundInterest({ principal, monthlyContribution = 0, ratePct, periods }) {
  const P = parseNonNegative(principal, L('Capital inicial', 'Initial principal', 'Capital inicial'));
  const PMT = parseNonNegative(monthlyContribution, L('Aporte mensal', 'Periodic contribution', 'Aportación periódica'));
  const r = parseNonNegative(ratePct, L('Taxa de juros (%)', 'Interest rate (%)', 'Tipo de interés (%)')) / 100;
  const n = parsePositive(periods, L('Número de períodos', 'Number of periods', 'Número de periodos'));

  let amount;
  if (r === 0) {
    amount = P + PMT * n;
  } else {
    const factor = Math.pow(1 + r, n);
    amount = P * factor + PMT * ((factor - 1) / r);
  }
  const totalInvested = P + PMT * n;
  const totalInterest = amount - totalInvested;

  return {
    amount: roundSmart(amount, 2),
    totalInvested: roundSmart(totalInvested, 2),
    totalInterest: roundSmart(totalInterest, 2)
  };
}

export function calcRuleOfThree({ a, b, c, inverse = false }) {
  const A = parseNumber(a, L('Valor A', 'Value A', 'Valor A'));
  const B = parseNumber(b, L('Valor B', 'Value B', 'Valor B'));
  const C = parseNumber(c, L('Valor C', 'Value C', 'Valor C'));
  if (!inverse) {
    if (A === 0) {
      throw new Error(L(
        'Valor A não pode ser zero na regra de três direta.',
        'Value A cannot be zero in direct rule of three.',
        'El valor A no puede ser cero en la regla de tres directa.'
      ));
    }
    return { x: roundSmart((B * C) / A, 4), formula: 'X = (B × C) / A' };
  }
  if (C === 0) {
    throw new Error(L(
      'Valor C não pode ser zero na regra de três inversa.',
      'Value C cannot be zero in inverse rule of three.',
      'El valor C no puede ser cero en la regla de tres inversa.'
    ));
  }
  return { x: roundSmart((A * B) / C, 4), formula: 'X = (A × B) / C' };
}
