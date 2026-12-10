// MERIDIAN Safe Mathematical Expression Parser (Recursive Descent — NO eval, NO Function)
import { L } from '../../core/i18n.js';

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error(L(
      'Fatorial exige um número inteiro não negativo.',
      'Factorial requires a non-negative integer.',
      'El factorial requiere un número entero no negativo.'
    ));
  }
  if (n > 170) {
    throw new Error(L(
      'Fatorial excede o limite numérico (máx. 170!).',
      'Factorial exceeds numeric limit (max 170!).',
      'El factorial supera el límite numérico (máx. 170!).'
    ));
  }
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function tokenize(expr) {
  const s = String(expr ?? '').replace(/×/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/,/g, '.').trim();
  if (!s) {
    throw new Error(L('Expressão vazia.', 'Empty expression.', 'Expresión vacía.'));
  }
  const tokens = [];
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }

    // Number (including scientific notation like 1.5e-3)
    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      while (i < s.length && /[0-9.]/.test(s[i])) numStr += s[i++];
      if (i < s.length && (s[i] === 'e' || s[i] === 'E')) {
        numStr += s[i++];
        if (i < s.length && (s[i] === '+' || s[i] === '-')) numStr += s[i++];
        let expDigits = '';
        while (i < s.length && /[0-9]/.test(s[i])) expDigits += s[i++];
        if (!expDigits) {
          throw new Error(L(
            'Notação científica incompleta.',
            'Incomplete scientific notation.',
            'Notación científica incompleta.'
          ));
        }
        numStr += expDigits;
      }
      const val = Number(numStr);
      if (!Number.isFinite(val)) {
        throw new Error(L(
          `Número inválido: ${numStr}`,
          `Invalid number: ${numStr}`,
          `Número no válido: ${numStr}`
        ));
      }
      tokens.push({ type: 'num', value: val });
      continue;
    }

    // Identifier (function or constant)
    if (/[a-zA-Z]/.test(ch)) {
      let id = '';
      while (i < s.length && /[a-zA-Z0-9]/.test(s[i])) id += s[i++];
      tokens.push({ type: 'id', value: id.toLowerCase() });
      continue;
    }

    if ('+-*/^()!'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }

    throw new Error(L(
      `Caractere não suportado na expressão: "${ch}"`,
      `Unsupported character in expression: "${ch}"`,
      `Carácter no admitido en la expresión: "${ch}"`
    ));
  }
  return tokens;
}

