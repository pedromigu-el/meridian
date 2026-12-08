// MERIDIAN Safe Mathematical Expression Parser (Recursive Descent — NO eval, NO Function)

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error('Fatorial exige um número inteiro não negativo.');
  if (n > 170) throw new Error('Fatorial excede o limite numérico (máx. 170!).');
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function tokenize(expr) {
  const s = String(expr ?? '').replace(/×/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/,/g, '.').trim();
  if (!s) throw new Error('Expressão vazia.');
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
        if (!expDigits) throw new Error('Notação científica incompleta.');
        numStr += expDigits;
      }
      const val = Number(numStr);
      if (!Number.isFinite(val)) throw new Error(`Número inválido: ${numStr}`);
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

    throw new Error(`Caractere não suportado na expressão: "${ch}"`);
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
      if (Math.abs(Math.cos(r)) < 1e-12) throw new Error('Tangente indefinida neste ângulo.');
      return Math.tan(r);
    },
    asin: (x) => {
      if (x < -1 || x > 1) throw new Error('asin(x) exige -1 ≤ x ≤ 1.');
      return fromRad(Math.asin(x));
    },
    acos: (x) => {
      if (x < -1 || x > 1) throw new Error('acos(x) exige -1 ≤ x ≤ 1.');
      return fromRad(Math.acos(x));
    },
    atan: (x) => fromRad(Math.atan(x)),
    sqrt: (x) => {
      if (x < 0) throw new Error('Raiz quadrada de número negativo não é real.');
      return Math.sqrt(x);
    },
    cbrt: (x) => Math.cbrt(x),
    log: (x) => {
      if (x <= 0) throw new Error('Logaritmo exige argumento positivo.');
      return Math.log10(x);
    },
    ln: (x) => {
      if (x <= 0) throw new Error('Logaritmo natural exige argumento positivo.');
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
        if (right === 0) throw new Error('Divisão por zero.');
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
    if (!tok) throw new Error('Fim inesperado da expressão.');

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
          throw new Error(`Esperado "(" após a função ${tok.value}.`);
        }
        consume();
        const arg = parseExpression();
        if (peek()?.type !== 'op' || peek().value !== ')') {
          throw new Error(`Esperado ")" ao final de ${tok.value}(...).`);
        }
        consume();
        return FUNCTIONS[tok.value](arg);
      }
      throw new Error(`Função ou constante desconhecida: "${tok.value}"`);
    }

    if (tok.type === 'op' && tok.value === '(') {
      consume();
      const val = parseExpression();
      if (peek()?.type !== 'op' || peek().value !== ')') {
        throw new Error('Parêntese não fechado.');
      }
      consume();
      return val;
    }

    throw new Error(`Token inesperado: "${tok.value}"`);
  }

  const result = parseExpression();
  if (pos < tokens.length) {
    throw new Error(`Token inesperado restante: "${tokens[pos].value}"`);
  }
  if (!Number.isFinite(result)) {
    throw new Error('Resultado fora do intervalo numérico representável.');
  }
  return Math.abs(result) < 1e-14 ? 0 : Number(result.toPrecision(12));
}
