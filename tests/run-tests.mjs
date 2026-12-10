// MERIDIAN Automated Mathematical, Technical & Validation Test Suite
import assert from 'node:assert/strict';
import {
  calcDiscount, calcIncrease, calcDiscountBetween, calcSuccessiveDiscounts, compareOffers,
  convertCulinary, convertOvenTemp, scaleRecipe, calcTrip,
  calcExactAge, calcDateDiffComplete, isLeapYear, shiftDateComplete,
  drawWinners, drawNumberRange, formTeams
} from '../js/modules/everyday/calc.js';
import { FOOD_CATEGORIES, FOOD_DATABASE, FOOD_REFERENCES } from '../js/data/food-database.js';
import { scaleFoodNutrients, filterAndSortFoods, sumMealNutrients, mealToCSV } from '../js/modules/food/calc.js';
import { CATEGORIES } from '../js/core/registry.js';
import PT_BR_DICT from '../js/i18n/pt-BR.js';
import EN_US_DICT from '../js/i18n/en-US.js';
import ES_ES_DICT from '../js/i18n/es-ES.js';
import { storage } from '../js/core/storage.js';
import { generatePasswordBatch, getEffectiveCharset, calcEntropyBits } from '../js/modules/security/calc.js';
import { calcCombustionTrip, calcFlexComparison, calcElectricTrip, calcHybridTrip, calcTruckTrip, compareMobilityScenarios } from '../js/modules/mobility/calc.js';
import { buildPdfFromJpegBytes } from '../js/modules/image/pdf.js';
import { extractSmartPalette, matchNearestMeridianColor } from '../js/modules/colors/calc.js';
import { generateAllPalettes, PALETTE_ALGO_VERSION } from '../js/modules/colors/palettes.js';
import { MOTOR_CLOSURES, MOTOR_STARTERS } from '../js/modules/electrical/motors-diagrams.js';

import {
  calcOhm,
  calcPower,
  calcEnergyCost,
  calcVoltageDrop,
  calcResistors,
  calcCapacitors,
  calcVoltageDivider,
  convertMotorPower,
  calcMotorSpeed,
  calcMotorCurrent
} from '../js/modules/electrical/calc.js';
import { sizeConductor } from '../js/modules/electrical/sizing.js';
import {
  evalBasicExpression,
  calcPercentage,
  calcCompoundInterest,
  calcRuleOfThree
} from '../js/modules/general/calc.js';
import { convertUnit } from '../js/modules/converters/calc.js';
import {
  analyzeText,
  toUpperCaseText,
  toLowerCaseText,
  capitalizeText,
  removeDuplicateSpaces,
  removeEmptyLines,
  generateSecurePassword
} from '../js/modules/text/calc.js';
import { calcAge, calcDateDiff, shiftDateDays, calcEventCountdown } from '../js/modules/productivity/calc.js';
import { hexToRgb, rgbToHex } from '../js/modules/image/ui.js';
import { generatePassword, generatePassphrase, analyzePasswordStrength } from '../js/modules/security/calc.js';
import { buildWorldHierarchy, convertTimeBetweenZones, convert12To24, convert24To12, getZoneSnapshot } from '../js/modules/world/calc.js';
import { WORLD_REGIONS } from '../js/data/world-timezones.js';
import { WORLD_AIRPORTS } from '../js/data/world-airports.js';
import {
  COLOR_FAMILIES,
  COLOR_LIBRARY,
  PASTEL_FAMILIES,
  PASTEL_LIBRARY,
  ALL_COLORS_LIBRARY,
  getFamilyDisplayName,
  getSortedFamilies
} from '../js/data/color-library.js';
import { generateHarmonyPalette, buildGradientCSS, getWcagContrast, oklchToHex, hexToOklch } from '../js/modules/colors/calc.js';
import { projectLonLat, ringToSvgPath, geometryToSvgPath, buildNightPolygonPath } from '../js/modules/world/map.js';
import { auditTranslations, setLocale, t } from '../js/core/i18n.js';
import { formatNumber } from '../js/core/utils.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fromRoot = (rel) => path.join(ROOT_DIR, rel);
import { encodeQRMatrix, buildWifiPayload } from '../js/modules/digital/qrcode.js';
import { validateAndFormatJSON, diffTexts } from '../js/modules/digital/calc.js';
import { evaluateScientificExpression } from '../js/modules/science/parser.js';
import { convertBase, calcGeometry, decodeResistor, calcWave, convertPressure, convertEnergy } from '../js/modules/science/calc.js';

let passed = 0;
const testQueue = [];
function test(name, fn) {
  testQueue.push({ name, fn });
}

console.log('=== MERIDIAN Test Suite ===');

// Electrical
test('Lei de Ohm: V = R * I (10A * 22Ω = 220V)', () => {
  assert.equal(calcOhm({ target: 'v', i: 10, r: 22 }).value, 220);
  assert.equal(calcOhm({ target: 'i', v: 220, r: 22 }).value, 10);
  assert.equal(calcOhm({ target: 'r', v: 220, i: 10 }).value, 22);
});

test('Lei de Ohm: rejeita valores <= 0', () => {
  assert.throws(() => calcOhm({ target: 'i', v: 220, r: 0 }));
  assert.throws(() => calcOhm({ target: 'v', i: -5, r: 10 }));
});

test('Potência elétrica: monofásico e trifásico', () => {
  const mono = calcPower({ system: 'ac1', mode: 'from-current', voltage: 220, current: 10, pf: 0.9 });
  assert.equal(mono.P, 1980);
  assert.equal(mono.S, 2200);

  const tri = calcPower({ system: 'three', mode: 'from-power', voltage: 380, power: 10000, pf: 0.92 });
  assert.ok(Math.abs(tri.I - 16.5162) < 0.01);
});

test('Consumo e custo de energia', () => {
  const r = calcEnergyCost({ powerW: 1500, hoursPerDay: 4, days: 30, tariff: 0.85 });
  assert.equal(r.kwhDay, 6);
  assert.equal(r.kwhTotal, 180);
  assert.equal(r.costTotal, 153);
});

test('Queda de tensão monofásica cobre', () => {
  const r = calcVoltageDrop({ system: 'mono', material: 'cu', voltage: 220, current: 25, lengthM: 30, sectionMm2: 4, pf: 1 });
  // 2 * 0.0172 * 30 * 25 / 4 = 6.45 V -> 2.93%
  assert.equal(r.deltaV, 6.45);
  assert.equal(r.deltaVPct, 2.93);
  assert.equal(r.status, 'ok');
});

test('Associação de resistores e capacitores', () => {
  assert.equal(calcResistors([100, 200, 300], 'series').value, 600);
  assert.equal(calcResistors([100, 100], 'parallel').value, 50);
  assert.equal(calcCapacitors([10, 20], 'parallel').value, 30);
  assert.equal(calcCapacitors([10, 10], 'series').value, 5);
});

test('Divisor de tensão', () => {
  const r = calcVoltageDivider({ vin: 12, r1: 1000, r2: 1000 });
  assert.equal(r.vout, 6);
  assert.equal(r.ratio, 50);
});

test('Motores: conversão CV/HP/kW, rotação síncrona, escorregamento e corrente', () => {
  const p = convertMotorPower(1, 'cv');
  assert.equal(p.kw, 0.7355);
  const spd = calcMotorSpeed({ freqHz: 60, poles: 4, rotorRpm: 1740 });
  assert.equal(spd.ns, 1800);
  assert.equal(spd.slipPct, 3.33);
  assert.throws(() => calcMotorSpeed({ freqHz: 60, poles: 3, rotorRpm: 1740 }));
  const curr = calcMotorCurrent({ powerVal: 5, powerUnit: 'cv', voltage: 380, system: 'three', efficiencyPct: 89.5, pf: 0.85 });
  assert.ok(curr.currentA > 7 && curr.currentA < 8);
});

test('Dimensionamento de condutores: caso padrão conclusivo (chuveiro 5500W 220V)', () => {
  const r = sizeConductor({
    powerW: 5500, voltage: 220, supplySystem: 'bi', circuitType: 'power',
    lengthM: 20, material: 'cu', insulation: 'PVC', installMethod: 'B1',
    loadedConductors: 2, ambientTemp: 30, groupedCircuits: 1, pf: 1
  });
  assert.equal(r.conclusive, true);
  assert.equal(r.ib, 25);
  assert.equal(r.section, 4); // 4mm² B1 2 cond = 32A >= 25A, ΔV = 1.95% <= 4%
  assert.equal(r.breaker, 25);
});

test('Dimensionamento de condutores: alumínio retorna não conclusivo com justificativa', () => {
  const r = sizeConductor({
    powerW: 5500, voltage: 220, supplySystem: 'bi', circuitType: 'power',
    lengthM: 20, material: 'al', insulation: 'PVC', installMethod: 'B1',
    loadedConductors: 2, ambientTemp: 30, groupedCircuits: 1, pf: 1
  });
  assert.equal(r.conclusive, false);
  assert.ok(r.reason.includes('alumínio'));
});

// General
test('Calculadora padrão e prevenção de divisão por zero', () => {
  assert.equal(evalBasicExpression('(10 + 5) * 2 / 3'), 10);
  assert.throws(() => evalBasicExpression('10 / 0'));
  assert.throws(() => evalBasicExpression('alert(1)'));
});

