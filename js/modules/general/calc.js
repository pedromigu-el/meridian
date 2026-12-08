// MERIDIAN General Calculators — Pure Logic (Node-testable, zero eval/Function)
import { parseNumber, parsePositive, parseNonNegative, roundSmart } from '../../core/utils.js';
import { evaluateScientificExpression } from '../science/parser.js';

export function evalBasicExpression(expr) {
  const cleaned = String(expr ?? '').replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '.').trim();
  if (!cleaned || !/^[0-9+\-*/().\s]+$/.test(cleaned)) {
    throw new Error('Expressão matemática inválida.');
  }
  const result = evaluateScientificExpression(cleaned, 'DEG');
  if (!Number.isFinite(result)) {
    throw new Error('Resultado indefinido (ex.: divisão por zero).');
  }
  return roundSmart(result, 8);
}

export function calcPercentage({ mode, a, b }) {
  const A = parseNumber(a, 'Valor A');
  const B = parseNumber(b, 'Valor B');

  if (mode === 'of') {
    // A% de B
    return { value: roundSmart((A / 100) * B, 4), label: `${A}% de ${B}` };
  }
  if (mode === 'what-pct') {
    // A é quantos % de B?
    if (B === 0) throw new Error('O valor base (B) não pode ser zero.');
    return { value: roundSmart((A / B) * 100, 4), unit: '%', label: `${A} em relação a ${B}` };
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
    if (A === 0) throw new Error('O valor inicial (A) não pode ser zero.');
    return { value: roundSmart(((B - A) / A) * 100, 4), unit: '%', label: `Variação de ${A} para ${B}` };
  }
  throw new Error('Modo de porcentagem inválido.');
}

export function calcCompoundInterest({ principal, monthlyContribution = 0, ratePct, periods }) {
  const P = parseNonNegative(principal, 'Capital inicial');
  const PMT = parseNonNegative(monthlyContribution, 'Aporte mensal');
  const r = parseNonNegative(ratePct, 'Taxa de juros (%)') / 100;
  const n = parsePositive(periods, 'Número de períodos');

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
  const A = parseNumber(a, 'Valor A');
  const B = parseNumber(b, 'Valor B');
  const C = parseNumber(c, 'Valor C');
  if (!inverse) {
    if (A === 0) throw new Error('Valor A não pode ser zero na regra de três direta.');
    return { x: roundSmart((B * C) / A, 4), formula: 'X = (B × C) / A' };
  }
  if (C === 0) throw new Error('Valor C não pode ser zero na regra de três inversa.');
  return { x: roundSmart((A * B) / C, 4), formula: 'X = (A × B) / C' };
}