export function evaluateScientificExpression(expr, angleMode = 'DEG') {
  const tokens = tokenize(expr);
  let pos = 0;
  const peek = () => tokens[pos] || null;
  const consume = () => tokens[pos++];

  const toRad = (x) => (angleMode === 'DEG' ? (x * Math.PI) / 180 : x);
  const fromRad = (x) => (angleMode === 'DEG' ? (x * 180) / Math.PI : x);

  const FUNCTIONS = {
    sin: (x) => Math.sin(toRad(x)),
    cos: (x) => Math.cos(toRad(x)),
    tan: (x) => {
      const r = toRad(x);
      if (Math.abs(Math.cos(r)) < 1e-12) {
        throw new Error(L(
          'Tangente indefinida neste ângulo.',
          'Tangent is undefined at this angle.',
          'Tangente indefinida para este ángulo.'
        ));
      }
      return Math.tan(r);
    },
    asin: (x) => {
      if (x < -1 || x > 1) {
        throw new Error(L(
          'asin(x) exige -1 ≤ x ≤ 1.',
          'asin(x) requires -1 ≤ x ≤ 1.',
          'asin(x) requiere -1 ≤ x ≤ 1.'
        ));
      }
      return fromRad(Math.asin(x));
    },
    acos: (x) => {
      if (x < -1 || x > 1) {
        throw new Error(L(
          'acos(x) exige -1 ≤ x ≤ 1.',
          'acos(x) requires -1 ≤ x ≤ 1.',
          'acos(x) requiere -1 ≤ x ≤ 1.'
        ));
      }
      return fromRad(Math.acos(x));
    },
    atan: (x) => fromRad(Math.atan(x)),
    sqrt: (x) => {
      if (x < 0) {
        throw new Error(L(
          'Raiz quadrada de número negativo não é real.',
          'Square root of a negative number is not real.',
          'La raíz cuadrada de un número negativo no es real.'
        ));
      }
      return Math.sqrt(x);
    },
    cbrt: (x) => Math.cbrt(x),
    log: (x) => {
      if (x <= 0) {
        throw new Error(L(
          'Logaritmo exige argumento positivo.',
          'Logarithm requires a positive argument.',
          'El logaritmo requiere un argumento positivo.'
        ));
      }
      return Math.log10(x);
    },
    ln: (x) => {
      if (x <= 0) {
        throw new Error(L(
          'Logaritmo natural exige argumento positivo.',
          'Natural logarithm requires a positive argument.',
          'El logaritmo natural requiere un argumento positivo.'
        ));
      }
      return Math.log(x);
    },
    abs: (x) => Math.abs(x)
  };

  const CONSTANTS = {
    pi: Math.PI,
    e: Math.E
  };

  function parseExpression() {
    let left = parseTerm();
    while (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm() {
    let left = parsePower();
    while (peek()?.type === 'op' && (peek().value === '*' || peek().value === '/')) {
      const op = consume().value;
      const right = parsePower();
      if (op === '/') {
        if (right === 0) {
          throw new Error(L('Divisão por zero.', 'Division by zero.', 'División por cero.'));
        }
        left /= right;
      } else {
        left *= right;
      }
    }
    return left;
  }

  function parsePower() {
    let base = parseUnary();
    if (peek()?.type === 'op' && peek().value === '^') {
      consume();
      const exp = parsePower(); // right-associative
      base = Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary() {
    if (peek()?.type === 'op' && peek().value === '+') {
      consume();
      return parseUnary();
    }
    if (peek()?.type === 'op' && peek().value === '-') {
      consume();
      return -parseUnary();
    }
    return parsePostfix();
  }

  function parsePostfix() {
    let val = parsePrimary();
    while (peek()?.type === 'op' && peek().value === '!') {
      consume();
      val = factorial(val);
    }
    return val;
  }

  function parsePrimary() {
    const tok = peek();
    if (!tok) {
      throw new Error(L(
        'Fim inesperado da expressão.',
        'Unexpected end of expression.',
        'Fin inesperado de la expresión.'
      ));
    }

    if (tok.type === 'num') {
      consume();
      return tok.value;
    }

    if (tok.type === 'id') {
      consume();
      if (Object.prototype.hasOwnProperty.call(CONSTANTS, tok.value)) {
        return CONSTANTS[tok.value];
      }
      if (Object.prototype.hasOwnProperty.call(FUNCTIONS, tok.value)) {
        if (peek()?.type !== 'op' || peek().value !== '(') {
          throw new Error(L(
            `Esperado "(" após a função ${tok.value}.`,
            `Expected "(" after function ${tok.value}.`,
            `Se esperaba "(" después de la función ${tok.value}.`
          ));
        }
        consume();
        const arg = parseExpression();
        if (peek()?.type !== 'op' || peek().value !== ')') {
          throw new Error(L(
            `Esperado ")" ao final de ${tok.value}(...).`,
            `Expected ")" at the end of ${tok.value}(...).`,
            `Se esperaba ")" al final de ${tok.value}(...).`
          ));
        }
        consume();
        return FUNCTIONS[tok.value](arg);
      }
      throw new Error(L(
        `Função ou constante desconhecida: "${tok.value}"`,
        `Unknown function or constant: "${tok.value}"`,
        `Función o constante desconocida: "${tok.value}"`
      ));
    }

    if (tok.type === 'op' && tok.value === '(') {
      consume();
      const val = parseExpression();
      if (peek()?.type !== 'op' || peek().value !== ')') {
        throw new Error(L('Parêntese não fechado.', 'Unclosed parenthesis.', 'Paréntesis sin cerrar.'));
      }
      consume();
      return val;
    }

    throw new Error(L(
      `Token inesperado: "${tok.value}"`,
      `Unexpected token: "${tok.value}"`,
      `Token inesperado: "${tok.value}"`
    ));
  }

  const result = parseExpression();
  if (pos < tokens.length) {
    throw new Error(L(
      `Token inesperado restante: "${tokens[pos].value}"`,
      `Unexpected trailing token: "${tokens[pos].value}"`,
      `Token inesperado restante: "${tokens[pos].value}"`
    ));
  }
  if (!Number.isFinite(result)) {
    throw new Error(L(
      'Resultado fora do intervalo numérico representável.',
      'Result outside representable numeric range.',
      'Resultado fuera del rango numérico representable.'
    ));
  }
  return Math.abs(result) < 1e-14 ? 0 : Number(result.toPrecision(12));
}