test('Porcentagem, Juros Compostos e Regra de Três', () => {
  assert.equal(calcPercentage({ mode: 'of', a: 15, b: 200 }).value, 30);
  assert.equal(calcPercentage({ mode: 'decrease', a: 10, b: 500 }).value, 450);
  const ci = calcCompoundInterest({ principal: 1000, monthlyContribution: 0, ratePct: 10, periods: 2 });
  assert.equal(ci.amount, 1210);
  assert.equal(calcRuleOfThree({ a: 10, b: 250, c: 16, inverse: false }).x, 400);
  assert.equal(calcRuleOfThree({ a: 4, b: 6, c: 8, inverse: true }).x, 3);
});

// Converters
test('Conversores de unidades (comprimento, temperatura, velocidade)', () => {
  assert.equal(convertUnit('length', 1, 'm', 'cm'), 100);
  assert.equal(convertUnit('temperature', 100, 'C', 'F'), 212);
  assert.equal(convertUnit('temperature', 0, 'C', 'K'), 273.15);
  assert.throws(() => convertUnit('temperature', -300, 'C', 'K'));
  assert.equal(convertUnit('speed', 36, 'kmh', 'ms'), 10);
});

// Text
test('Ferramentas de texto e gerador de senhas CSPRNG', () => {
  const stats = analyzeText('Olá   mundo\n\nMERIDIAN');
  assert.equal(stats.words, 3);
  assert.equal(toUpperCaseText('abc'), 'ABC');
  assert.equal(toLowerCaseText('ABC'), 'abc');
  assert.equal(capitalizeText('projeto meridian'), 'Projeto Meridian');
  assert.equal(removeDuplicateSpaces('a   b   c'), 'a b c');
  assert.equal(removeEmptyLines('a\n\n\nb'), 'a\nb');
  const pwd = generateSecurePassword({ length: 24 });
  assert.equal(pwd.length, 24);
});

// Productivity
test('Produtividade: idade, diferença entre datas e deslocamento de dias', () => {
  const age = calcAge('2000-01-10', '2026-01-10');
  assert.equal(age.years, 26);
  assert.equal(age.months, 0);
  assert.equal(age.days, 0);
  assert.equal(calcDateDiff('2026-01-01', '2026-01-15').diffDays, 14);
  assert.equal(shiftDateDays('2026-01-01', 31), '2026-02-01');
  assert.throws(() => calcAge('2030-01-01', '2026-01-01'));
});

// Image / Colors
test('Conversão HEX ↔ RGB', () => {
  assert.deepEqual(hexToRgb('#F5CB45'), { r: 245, g: 203, b: 69 });
  assert.equal(rgbToHex(245, 203, 69), '#F5CB45');
  assert.throws(() => hexToRgb('#ZZZZZZ'));
});

// === MERIDIAN 2.0 TESTS ===

test('Security: gerador de senhas 1, 8, 16, 32, 64, 73, 120 caracteres exatos', () => {
  for (const len of [1, 8, 16, 32, 64, 73, 120]) {
    const pwd = generatePassword({ length: len });
    assert.equal(pwd.length, len);
  }
  const noAmb = generatePassword({ length: 80, excludeAmbiguous: true });
  assert.equal(/[O0Il1|]/.test(noAmb), false);
  assert.throws(() => generatePassword({ length: 0 }));
  assert.throws(() => generatePassword({ length: 121 }));
  assert.throws(() => generatePassword({ length: 10, upper: false, lower: false, numbers: false, symbols: false }));
});

test('Security: gerador de frases-senha e analisador de força', () => {
  const phrase = generatePassphrase({ wordCount: 5, separator: '-', includeNumber: true });
  assert.equal(phrase.split('-').length, 5);
  const weak = analyzePasswordStrength('123456');
  assert.ok(weak.warnings.length > 0);
  const strong = analyzePasswordStrength('K9#mP2$vL8@qR4!xW7&z');
  assert.equal(strong.status, 'ok');
});

test('World: 9 regiões, países em ordem alfabética e fusos UTC crescentes', () => {
  assert.equal(WORLD_REGIONS.length, 9);
  const tree = buildWorldHierarchy(new Date('2026-07-15T12:00:00Z'), 'America/Sao_Paulo');
  assert.equal(tree.length, 9);
  const southAmerica = tree.find((r) => r.region === 'América do Sul');
  const names = southAmerica.countries.map((c) => c.country);
  assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b, 'pt-BR')));
  const brazil = southAmerica.countries.find((c) => c.country === 'Brasil');
  assert.equal(brazil.items.length, 4);
  for (let i = 1; i < brazil.items.length; i++) {
    assert.ok(brazil.items[i].offsetMin >= brazil.items[i - 1].offsetMin);
  }
});

test('World: conversor de fusos com mudança de dia e conversor 12h <-> 24h', () => {
  const snaps = convertTimeBetweenZones({
    dateISO: '2026-07-15',
    timeHM: '22:00',
    fromTz: 'America/Sao_Paulo',
    toTzs: ['Asia/Tokyo']
  });
  assert.equal(snaps[0].dayDiff, 1);
  assert.equal(convert12To24(12, 0, 'AM'), '00:00');
  assert.equal(convert12To24(12, 0, 'PM'), '12:00');
  assert.equal(convert24To12(0, 0), '12:00 AM');
  assert.equal(convert24To12(12, 0), '12:00 PM');
  assert.equal(convert24To12(18, 30), '06:30 PM');
});

