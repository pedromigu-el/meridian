// MERIDIAN Offline QR Code Encoder (ISO/IEC 18004, Byte Mode, EC Level M, Versions 1..6)
// 100% local, zero external dependencies.
import { L } from '../../core/i18n.js';

const VERSION_SPECS = {
  // [size, dataCodewords, ecCodewordsPerBlock, numBlocks, alignPositions]
  1: [21, 16, 10, 1, []],
  2: [25, 28, 16, 1, [6, 18]],
  3: [29, 44, 26, 1, [6, 22]],
  4: [33, 64, 18, 2, [6, 26]],
  5: [37, 86, 24, 2, [6, 30]],
  6: [41, 108, 16, 4, [6, 34]]
};

// GF(256) tables with primitive polynomial 0x11D
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
{
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
}

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(ecLen) {
  let poly = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], GF_EXP[i]);
    }
    poly = next;
  }
  return poly;
}

function rsCompute(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const res = new Uint8Array(ecLen);
  for (const b of data) {
    const factor = b ^ res[0];
    res.copyWithin(0, 1);
    res[ecLen - 1] = 0;
    for (let i = 0; i < ecLen; i++) {
      res[i] ^= gfMul(gen[i + 1], factor);
    }
  }
  return res;
}

function selectVersion(byteLen) {
  for (let v = 1; v <= 6; v++) {
    const maxBytes = VERSION_SPECS[v][1] - 2; // 4-bit mode + 8-bit len + 4-bit terminator = 2 bytes overhead
    if (byteLen <= maxBytes) return v;
  }
  throw new Error(L(
    'Conteúdo excede o limite de 106 bytes do gerador QR offline (versões 1–6). Reduza o texto.',
    'Content exceeds the 106-byte limit of the offline QR generator (versions 1–6). Shorten the text.',
    'El contenido supera el límite de 106 bytes del generador QR sin conexión (versiones 1–6). Reduzca el texto.'
  ));
}

export function encodeQRMatrix(text) {
  const bytes = new TextEncoder().encode(String(text ?? ''));
  if (!bytes.length) {
    throw new Error(L(
      'Informe um conteúdo para gerar o QR Code.',
      'Enter content to generate the QR Code.',
      'Introduzca contenido para generar el código QR.'
    ));
  }

  const version = selectVersion(bytes.length);
  const [size, dataCap, ecPerBlock, numBlocks, alignPos] = VERSION_SPECS[version];

  // Build bit stream (Byte mode 0100)
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);
  const totalDataBits = dataCap * 8;
  pushBits(0, Math.min(4, totalDataBits - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCw = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    dataCw.push(byte);
  }
  const padBytes = [0xec, 0x11];
  for (let i = 0; dataCw.length < dataCap; i++) dataCw.push(padBytes[i % 2]);

  // Split into blocks & compute Reed-Solomon EC
  const blockLen = Math.floor(dataCap / numBlocks);
  const dataBlocks = [];
  const ecBlocks = [];
  for (let b = 0; b < numBlocks; b++) {
    const slice = dataCw.slice(b * blockLen, (b + 1) * blockLen);
    dataBlocks.push(slice);
    ecBlocks.push(rsCompute(slice, ecPerBlock));
  }

  // Interleave
  const finalCw = [];
  for (let i = 0; i < blockLen; i++) {
    for (let b = 0; b < numBlocks; b++) finalCw.push(dataBlocks[b][i]);
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (let b = 0; b < numBlocks; b++) finalCw.push(ecBlocks[b][i]);
  }

  // Matrix setup
  const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

  const setMod = (r, c, val, func = true) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      mat[r][c] = val ? 1 : 0;
      if (func) isFunc[r][c] = 1;
    }
  };

  // Finder patterns + separators
  const drawFinder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const dark = inside && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setMod(r0 + r, c0 + c, dark, true);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    setMod(6, i, i % 2 === 0, true);
    setMod(i, 6, i % 2 === 0, true);
  }

  // Alignment patterns
  for (const r of alignPos) {
    for (const c of alignPos) {
      if (isFunc[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setMod(r + dr, c + dc, dark, true);
        }
      }
    }
  }

  // Dark module & reserve format info
  setMod(size - 8, 8, 1, true);
  for (let i = 0; i < 9; i++) {
    if (!isFunc[8][i]) setMod(8, i, 0, true);
    if (!isFunc[i][8]) setMod(i, 8, 0, true);
  }
  for (let i = size - 8; i < size; i++) {
    if (!isFunc[8][i]) setMod(8, i, 0, true);
    if (!isFunc[i][8]) setMod(i, 8, 0, true);
  }

  // Place data bits with mask 0 ((r + c) % 2 === 0)
  let bitIdx = 0;
  let upward = true;
  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    for (let i = 0; i < size; i++) {
      const r = upward ? size - 1 - i : i;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (isFunc[r][c]) continue;
        const cwIdx = bitIdx >>> 3;
        const bit = cwIdx < finalCw.length ? (finalCw[cwIdx] >>> (7 - (bitIdx & 7))) & 1 : 0;
        const masked = ((r + c) % 2 === 0) ? (bit ^ 1) : bit;
        mat[r][c] = masked;
        bitIdx++;
      }
    }
    upward = !upward;
  }

  // Format info for EC Level M (00) + Mask 0 (000) -> 0b101010000010010 (0x5412)
  const fmtBits = 0x5412;
  for (let i = 0; i <= 5; i++) setMod(8, i, (fmtBits >>> (14 - i)) & 1, true);
  setMod(8, 7, (fmtBits >>> 8) & 1, true);
  setMod(8, 8, (fmtBits >>> 7) & 1, true);
  setMod(7, 8, (fmtBits >>> 6) & 1, true);
  for (let i = 9; i < 15; i++) setMod(14 - i, 8, (fmtBits >>> (14 - i)) & 1, true);

  for (let i = 0; i < 8; i++) setMod(8, size - 1 - i, (fmtBits >>> i) & 1, true);
  for (let i = 8; i < 15; i++) setMod(size - 15 + i, 8, (fmtBits >>> i) & 1, true);

  return { size, version, matrix: mat };
}

export function buildWifiPayload({ ssid, security = 'WPA', password = '', hidden = false }) {
  if (!String(ssid ?? '').trim()) {
    throw new Error(L(
      'Informe o nome da rede Wi-Fi (SSID).',
      'Enter the Wi-Fi network name (SSID).',
      'Introduzca el nombre de la red Wi-Fi (SSID).'
    ));
  }
  const esc = (s) => String(s ?? '').replace(/([\\;,:"])/g, '\\$1');
  const sec = security === 'nopass' ? 'nopass' : security;
  return `WIFI:T:${sec};S:${esc(ssid)};P:${sec === 'nopass' ? '' : esc(password)};H:${hidden ? 'true' : 'false'};;`;
}