test('Colors 2.1: 50 famílias × 10 tonalidades = 500 cores únicas (OKLCH + WCAG)', () => {
  assert.equal(COLOR_FAMILIES.length, 50);
  assert.equal(COLOR_LIBRARY.length, 500);
  for (const fam of COLOR_FAMILIES) assert.equal(fam.hexes.length, 10);
  const uniqueHex = new Set(COLOR_LIBRARY.map((c) => c.hex));
  assert.equal(uniqueHex.size, 500);
  for (const c of COLOR_LIBRARY) {
    assert.match(c.hex, /^#[0-9A-F]{6}$/);
    assert.ok(c.rgb && c.hsl && c.oklch);
  }
  const wcag = getWcagContrast('#15191F', '#F4F5F7');
  assert.ok(wcag.ratio > 14 && wcag.aaaNormal);
  const oklch = hexToOklch('#F5CB45');
  assert.ok(oklch.L > 0.7 && oklch.C > 0.1);
  assert.match(oklchToHex(0.7, 0.15, 250), /^#[0-9A-F]{6}$/);
  assert.equal(generateHarmonyPalette('#F5CB45', 'complementary').length, 2);
  assert.equal(generateHarmonyPalette('#F5CB45', 'analogous').length, 3);
  assert.equal(generateHarmonyPalette('#F5CB45', 'triadic').length, 3);
  assert.ok(buildGradientCSS({ type: 'linear', angle: 90, stops: [{ color: '#000', pos: 0 }, { color: '#FFF', pos: 100 }] }).startsWith('linear-gradient(90deg'));
});

test('World Map 2.1: Natural Earth 110m GeoJSON (177 países), projeção, antimeridiano e terminador solar', () => {
  const geo = JSON.parse(fs.readFileSync(fromRoot('js/data/world-geo.json'), 'utf8'));
  assert.equal(geo.features.length, 177);
  assert.equal(geo.license, 'Public Domain (CC0)');
  const [x0, y0] = projectLonLat(0, 0);
  assert.equal(x0, 500);
  assert.equal(y0, 250);
  const antiPath = ringToSvgPath([[179, 0], [-179, 0], [-179, 5]]);
  assert.ok((antiPath.match(/M/g) || []).length >= 2);
  const samplePath = geometryToSvgPath(geo.features[0].geometry);
  assert.ok(samplePath.startsWith('M') && samplePath.endsWith('Z'));
  const nightPath = buildNightPolygonPath(new Date('2026-06-21T12:00:00Z'));
  assert.ok(nightPath.startsWith('M') && nightPath.endsWith('Z'));
});

test('World: nomenclatura convencional de fusos (nunca exibe IANA como nome convencional)', () => {
  const sp = getZoneSnapshot('America/Sao_Paulo', new Date('2026-07-15T12:00:00Z'));
  assert.equal(sp.timeZone, 'America/Sao_Paulo');
  assert.equal(sp.abbreviation, 'BRT');
  assert.equal(sp.utcLabel, 'UTC-03:00');
  assert.ok(sp.timeZoneName && sp.timeZoneName.includes('Brasília'));
  assert.notEqual(sp.timeZoneName, sp.timeZone);
  assert.equal(sp.timeZoneName.includes('/'), false);

  const tokyo = getZoneSnapshot('Asia/Tokyo', new Date('2026-07-15T12:00:00Z'));
  assert.equal(tokyo.abbreviation, 'JST');
  assert.equal(tokyo.utcLabel, 'UTC+09:00');
  assert.notEqual(tokyo.timeZoneName, tokyo.timeZone);
});

test('World: base de aeroportos (IATA/ICAO válidos, 1 por cidade, coordenadas reais e múltiplos fusos)', () => {
  assert.ok(WORLD_AIRPORTS.length >= 50);
  const iataSet = new Set();
  const icaoSet = new Set();
  const cityKeySet = new Set();

  for (const ap of WORLD_AIRPORTS) {
    assert.match(ap.iata, /^[A-Z]{3}$/);
    assert.match(ap.icao, /^[A-Z]{4}$/);
    assert.equal(iataSet.has(ap.iata), false, `IATA duplicado: ${ap.iata}`);
    assert.equal(icaoSet.has(ap.icao), false, `ICAO duplicado: ${ap.icao}`);
    iataSet.add(ap.iata);
    icaoSet.add(ap.icao);

    const cityKey = `${ap.country}::${ap.city}`;
    assert.equal(cityKeySet.has(cityKey), false, `Mais de 1 aeroporto na mesma cidade: ${cityKey}`);
    cityKeySet.add(cityKey);

    assert.ok(ap.lat >= -90 && ap.lat <= 90);
    assert.ok(ap.lon >= -180 && ap.lon <= 180);
    const snap = getZoneSnapshot(ap.tz, new Date('2026-07-15T12:00:00Z'));
    assert.ok(snap.utcLabel.startsWith('UTC'));
  }

  // Verifica múltiplos fusos no Brasil (GRU -03:00, MAO -04:00, RBR -05:00)
  const gru = WORLD_AIRPORTS.find((a) => a.iata === 'GRU');
  const mao = WORLD_AIRPORTS.find((a) => a.iata === 'MAO');
  const rbr = WORLD_AIRPORTS.find((a) => a.iata === 'RBR');
  assert.equal(getZoneSnapshot(gru.tz, new Date('2026-07-15T12:00:00Z')).utcLabel, 'UTC-03:00');
  assert.equal(getZoneSnapshot(mao.tz, new Date('2026-07-15T12:00:00Z')).utcLabel, 'UTC-04:00');
  assert.equal(getZoneSnapshot(rbr.tz, new Date('2026-07-15T12:00:00Z')).utcLabel, 'UTC-05:00');
});

test('Digital Tools: QR Code offline, JSON formatter/validator e Text Diff', () => {
  const qr = encodeQRMatrix('https://meridian.local');
  assert.ok(qr.size >= 21 && qr.matrix.length === qr.size);
  const wifi = buildWifiPayload({ ssid: 'MERIDIAN', security: 'WPA', password: 'secret', hidden: false });
  assert.equal(wifi, 'WIFI:T:WPA;S:MERIDIAN;P:secret;H:false;;');

  const jOk = validateAndFormatJSON('{"a":1,"b":2}', 'minify');
  assert.equal(jOk.valid, true);
  assert.equal(jOk.output, '{"a":1,"b":2}');
  const jErr = validateAndFormatJSON('{"a": }');
  assert.equal(jErr.valid, false);

  const d = diffTexts('linha1\nlinha2', 'linha1\nlinha2-mod\nlinha3');
  assert.equal(d.counts.modified, 1);
  assert.equal(d.counts.added, 1);
});

test('Science: parser matemático seguro (DEG/RAD, fatorial, notação científica)', () => {
  assert.equal(evaluateScientificExpression('sin(30)', 'DEG'), 0.5);
  assert.equal(evaluateScientificExpression('cos(0)', 'RAD'), 1);
  assert.equal(evaluateScientificExpression('5! + 2^3', 'DEG'), 128);
  assert.equal(evaluateScientificExpression('1.5e3 / 3', 'DEG'), 500);
  assert.throws(() => evaluateScientificExpression('10 / 0'));
  assert.throws(() => evaluateScientificExpression('process.exit()'));
});

test('Science: bases numéricas BigInt, geometria, resistores, ondas, pressão e energia', () => {
  const b = convertBase('FFFFFFFFFFFFFFFF', 16);
  assert.equal(b.dec, '18446744073709551615');
  assert.equal(calcGeometry('square', { a: 5 }).area, 25);
  assert.equal(calcGeometry('cube', { a: 3 }).volume, 27);
  const r4 = decodeResistor({ bands: 4, d1: 'brown', d2: 'black', mult: 'red', tol: 'gold' });
  assert.equal(r4.ohms, 1000);
  assert.equal(r4.formatted, '1 kΩ');
  const w = calcWave({ mode: 'freq', value: 100, unit: 'MHz', velocityMs: 300000000 });
  assert.equal(w.wavelengthM, 3);
  assert.ok(Math.abs(convertPressure(1, 'atm', 'kPa') - 101.325) < 0.001);
  assert.equal(convertEnergy(1, 'kWh', 'kJ'), 3600);
});

test('Conversores expandidos (Área, Volume, TiB) e Produtividade (Contagem Regressiva)', () => {
  assert.equal(convertUnit('area', 1, 'ha', 'm2'), 10000);
  assert.equal(convertUnit('volume', 1, 'm3', 'L'), 1000);
  assert.equal(convertUnit('storage', 1, 'TiB', 'GiB'), 1024);
  const future = calcEventCountdown('2026-12-10T12:00:00Z', new Date('2026-12-08T12:00:00Z'));
  assert.equal(future.isPast, false);
  assert.equal(future.days, 2);
  const past = calcEventCountdown('2026-12-01T12:00:00Z', new Date('2026-12-08T12:00:00Z'));
  assert.equal(past.isPast, true);
});

test('i18n: paridade completa PT-BR <-> EN-US, formatação regional e fusos localizados', () => {
  const audit = auditTranslations();
  assert.ok(audit.ptCount > 100);
  assert.equal(audit.ptCount, audit.enCount);
  assert.deepEqual(audit.missingInEn, []);
  assert.deepEqual(audit.missingInPt, []);

  setLocale('pt-BR');
  assert.equal(t('nav.home'), 'Início');
  assert.equal(formatNumber(1234.56, 2), '1.234,56');

  setLocale('en-US');
  assert.equal(t('nav.home'), 'Home');
  assert.equal(formatNumber(1234.56, 2), '1,234.56');
  const spEn = getZoneSnapshot('America/Sao_Paulo', new Date('2026-07-15T15:00:00Z'), 'America/Sao_Paulo', 'en-US');
  assert.ok(spEn.timeZoneName && spEn.timeZoneName.includes('Brasilia'));
  assert.ok(/AM|PM/.test(spEn.timeStr));

  // Restore default
  setLocale('pt-BR');
});

test('Colors Pastel & Ordenação Alfabética: 500 principais + 90 pastel = 590 HEX únicos e A-Z em pt-BR e en-US', () => {
  assert.equal(COLOR_LIBRARY.length, 500);
  assert.equal(PASTEL_FAMILIES.length, 18);
  assert.equal(PASTEL_LIBRARY.length, 90);
  assert.equal(ALL_COLORS_LIBRARY.length, 590);

  const uniqueAll = new Set(ALL_COLORS_LIBRARY.map((c) => c.hex));
  assert.equal(uniqueAll.size, 590);

  for (const c of PASTEL_LIBRARY) {
    assert.match(c.hex, /^#[0-9A-F]{6}$/);
    assert.ok(c.oklch.L >= 0.78, `Pastel L muito baixo: ${c.name} (${c.oklch.L})`);
    assert.ok(c.oklch.C <= 0.10, `Pastel C muito alto: ${c.name} (${c.oklch.C})`);
  }

  const sortedPt = getSortedFamilies(COLOR_FAMILIES, 'pt-BR').map((f) => getFamilyDisplayName(f.family, 'pt-BR'));
  assert.equal(sortedPt.length, 50);
  assert.equal(sortedPt[0], 'Amarelo');
  assert.equal(sortedPt[1], 'Âmbar');
  assert.equal(sortedPt[sortedPt.length - 1], 'Violeta');

  const sortedEn = getSortedFamilies(COLOR_FAMILIES, 'en-US').map((f) => getFamilyDisplayName(f.family, 'en-US'));
  assert.equal(sortedEn.length, 50);
  assert.equal(sortedEn[0], 'Amber');
  assert.equal(sortedEn[sortedEn.length - 1], 'Yellow');
});

test('Segurança Frontend: zero uso de eval() ou Function() em todos os arquivos js/', () => {
  function walk(dir) {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = `${dir}/${entry.name}`;
      if (entry.isDirectory()) out.push(...walk(full));
      else if (entry.name.endsWith('.js')) out.push(full);
    }
    return out;
  }
  const files = walk(fromRoot('js'));
  assert.ok(files.length >= 25);
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(/\beval\s*\(/.test(content), false, `eval() encontrado em ${file}`);
    assert.equal(/\b(?:new\s+)?Function\s*\(/.test(content), false, `Function() encontrado em ${file}`);
  }
});

test('Everyday: descontos, aumentos, descontos sucessivos e comparador de ofertas', () => {
  const d = calcDiscount(200, 15);
  assert.equal(d.finalPrice, 170);
  assert.equal(d.saved, 30);
  assert.equal(calcIncrease(100, 20).finalPrice, 120);
  assert.equal(calcDiscountBetween(100, 75).percent, 25);
  const succ = calcSuccessiveDiscounts(100, [10, 10]);
  assert.equal(succ.finalPrice, 81);
  assert.equal(succ.effectivePercent, 19);

  const cmp = compareOffers([
    { name: 'Produto A', price: 12.9, quantity: 500, unit: 'g' },
    { name: 'Produto B', price: 17.5, quantity: 750, unit: 'g' }
  ]);
  assert.equal(cmp.best.name, 'Produto B');
  assert.equal(cmp.best.pricePerRef, 2.33);
});

test('Everyday: conversor culinário com densidade real, forno e escala de receitas', () => {
  assert.throws(() => convertCulinary(100, 'g', 'ml', ''));
  const flour = convertCulinary(1, 'cup', 'g', 'wheat_flour');
  assert.equal(flour.usedDensity, true);
  assert.ok(flour.value > 120 && flour.value < 135);
  const oven = convertOvenTemp(180, 'C');
  assert.equal(oven.F, 356);
  const scaled = scaleRecipe([{ qty: 200, unit: 'g', name: 'Farinha' }], 4, 10);
  assert.equal(scaled.items[0].scaledQty, 500);
});

test('Everyday: calculadora de viagens (litros, total, passageiro e km)', () => {
  const trip = calcTrip({ distanceKm: 250, consumptionKmL: 10, fuelPrice: 6, passengers: 4, tolls: 50, parking: 0, otherCosts: 0 });
  assert.equal(trip.liters, 25);
  assert.equal(trip.fuelCost, 150);
  assert.equal(trip.totalCost, 200);
  assert.equal(trip.costPerPassenger, 50);
  assert.equal(trip.costPerKm, 0.8);
});

test('Everyday: datas e idade (idade exata, dias úteis, bissexto e deslocamento)', () => {
  const age = calcExactAge('2000-05-15', '2026-05-15');
  assert.equal(age.years, 26);
  assert.equal(age.months, 0);
  assert.equal(age.days, 0);
  const diff = calcDateDiffComplete('2026-12-07', '2026-12-11');
  assert.equal(diff.totalDays, 4);
  assert.equal(diff.businessDays, 5);
  assert.equal(isLeapYear(2024), true);
  assert.equal(isLeapYear(2026), false);
  assert.equal(shiftDateComplete('2026-12-08', 10).dateISO, '2026-12-18');
});

test('Everyday: roleta e sorteador CSPRNG (vencedores, números e equipes)', () => {
  const w = drawWinners(['A', 'B', 'C', 'D'], 3, false);
  assert.equal(new Set(w).size, 3);
  const nums = drawNumberRange(1, 10, 5, false);
  assert.equal(new Set(nums).size, 5);
  const teams = formTeams(['Ana', 'Bruno', 'Carlos', 'Daniela', 'Eduardo', 'Fernanda'], 2);
  assert.equal(teams.length, 2);
  assert.equal(teams[0].members.length, 3);
  assert.equal(teams[1].members.length, 3);
});

test('MERIDIAN Food: base >=50 frutas + >=50 outros, 17 categorias, porções, filtros e refeições', () => {
  assert.equal(FOOD_CATEGORIES.length, 17);
  assert.ok(FOOD_REFERENCES.length >= 3);
  const fruits = FOOD_DATABASE.filter((x) => x.category === 'fruits');
  const others = FOOD_DATABASE.filter((x) => x.category !== 'fruits');
  assert.ok(fruits.length >= 50, `Esperado >= 50 frutas, encontrado ${fruits.length}`);
  assert.ok(others.length >= 50, `Esperado >= 50 outros alimentos, encontrado ${others.length}`);

  const ids = new Set(FOOD_DATABASE.map((x) => x.id));
  assert.equal(ids.size, FOOD_DATABASE.length);
  for (const item of FOOD_DATABASE) {
    assert.ok(item.portionGrams > 0, `Porção inválida em ${item.id}`);
    assert.ok(item.source && item.prep, `Fonte/preparo ausente em ${item.id}`);
  }

  const banana = FOOD_DATABASE.find((x) => x.id === 'fr-banana-prata');
  const scaled = scaleFoodNutrients(banana, banana.portionGrams);
  assert.equal(scaled.grams, 65);
  assert.equal(scaled.macros.kcal, 63.7);

  const beefList = filterAndSortFoods(FOOD_DATABASE, { category: 'beef', sortBy: 'protein-desc' });
  assert.ok(beefList.length >= 10);
  assert.ok(beefList[0].per100g.protein >= beefList[beefList.length - 1].per100g.protein);

  const chicken = FOOD_DATABASE.find((x) => x.id === 'ch-peito-grelhado');
  const meal = [{ food: banana, grams: 100 }, { food: chicken, grams: 100 }];
  const totals = sumMealNutrients(meal);
  assert.equal(totals.kcal, 257);
  assert.equal(totals.protein, 33.3);
  const csv = mealToCSV(meal, totals);
  assert.ok(csv.includes('Banana-prata') && csv.includes('TOTAL'));
});

test('Regressão Global: todas as categorias com i18n PT-BR/EN-US, tokens CSS e zero localhost', () => {
  for (const cat of CATEGORIES) {
    assert.ok(PT_BR_DICT.nav[cat.id], `Faltando PT-BR nav.${cat.id}`);
    assert.ok(EN_US_DICT.nav[cat.id], `Faltando EN-US nav.${cat.id}`);
    assert.ok(PT_BR_DICT.catDesc[cat.id], `Faltando PT-BR catDesc.${cat.id}`);
    assert.ok(EN_US_DICT.catDesc[cat.id], `Faltando EN-US catDesc.${cat.id}`);
  }
  const tokensCss = fs.readFileSync(fromRoot('css/tokens.css'), 'utf8');
  assert.ok(tokensCss.includes('--border:'), 'Token --border ausente em tokens.css');
  assert.ok(tokensCss.includes('--accent-track:'), 'Token --accent-track ausente em tokens.css');
  const indexHtml = fs.readFileSync(fromRoot('index.html'), 'utf8');
  assert.equal(/localhost|127\.0\.0\.1/.test(indexHtml), false, 'Referência localhost encontrada em index.html');
});

// === OPERAÇÃO 2 TESTS ===

test('Security 2.0: perfis ASCII universais, lote CSPRNG, exclusões e entropia', () => {
  const batch = generatePasswordBatch({ length: 24, profile: 'universal', excludeChars: 'aeiou' }, 5);
  assert.equal(batch.items.length, 5);
  for (const pwd of batch.items) {
    assert.equal(pwd.length, 24);
    assert.match(pwd, /^[\x21-\x7E]+$/);
    assert.equal(/[aeiou]/.test(pwd), false);
  }
  const alpha = getEffectiveCharset({ profile: 'alphanumeric', symbols: false });
  assert.equal(alpha.combined.length, 62);
  assert.ok(calcEntropyBits(16, 74) > 95);
});

test('Mobility: combustão, flex, EV (bateria vs tomada), híbrido, caminhão e comparador', () => {
  const ice = calcCombustionTrip({ distanceKm: 200, consumptionKmL: 10, fuelPrice: 6, occupants: 2 });
  assert.equal(ice.litersNeeded, 20);
  assert.equal(ice.totalCost, 120);
  assert.equal(ice.costPerPerson, 60);

  const flex = calcFlexComparison({ distanceKm: 100, gasKmL: 12, gasPrice: 6, ethKmL: 9, ethPrice: 3.6 });
  assert.equal(flex.cheaper, 'ethanol');

  const ev = calcElectricTrip({ distanceKm: 200, kwhPer100Km: 15, batteryKwh: 60, kwhPrice: 1, chargerEfficiencyPct: 90, chargerPowerKw: 10 });
  assert.equal(ev.batteryEnergyKwh, 30);
  assert.equal(ev.batteryEnergyWh, 30000);
  assert.ok(ev.gridEnergyKwh > ev.batteryEnergyKwh);
  assert.ok(ev.chargingLossKwh > 0);

  const hyb = calcHybridTrip({ distanceKm: 200, electricSharePct: 50, kwhPer100Km: 16, kwhPrice: 1, consumptionKmL: 20, fuelPrice: 6 });
  assert.equal(hyb.distElec, 100);
  assert.equal(hyb.distIce, 100);

  const trk = calcTruckTrip({ distanceKm: 500, consumptionKmL: 2.5, dieselPrice: 6, cargoTons: 20, tolls: 200 });
  assert.equal(trk.totalCost, 1400);
  assert.equal(trk.costPerTon, 70);

  const cmp = compareMobilityScenarios(ice, ev);
  assert.equal(cmp.cheaper, 'B');
});

test('Image PDF 1.4 Exporter: gera estrutura PDF válida com DCTDecode e xref', () => {
  const fakeJpeg = new Uint8Array([0xFF, 0xD8, 0xFF, 0xE0, 0x00, 0x10, 0xFF, 0xD9]);
  const pdf = buildPdfFromJpegBytes(fakeJpeg, 400, 300);
  const text = new TextDecoder('latin1').decode(pdf);
  assert.ok(text.startsWith('%PDF-1.4'));
  assert.ok(text.includes('/Filter /DCTDecode'));
  assert.ok(text.includes('xref') && text.includes('%%EOF'));
});

test('Colors Image Intelligence: extração, deduplicação e correspondência MERIDIAN Colors', () => {
  // 4 pixels: 2 vermelhos puros, 2 azuis puros
  const rgba = new Uint8ClampedArray([
    220, 38, 38, 255, 220, 38, 38, 255,
    37, 99, 235, 255, 37, 99, 235, 255
  ]);
  const pal = extractSmartPalette(rgba, ALL_COLORS_LIBRARY, { maxColors: 6, tolerance: 25 });
  assert.equal(pal.length, 2);
  assert.equal(pal[0].percent, 50);
  assert.ok(pal[0].match && pal[0].match.nearest);
  const near = matchNearestMeridianColor('#DC2626', ALL_COLORS_LIBRARY);
  assert.ok(near.nearest && near.distance < 35);
});

test('Electrical: 5 fechamentos de motores e 6 partidas com diagramas SVG coerentes', () => {
  assert.equal(MOTOR_CLOSURES.length, 5);
  assert.equal(MOTOR_STARTERS.length, 6);
  for (const c of MOTOR_CLOSURES) {
    assert.ok(c.svg.includes('<svg') && c.terminals && c.leads >= 6);
  }
  for (const s of MOTOR_STARTERS) {
    assert.ok(s.svg.includes('<svg') && s.objective && s.components);
  }
});

test('Global History: adição, exclusão individual (X), toggle e bloqueio absoluto de senhas', () => {
  storage.clearHistory();
  storage.setHistoryEnabled(true);
  const blocked1 = storage.addHistory('sec-pwd', 'MinhaSenha123!');
  const blocked2 = storage.addHistory('text-password', 'abc');
  assert.equal(blocked1, false);
  assert.equal(blocked2, false);
  assert.equal(storage.getHistory().length, 0);

  const e1 = storage.addHistory('elec-ohm', '220 V');
  const e2 = storage.addHistory('mob-calc', 'EV 250 km');
  assert.equal(storage.getHistory().length, 2);
  assert.equal(storage.removeHistoryItem(e1.id), true);
  assert.equal(storage.getHistory().length, 1);
  assert.equal(storage.getHistory()[0].id, e2.id);

  storage.setHistoryEnabled(false);
  assert.equal(storage.addHistory('elec-ohm', '110 V'), false);
  storage.setHistoryEnabled(true);
  storage.clearHistory();
});

test('i18n 3 Idiomas (PT-BR, EN-US, ES-ES): paridade 100% e todas as categorias cobertas', () => {
  const audit = auditTranslations();
  assert.equal(audit.ptCount, audit.enCount);
  assert.equal(audit.ptCount, audit.esCount);
  assert.deepEqual(audit.missingInEn, []);
  assert.deepEqual(audit.missingInEs, []);
  assert.deepEqual(audit.missingInPt, []);
  for (const cat of CATEGORIES) {
    assert.ok(ES_ES_DICT.nav[cat.id], `Faltando ES-ES nav.${cat.id}`);
    assert.ok(ES_ES_DICT.catDesc[cat.id], `Faltando ES-ES catDesc.${cat.id}`);
  }
});

test('Paletas Harmoniosas: determinismo absoluto (100x), 8 técnicas + 32 inspirações, RGB=HEX, 3 idiomas e WCAG', () => {
  const ref = generateAllPalettes('#F5CB45', 'pt-BR');
  assert.equal(ref.algorithmVersion, PALETTE_ALGO_VERSION);
  assert.equal(ref.technical.length, 8);
  assert.equal(ref.inspirations.length, 32);

  const refJson = JSON.stringify(ref);
  for (let i = 0; i < 100; i++) {
    assert.equal(JSON.stringify(generateAllPalettes('#F5CB45', 'pt-BR')), refJson);
  }

  // Equivalência HEX minúsculo / RGB
  const fromLower = generateAllPalettes('f5cb45', 'pt-BR');
  const fromRgb = generateAllPalettes({ r: 245, g: 203, b: 69 }, 'pt-BR');
  assert.equal(JSON.stringify(fromLower), refJson);
  assert.equal(JSON.stringify(fromRgb), refJson);

  // Independência matemática entre PT-BR, EN-US e ES-ES
  const en = generateAllPalettes('#F5CB45', 'en-US');
  const es = generateAllPalettes('#F5CB45', 'es-ES');
  assert.deepEqual(en.technical.map((x) => x.hexes), ref.technical.map((x) => x.hexes));
  assert.deepEqual(es.inspirations.map((x) => x.hexes), ref.inspirations.map((x) => x.hexes));
  assert.notEqual(en.technical[0].name, ref.technical[0].name);

  // Cor diferente gera paletas diferentes
  const other = generateAllPalettes('#2563EB', 'pt-BR');
  assert.notDeepEqual(other.technical[0].hexes, ref.technical[0].hexes);

  // Contraste WCAG na categoria Fundo e texto
  const bgText = ref.inspirations.find((x) => x.id === 'ai-bg-text');
  assert.ok(bgText && bgText.wcag && bgText.wcag.bgTextContrast.ratio >= 7);
});

test('Operação 3: Nota de força de senha (0–100) determinística e diferenciada', () => {
  const weak = analyzePasswordStrength('123456');
  const med = analyzePasswordStrength('Meridian2026');
  const exc = analyzePasswordStrength('K9#mP2$vL8@qR4!xW7&z');
  assert.ok(Number.isInteger(weak.score) && weak.score >= 0 && weak.score <= 25);
  assert.ok(med.score > weak.score && med.score < exc.score);
  assert.ok(exc.score >= 90 && exc.score <= 100 && exc.levelKey === 'excellent');
  assert.equal(analyzePasswordStrength('K9#mP2$vL8@qR4!xW7&z').score, exc.score);
});

test('Operação 3: Colors Estilo & Vestuário (23 estilos, 4 grupos, funções no look, 3 idiomas e determinismo)', () => {
  const pt = generateAllPalettes('#F5CB45', 'pt-BR');
  const en = generateAllPalettes('#F5CB45', 'en-US');
  const es = generateAllPalettes('#F5CB45', 'es-ES');
  assert.equal(pt.fashion.length, 23);
  assert.deepEqual(en.fashion.map((x) => x.hexes), pt.fashion.map((x) => x.hexes));
  assert.deepEqual(es.fashion.map((x) => x.hexes), pt.fashion.map((x) => x.hexes));
  for (const item of pt.fashion) {
    assert.equal(item.colors.length, 5);
    assert.ok(item.colors.every((c) => c.role && /^#[0-9A-F]{6}$/.test(c.hex)));
  }
});

test('Operação 4: Arquitetura 3 níveis — 14 Module Hubs, 64 rotas individuais únicas, 3 idiomas e SVGs locais', async () => {
  const { TOOLS, getToolsByCategory } = await import('../js/core/registry.js');
  const { getHeroIllustration, getToolIllustration } = await import('../js/core/illustrations.js');

  const moduleCats = CATEGORIES.filter((c) => c.id !== 'home' && c.id !== 'favorites');
  assert.equal(moduleCats.length, 14);
  for (const cat of moduleCats) {
    assert.ok(cat.heroTitle && cat.heroTitleEn && cat.heroTitleEs, `Hero title 3 idiomas ausente em ${cat.id}`);
    assert.ok(cat.heroDesc && cat.heroDescEn && cat.heroDescEs, `Hero desc 3 idiomas ausente em ${cat.id}`);
    const heroSvg = getHeroIllustration(cat.id);
    assert.ok(heroSvg.includes('<svg') && heroSvg.includes('</svg>'), `Hero SVG inválido em ${cat.id}`);
    assert.ok(getToolsByCategory(cat.id).length >= 2, `Módulo ${cat.id} precisa ter ferramentas registradas`);
  }

  assert.equal(TOOLS.length, 64);
  const routes = new Set();
  for (const tl of TOOLS) {
    assert.ok(tl.route && tl.route.includes('/'), `Rota individual inválida: ${tl.id}`);
    assert.equal(routes.has(tl.route), false, `Rota duplicada: ${tl.route}`);
    routes.add(tl.route);
    assert.ok(tl.name && tl.nameEn && tl.nameEs, `Nome 3 idiomas ausente em ${tl.id}`);
    assert.ok(tl.desc && tl.descEn && tl.descEs, `Desc 3 idiomas ausente em ${tl.id}`);
    const toolSvg = getToolIllustration(tl.illustration);
    assert.ok(toolSvg.includes('<svg') && toolSvg.includes('</svg>'), `Tool SVG inválido em ${tl.id}`);
  }
});

test('Operação 5: Diff Profissional — Myers/LCS, intra-linha, opções, XSS, Unicode, textos grandes e exportadores', async () => {
  const {
    computeAdvancedDiff,
    filterRowsWithContext,
    formatDiffAsText,
    formatDiffAsHtml
  } = await import('../js/modules/digital/diff-engine.js');

  // 1. Idênticos e vazios
  const same = computeAdvancedDiff('linha 1\nlinha 2', 'linha 1\nlinha 2');
  assert.equal(same.stats.totalChanges, 0);
  assert.equal(same.stats.diffPercent, 0);
  const empty = computeAdvancedDiff('', '');
  assert.equal(empty.stats.totalLines, 0);

  // 2. Adições, remoções e modificações com inline word/char diff
  const mod = computeAdvancedDiff('const x = 10;\nold line\nkeep', 'const x = 20;\nkeep\nnew line');
  assert.equal(mod.stats.modified, 1);
  assert.equal(mod.stats.removed, 1);
  assert.equal(mod.stats.added, 1);
  assert.equal(mod.stats.equal, 1);
  assert.ok(mod.rows[0].leftTokens.some((t) => t.type === 'removed' && t.text === '10'));
  assert.ok(mod.rows[0].rightTokens.some((t) => t.type === 'added' && t.text === '20'));

  // 3. Opções: case-insensitive, espaços, acentos, CRLF/LF, linhas vazias
  const optRes = computeAdvancedDiff('  Café  \r\n\r\nOlá Mundo', 'cafe\nola   mundo', {
    caseSensitive: false,
    ignoreWhitespace: true,
    ignoreEmptyLines: true,
    ignoreLineEndings: true,
    ignoreAccents: true
  });
  assert.equal(optRes.stats.totalChanges, 0);

  // 4. Context filter ("Apenas diferenças")
  const ctxRows = filterRowsWithContext(
    computeAdvancedDiff('a\nb\nc\nd\ne\nf\ng', 'a\nb\nc\nX\ne\nf\ng').rows,
    1
  );
  assert.ok(ctxRows.some((r) => r.type === 'separator'));
  assert.ok(ctxRows.some((r) => r.type === 'modified'));

  // 5. Caracteres especiais / XSS / Unicode / Exportadores TXT e HTML (3 idiomas)
  const xss = computeAdvancedDiff('<script>alert(1)</script> 🚀', '<b>safe</b> 🚀');
  const html = formatDiffAsHtml(xss);
  assert.equal(html.includes('<script>alert(1)</script>'), false);
  assert.ok(html.includes('&lt;script&gt;'));
  const txtPt = formatDiffAsText(xss, true, 'pt-BR');
  assert.ok(txtPt.includes('Relatório de Diferenças MERIDIAN'));
  const txtEn = formatDiffAsText(xss, true, 'en-US');
  assert.ok(txtEn.includes('MERIDIAN Text Diff Report'));
  const txtEs = formatDiffAsText(xss, true, 'es-ES');
  assert.ok(txtEs.includes('Informe de Diferencias MERIDIAN'));

  // 6. Texto grande (500 linhas) sem travamento
  const bigA = Array.from({ length: 500 }, (_, i) => `line ${i}`).join('\n');
  const bigB = Array.from({ length: 500 }, (_, i) => (i === 250 ? 'line 250 edited' : `line ${i}`)).join('\n');
  const bigRes = computeAdvancedDiff(bigA, bigB);
  assert.equal(bigRes.stats.modified, 1);
  assert.equal(bigRes.stats.equal, 499);
});

test('Operação Global 100%: docs/QUALITY_AUDIT.md cobre todas as 64 rotas individuais e 14 módulos', async () => {
  const { TOOLS } = await import('../js/core/registry.js');
  const auditMd = fs.readFileSync(fromRoot('docs/QUALITY_AUDIT.md'), 'utf8');
  assert.equal(TOOLS.length, 64);
  for (const tl of TOOLS) {
    assert.ok(auditMd.includes(`#/${tl.route}`), `Rota ausente em QUALITY_AUDIT.md: #/${tl.route}`);
  }
});

test('Operação Visual & Desktop Repair: SVGs com enquadramento íntegro (meet, sem scale 1.22), Home visual e auditorias', async () => {
  const { TOOLS } = await import('../js/core/registry.js');
  const { getToolIllustration, getHeroIllustration } = await import('../js/core/illustrations.js');
  const visualAudit = fs.readFileSync(fromRoot('docs/VISUAL_AUDIT.md'), 'utf8');
  const sampleTool = getToolIllustration('ohm');
  const sampleHero = getHeroIllustration('world');
  assert.ok(sampleTool.includes('preserveAspectRatio="xMidYMid meet"'));
  assert.ok(sampleHero.includes('preserveAspectRatio="xMidYMid meet"'));
  assert.equal(sampleTool.includes('scale(1.22)'), false, 'scale(1.22) proibido por cortar rótulos SVG no desktop');
  for (const tl of TOOLS) {
    assert.ok(visualAudit.includes(`#/${tl.route}`), `Rota ausente em VISUAL_AUDIT.md: #/${tl.route}`);
  }
  assert.ok(fs.existsSync(fromRoot('docs/IAS/RESPONSIVE_ROOT_CAUSE_AUDIT.md')));
  assert.ok(fs.existsSync(fromRoot('docs/IAS/GLOBAL_VISUAL_CONSISTENCY.md')));
  assert.ok(fs.existsSync(fromRoot('docs/IAS/DESKTOP_REPAIR_REPORT.md')));
  assert.ok(fs.existsSync(fromRoot('docs/IAS/RESPONSIVE_QA_MATRIX.md')));
});

test('Megaoperação IAS: 14 Skills permanentes válidas (frontmatter), docs/IAS, SKILLS_ARCHITECTURE e AGENTS.md', () => {
  const expectedSkills = [
    'meridian-core', 'ias-human-premium-design', 'ias-ux-ui-experience', 'ias-visual-assets',
    'meridian-ui-design', 'frontend-development', 'tool-engineering', 'electrical-engineering',
    'technical-reference-tables', 'science-math-precision', 'security-privacy',
    'i18n-localization', 'testing-and-quality', 'performance-offline-governance'
  ];
  for (const sk of expectedSkills) {
    const p = fromRoot(`.agents/skills/${sk}/SKILL.md`);
    assert.ok(fs.existsSync(p), `Skill ausente: ${sk}`);
    const content = fs.readFileSync(p, 'utf8');
    assert.ok(content.startsWith('---') && content.includes(`name: ${sk}`) && content.includes('description:'), `Frontmatter inválido em ${sk}`);
  }
  assert.ok(fs.existsSync(fromRoot('docs/SKILLS_ARCHITECTURE.md')));
  assert.ok(fs.existsSync(fromRoot('docs/IAS/IAS_PHILOSOPHY.md')));
  const agentsMd = fs.readFileSync(fromRoot('AGENTS.md'), 'utf8');
  assert.ok(agentsMd.includes('meridian-core') && agentsMd.includes('IAS — Human Premium Design Standard'));
});

test('Personalização Global IAS: 10 AGENTS.md locais, 10 docs canônicos, regra de prompt único e zero conflito 75-85%', () => {
  const localAgents = [
    '.agents/skills/AGENTS.md', 'css/AGENTS.md', 'js/AGENTS.md', 'js/core/AGENTS.md',
    'js/data/AGENTS.md', 'js/i18n/AGENTS.md', 'js/modules/AGENTS.md',
    'tests/AGENTS.md', 'docs/AGENTS.md', 'docs/IAS/AGENTS.md'
  ];
  for (const rel of localAgents) {
    assert.ok(fs.existsSync(fromRoot(`${rel}`)), `AGENTS.md local ausente: ${rel}`);
  }
  const canonicalDocs = [
    'docs/KNOWLEDGE_INDEX.md', 'docs/FILE_GUIDE.md', 'docs/MODULES_REFERENCE.md',
    'docs/ARCHITECTURE.md', 'docs/DEVELOPMENT_STANDARDS.md', 'docs/TESTING_GUIDE.md',
    'docs/SKILLS_ARCHITECTURE.md', 'docs/IAS/KNOWLEDGE_ARCHITECTURE_AUDIT.md',
    'docs/IAS/IAS_KNOWLEDGE_GOVERNANCE.md', 'docs/IAS/IAS_PERMANENT_STANDARDS.md'
  ];
  for (const rel of canonicalDocs) {
    assert.ok(fs.existsSync(fromRoot(`${rel}`)), `Doc canônico ausente: ${rel}`);
  }
  const rootAgents = fs.readFileSync(fromRoot('AGENTS.md'), 'utf8');
  const coreSkill = fs.readFileSync(fromRoot('.agents/skills/meridian-core/SKILL.md'), 'utf8');
  assert.ok(rootAgents.includes('UM PROMPT = UMA ÚNICA CAIXA COPIÁVEL'));
  assert.ok(coreSkill.includes('UM PROMPT = UMA ÚNICA CAIXA COPIÁVEL'));
  assert.ok(rootAgents.includes('KNOWLEDGE_INDEX.md'));

  // Zero regra legada 75-85% em qualquer Skill
  for (const dir of fs.readdirSync(fromRoot('.agents/skills'))) {
    const p = fromRoot(`.agents/skills/${dir}/SKILL.md`);
    if (fs.existsSync(p)) {
      const txt = fs.readFileSync(p, 'utf8');
      assert.equal(txt.includes('75-85%'), false, `Regra legada 75-85% encontrada em ${dir}`);
    }
  }
});


test('Operação Master IAS (RCA-06..10): 14 ícones válidos, tzconverter, zero radialGradient em Heroes, padrão visual unificado e Skills sem contradição', async () => {
  const { ICONS } = await import('../js/core/icons.js');
  const { TOOLS } = await import('../js/core/registry.js');
  const { getHeroIllustration, getToolIllustration } = await import('../js/core/illustrations.js');

  for (const cat of CATEGORIES) {
    assert.ok(ICONS[cat.icon], `Ícone ausente em ICONS para categoria ${cat.id}: ${cat.icon}`);
  }

  const worldConv = TOOLS.find((tl) => tl.route === 'world/converter');
  assert.equal(worldConv?.illustration, 'tzconverter', 'world/converter deve usar ilustração dedicada tzconverter');
  assert.ok(getToolIllustration('tzconverter').includes('NYC') && getToolIllustration('tzconverter').includes('TYO'));

  for (const cat of CATEGORIES.filter((c) => c.id !== 'home' && c.id !== 'favorites')) {
    const heroSvg = getHeroIllustration(cat.id);
    assert.equal(heroSvg.includes('<radialGradient'), false, `radialGradient decorativo proibido no Hero de ${cat.id}`);
    assert.ok(heroSvg.includes('fill="#14181F"'), `Hero de ${cat.id} deve usar fundo fosco #14181F`);
  }

  const css = fs.readFileSync(fromRoot('css/components.css'), 'utf8');
  assert.ok(css.includes('grid-column: 1 / -1'), 'Destaque featured deve usar grid-column: 1 / -1 no desktop');
  assert.ok(css.includes('.hub-group-head'), 'Divisão por subcategorias deve manter classe .hub-group-head');
  assert.ok(css.includes('aspect-ratio: 21 / 10'), 'Grid duo deve manter proporção visual 21 / 10 no desktop');
  assert.ok(css.includes('max-width: 1320px'), 'Trilho máximo 1320px obrigatório');
  assert.ok(css.includes('[data-theme="light"] .module-hub-view .hub-card-cta'), 'Contraste WCAG AA em Light Mode obrigatório');
  assert.ok(fs.existsSync(fromRoot('docs/IAS/WORK_EXECUTION_LOG.md')), 'WORK_EXECUTION_LOG.md deve existir');

  for (const dir of fs.readdirSync(fromRoot('.agents/skills'))) {
    const skp = fromRoot(`.agents/skills/${dir}/SKILL.md`);
    if (fs.existsSync(skp)) {
      const skTxt = fs.readFileSync(skp, 'utf8');
      assert.equal(skTxt.includes('75%–85%'), false, `Regra legada 75%–85% encontrada em ${dir}`);
      assert.equal(skTxt.includes('xMidYMid slice'), false, `Regra legada xMidYMid slice encontrada em ${dir}`);
    }
  }
});

test('Refinamento Visual Unificado & Direção de Arte SVG: cards unificados com subcategorias, foodcompare/meal/mobility de estúdio e zero ilustrações genéricas', async () => {
  const { TOOLS, getToolsByCategory } = await import('../js/core/registry.js');
  const { getHeroIllustration, getToolIllustration } = await import('../js/core/illustrations.js');

  // 1. Hub unificado sem ruptura entre cards compactos/laterais/verticais
  const hubJs = fs.readFileSync(fromRoot('js/core/hub.js'), 'utf8');
  assert.equal(hubJs.includes('hub-card-tech'), false, 'hub.js não deve mais renderizar hub-card-tech');
  assert.equal(hubJs.includes('hub-card-utility'), false, 'hub.js não deve mais renderizar hub-card-utility');
  assert.ok(hubJs.includes('hub-card-featured') && hubJs.includes('hub-group-head') && hubJs.includes('hub-card-cta'));

  // 2. Divisão por subcategorias trilíngues nos módulos agrupados
  for (const modId of ['electrical', 'science', 'world', 'everyday', 'converters', 'productivity']) {
    const modTools = getToolsByCategory(modId);
    const groupKeys = new Set(modTools.map((tl) => tl.group).filter(Boolean));
    assert.ok(groupKeys.size >= 2, `Módulo ${modId} deve possuir >= 2 subcategorias distintas`);
    for (const tl of modTools) {
      assert.ok(tl.group && tl.groupLabel && tl.groupLabelEn && tl.groupLabelEs, `Subcategoria trilíngue incompleta em ${tl.id}`);
    }
  }

  // 3. Food & Nutrição: foodcompare, meal editorial e anel food refinado nos 3 idiomas
  const foodCompare = TOOLS.find((tl) => tl.route === 'food/comparator');
  assert.equal(foodCompare?.illustration, 'foodcompare', 'food/comparator deve usar ilustração dedicada foodcompare');
  const foodComparePt = getToolIllustration('foodcompare', 'pt-BR');
  const foodCompareEn = getToolIllustration('foodcompare', 'en-US');
  const foodCompareEs = getToolIllustration('foodcompare', 'es-ES');
  assert.ok(foodComparePt.includes('ALIM. A') && foodComparePt.includes('ALIM. B'), 'foodcompare pt-BR deve exibir ALIM. A / ALIM. B');
  assert.ok(foodCompareEn.includes('FOOD A') && foodCompareEn.includes('FOOD B'), 'foodcompare en-US deve exibir FOOD A / FOOD B');
  assert.ok(foodCompareEs.includes('ALIM. A') && foodCompareEs.includes('ALIM. B'), 'foodcompare es-ES deve exibir ALIM. A / ALIM. B');

  const mealPt = getToolIllustration('meal', 'pt-BR');
  const mealEn = getToolIllustration('meal', 'en-US');
  const mealEs = getToolIllustration('meal', 'es-ES');
  assert.ok(mealPt.includes('REFEIÇÃO') && mealPt.includes('PROT') && mealPt.includes('CARB') && mealPt.includes('GORD') && mealPt.includes('kcal'));
  assert.ok(mealEn.includes('MEAL') && mealEn.includes('PROT') && mealEn.includes('CARB') && mealEn.includes('FAT') && mealEn.includes('kcal'));
  assert.ok(mealEs.includes('COMIDA') && mealEs.includes('PROT') && mealEs.includes('CARB') && mealEs.includes('GRAS') && mealEs.includes('kcal'));

  const foodHeroSvg = getHeroIllustration('food', 'pt-BR');
  const foodToolSvg = getToolIllustration('food', 'pt-BR');
  assert.ok(foodHeroSvg.includes('PROT') && foodHeroSvg.includes('CARB') && foodHeroSvg.includes('GORD') && foodHeroSvg.includes('kcal'));
  assert.ok(foodToolSvg.includes('PROT') && foodToolSvg.includes('CARB') && foodToolSvg.includes('GORD') && foodToolSvg.includes('kcal'));

  // 4. Mobilidade: telemetria energética EV / FLEX / KM/L sem carro geométrico
  const mobHeroSvg = getHeroIllustration('mobility');
  const mobToolSvg = getToolIllustration('mobility');
  assert.ok(mobHeroSvg.includes('EV') && mobHeroSvg.includes('FLEX') && mobHeroSvg.includes('km/L'));
  assert.ok(mobToolSvg.includes('EV') && mobToolSvg.includes('FLEX') && mobToolSvg.includes('km/L'));
  assert.equal(mobHeroSvg.includes('L102 74 H198'), false, 'Hero de Mobilidade não pode manter carro geométrico antigo');
  assert.equal(mobToolSvg.includes('L52 40 H106'), false, 'Card de Mobilidade não pode manter carro geométrico antigo');
  assert.equal(TOOLS.find((tl) => tl.route === 'mobility/comparator')?.illustration, 'mobcompare');

  // 5. Ausência de referências antigas de ilustração genérica ou trocada
  assert.equal(TOOLS.some((tl) => tl.illustration === 'converter'), false, 'Nenhuma ferramenta deve depender da ilustração genérica converter');
  assert.equal(TOOLS.find((tl) => tl.route === 'general/compound')?.illustration, 'compound');
  assert.equal(TOOLS.find((tl) => tl.route === 'converters/speed')?.illustration, 'speed');

  // 6. Integridade SVG em todas as 64 ferramentas (meet, fundo fosco #161B22, zero radialGradient, sem fallback silencioso)
  const calcSvg = getToolIllustration('calc');
  for (const tl of TOOLS) {
    const svg = getToolIllustration(tl.illustration);
    assert.ok(svg.includes('preserveAspectRatio="xMidYMid meet"'), `SVG sem meet em ${tl.id}`);
    assert.ok(svg.includes('fill="#161B22"'), `SVG sem fundo fosco #161B22 em ${tl.id}`);
    assert.equal(svg.includes('<radialGradient'), false, `radialGradient proibido em ${tl.id}`);
    if (tl.illustration !== 'calc') {
      assert.notEqual(svg, calcSvg, `Ferramenta ${tl.id} (${tl.illustration}) caiu no fallback calc`);
    }
  }
});

test('Operação IAS de Pureza Linguística Total (100% pt-BR, 100% en-US, 100% es-ES): SVGs, badges, diagramas e datasets sem vazamentos', async () => {
  const { TOOLS } = await import('../js/core/registry.js');
  const { getModuleBadges } = await import('../js/core/hub.js');
  const { getHeroIllustration, getToolIllustration } = await import('../js/core/illustrations.js');
  const { getMotorClosures, getMotorStarters } = await import('../js/modules/electrical/motors-diagrams.js');
  const { getTechnicalTables, getReliabilityLabel } = await import('../js/data/electrical-tables.js');
  const { getPassphraseWordlist } = await import('../js/data/wordlist.js');
  const { getFoodCategoryName, getFoodDisplay, getFoodReferenceDisplay } = await import('../js/data/food-database.js');
  const { getShadeDisplayName, getColorDisplayName } = await import('../js/data/color-library.js');
  const { getRegionDisplayName, getCountryDisplayName, getCityDisplayName } = await import('../js/data/world-timezones.js');
  const { getAirportsMetadata, getAirportClassification } = await import('../js/data/world-airports.js');

  // 1. Paridade 100% nos 3 dicionários e ausência de mistura linguística nos nomes de navegação
  const audit = auditTranslations();
  assert.equal(audit.ptCount, audit.enCount);
  assert.equal(audit.ptCount, audit.esCount);
  assert.deepEqual(audit.missingInEn, []);
  assert.deepEqual(audit.missingInEs, []);
  assert.deepEqual(audit.missingInPt, []);
  assert.equal(PT_BR_DICT.nav.food.includes('Food'), false, 'pt-BR nav.food não deve conter "Food"');
  assert.equal(PT_BR_DICT.security.phraseTitle.includes('Passphrase'), false, 'pt-BR phraseTitle não deve conter "Passphrase"');
  assert.equal(ES_ES_DICT.security.phraseTitle.includes('Passphrase'), false, 'es-ES phraseTitle não deve conter "Passphrase"');

  const moduleIds = CATEGORIES.filter((c) => c.id !== 'home' && c.id !== 'favorites').map((c) => c.id);
  assert.equal(moduleIds.length, 14);
  assert.equal(TOOLS.length, 64);

  const extractSvgText = (svg) => [...svg.matchAll(/<text[^>]*>([^<]+)<\/text>/g)].map((m) => m[1].trim()).join(' | ');

  // 2. Pureza dos badges dos 14 módulos nos 3 idiomas
  const ptLeakInNonPt = /\b(SVG Técnico|Países|Cores|Custo\/km|Alta Precisão|Instantâneo|Tempo Real|Cronômetros|Datas Exatas|Sem Armazenamento|Analisador Seguro)\b/;
  const enLeakInPtOrEs = /\b(Safe Parser|Zero Storage|0–100 Score|Technical SVG|Countries|Colors|Cost\/km|High Precision|Real-Time|Stopwatches|Exact Dates|Myers Diff|ISO QR|A vs B|Offline)\b/;
  const ptLeakInEs = /\b(Cores|Custo\/km|Precisão|Cronômetros|Datas Exatas|Sem Armazenamento|Analisador Seguro|Tempo Real|100% Local)\b/;

  for (const modId of moduleIds) {
    const bPt = getModuleBadges(modId, 'pt-BR').join(' | ');
    const bEn = getModuleBadges(modId, 'en-US').join(' | ');
    const bEs = getModuleBadges(modId, 'es-ES').join(' | ');
    assert.equal(enLeakInPtOrEs.test(bPt), false, `Vazamento EN em badge pt-BR (${modId}): ${bPt}`);
    assert.equal(ptLeakInNonPt.test(bEn), false, `Vazamento PT em badge en-US (${modId}): ${bEn}`);
    assert.equal(enLeakInPtOrEs.test(bEs), false, `Vazamento EN em badge es-ES (${modId}): ${bEs}`);
    assert.equal(ptLeakInEs.test(bEs), false, `Vazamento PT em badge es-ES (${modId}): ${bEs}`);
  }

  // 3. Pureza de todos os 14 Heroes SVG e 64 Tool SVGs nos 3 idiomas (automático via getLocale() e explícito)
  const forbiddenEnInPtEsSvg = /\b(SCENARIO|ITEM A|ITEM B|Studio 590|ZERO STORAGE|ENTROPY|LOCAL CRYPTO|0 ERRORS|OFFER DELTA|-25% OFF|CULINARY SCALE|CSPRNG DRAW|EV EFF|FLEX AVG|RANGE|COMPOUND|METRIC|WORDS|CHARS|CHRONOGRAPH|LAP 03|SPLIT|DEADLINE|ON TRACK|EXPORT|POWER TRIANGLE|ENERGY METER|LIMIT 4\.0|TERMINALS|DIVIDER|CIRCUIT EQUATIONS|4-BAND|5-BAND|ENERGY SI|TRIAD|LOOK|SAMPLE|SYMBOLS|PASSPHRASE|LOCAL WORDLIST|STRONG|JSON VALIDATOR|MYERS DIFF|PRICE DELTA|ROUTE SPLIT|FUEL|TOLL|DRAW|TEAMS|RATIO &amp; DELTA|A% of B|MASS &amp; WEIGHT|THERMAL SCALE|DURATION|EXACT DATE|LEAP YEAR|14 DAYS|DEADLINE SHIFT|ADD \/ SUBTRACT|STOPWATCH|DAYS|FOOD A|FOOD B|MEAL|FAT)\b/;
  const forbiddenPtInEnSvg = /\b(REFEIÇÃO|GORD|Estúdio 590|SEM GRAVAÇÃO|ENTROPIA|DESCONTO|SORTEIO|CRONÔMETRO|AUTONOMIA|PALAVRAS|CENÁRIO|ALIM\.|FRASE-SENHA|EQUIPES|DIAS|XÍC\.|MASSA|DURAÇÃO|LIMITE|MEDIDOR|VÁLIDO|ERROS|VOLTA|PRAZO|SOMAR|SUBTRAIR|BISSEXTO|TRÍADE|PEDÁGIO|EQUAÇÕES|AMOSTRA|FORTE|TERMINAIS|DIVISOR|ESCALA|FAIXAS|ENERGIA|COMPOSTOS|MÉTRICO|EXPORTAR|PARCIAL)\b/;
  const forbiddenPtInEsSvg = /\b(REFEIÇÃO|GORD|Estúdio 590|SEM GRAVAÇÃO|DESCONTO|SORTEIO|CRONÔMETRO|CENÁRIO|FRASE-SENHA|EQUIPES|XÍC\.|MASSA|DURAÇÃO|VOLTA|PRAZO|PALAVRAS|SOMAR|SUBTRAIR|BISSEXTO|TRÍADE|PEDÁGIO|EQUAÇÕES|AMOSTRA|FORTE|TERMINAIS|FAIXAS|COMPOSTOS|08 DEZ)\b/;

  for (const loc of ['pt-BR', 'en-US', 'es-ES']) {
    setLocale(loc);
    for (const modId of moduleIds) {
      const heroTxt = extractSvgText(getHeroIllustration(modId));
      if (loc === 'pt-BR') assert.equal(forbiddenEnInPtEsSvg.test(heroTxt), false, `Hero ${modId} pt-BR vazou EN: ${heroTxt}`);
      if (loc === 'en-US') assert.equal(forbiddenPtInEnSvg.test(heroTxt), false, `Hero ${modId} en-US vazou PT: ${heroTxt}`);
      if (loc === 'es-ES') {
        assert.equal(forbiddenEnInPtEsSvg.test(heroTxt), false, `Hero ${modId} es-ES vazou EN: ${heroTxt}`);
        assert.equal(forbiddenPtInEsSvg.test(heroTxt), false, `Hero ${modId} es-ES vazou PT: ${heroTxt}`);
      }
    }
    for (const tl of TOOLS) {
      const toolTxt = extractSvgText(getToolIllustration(tl.illustration));
      if (loc === 'pt-BR') assert.equal(forbiddenEnInPtEsSvg.test(toolTxt), false, `Tool ${tl.id} pt-BR vazou EN: ${toolTxt}`);
      if (loc === 'en-US') assert.equal(forbiddenPtInEnSvg.test(toolTxt), false, `Tool ${tl.id} en-US vazou PT: ${toolTxt}`);
      if (loc === 'es-ES') {
        assert.equal(forbiddenEnInPtEsSvg.test(toolTxt), false, `Tool ${tl.id} es-ES vazou EN: ${toolTxt}`);
        assert.equal(forbiddenPtInEsSvg.test(toolTxt), false, `Tool ${tl.id} es-ES vazou PT: ${toolTxt}`);
      }
    }
  }

  // 4. Diagramas técnicos de motores (5 fechamentos + 6 partidas) nos 3 idiomas
  for (const loc of ['pt-BR', 'en-US', 'es-ES']) {
    const closures = getMotorClosures(loc);
    const starters = getMotorStarters(loc);
    assert.equal(closures.length, 5);
    assert.equal(starters.length, 6);
    if (loc === 'en-US') {
      assert.equal(closures.some((c) => /Fechamento|Baixa Rotação|Alimentação/.test(c.svg)), false, 'Closures en-US vazou PT no SVG');
      assert.equal(starters.some((s) => /CIRCUITO DE POTÊNCIA|Disjuntor Motor|Sentido Horário/.test(s.svg)), false, 'Starters en-US vazou PT no SVG');
    }
    if (loc === 'es-ES') {
      assert.equal(closures.some((c) => /Fechamento|Baixa Rotação|Alimentação/.test(c.svg)), false, 'Closures es-ES vazou PT no SVG');
      assert.equal(starters.some((s) => /CIRCUITO DE POTÊNCIA|Disjuntor Motor|Sentido Horário/.test(s.svg)), false, 'Starters es-ES vazou PT no SVG');
    }
  }

  // 5. Datasets localizados: Electrical tables, Wordlist, Food, Colors, World
  assert.equal(getTechnicalTables('en-US').length, 12);
  assert.equal(getTechnicalTables('es-ES').length, 12);
  assert.notEqual(getReliabilityLabel('normative', 'en-US'), getReliabilityLabel('normative', 'pt-BR'));
  assert.equal(getPassphraseWordlist('pt-BR').length, 256);
  assert.equal(getPassphraseWordlist('en-US').length, 256);
  assert.equal(getPassphraseWordlist('es-ES').length, 256);
  assert.notEqual(getPassphraseWordlist('en-US')[0], getPassphraseWordlist('pt-BR')[0]);

  for (const cat of FOOD_CATEGORIES) {
    assert.ok(getFoodCategoryName(cat, 'en-US') && getFoodCategoryName(cat, 'es-ES'));
  }
  for (const ref of FOOD_REFERENCES) {
    assert.ok(getFoodReferenceDisplay(ref, 'en-US').name && getFoodReferenceDisplay(ref, 'es-ES').name);
  }
  const sampleFood = FOOD_DATABASE[0];
  assert.notEqual(getFoodDisplay(sampleFood, 'en-US').name, sampleFood.name);
  assert.ok(getFoodDisplay(sampleFood, 'es-ES').name);

  assert.equal(getFamilyDisplayName('Vermelho', 'es-ES'), 'Rojo');
  assert.equal(getShadeDisplayName('Muito clara', 'en-US'), 'Very Light');
  assert.equal(getShadeDisplayName('Muito clara', 'es-ES'), 'Muy claro');
  assert.ok(getColorDisplayName(COLOR_LIBRARY[0], 'en-US').includes('Light') || getColorDisplayName(COLOR_LIBRARY[0], 'en-US').length > 3);

  assert.equal(getRegionDisplayName('América do Sul', 'en-US'), 'South America');
  assert.equal(getRegionDisplayName('América do Sul', 'es-ES'), 'América del Sur');
  assert.equal(getCountryDisplayName('Brasil', 'en-US'), 'Brazil');
  assert.equal(getCityDisplayName('Tóquio', 'en-US'), 'Tokyo');
  assert.equal(getCityDisplayName('Tóquio', 'es-ES'), 'Tokio');
  assert.equal(getAirportClassification('internacional', 'en-US').toLowerCase(), 'international');
  assert.notEqual(getAirportsMetadata('en-US').policy, getAirportsMetadata('pt-BR').policy);

  setLocale('pt-BR');
});

for (const { name, fn } of testQueue) {
  try {
    await fn();
    passed++;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    console.error(`  FAIL  ${name}`);
    console.error('       ', err.message);
    process.exitCode = 1;
  }
}

console.log(`\nTotal passed: ${passed}`);
