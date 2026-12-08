// MERIDIAN Food — Nutritional Calculation, Filtering & Meal Builder Engine

function roundClean(num, decimals = 2) {
  const f = 10 ** decimals;
  return Math.round((num + Number.EPSILON) * f) / f;
}

function norm(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function scaleFoodNutrients(food, grams) {
  if (!food || !food.per100g) throw new Error('Alimento inválido.');
  if (!Number.isFinite(grams) || grams <= 0) throw new Error('Informe uma quantidade em gramas maior que zero.');
  const factor = grams / 100;
  const scaleObj = (obj) => {
    const out = {};
    for (const [k, v] of Object.entries(obj || {})) {
      out[k] = v === null || v === undefined ? null : roundClean(v * factor, 2);
    }
    return out;
  };
  const macros = scaleObj(food.per100g);
  const micros = scaleObj(food.micros);
  const energyDensity = roundClean(food.per100g.kcal / 100, 2); // kcal/g
  const proteinPer100Kcal = food.per100g.kcal > 0 ? roundClean((food.per100g.protein / food.per100g.kcal) * 100, 1) : 0;

  return {
    grams: roundClean(grams, 1),
    macros,
    micros,
    energyDensity,
    proteinPer100Kcal
  };
}

export function filterAndSortFoods(foods, { category = 'all', query = '', sortBy = 'name', favoritesSet = null, onlyFavorites = false } = {}) {
  const q = norm(query).trim();
  let list = foods.filter((item) => {
    if (onlyFavorites && favoritesSet && !favoritesSet.has(item.id)) return false;
    if (category && category !== 'all' && item.category !== category) return false;
    if (q) {
      const hay = norm(`${item.name} ${item.prep} ${item.source} ${item.portionLabel}`);
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  list = [...list];
  if (sortBy === 'kcal-asc') list.sort((a, b) => a.per100g.kcal - b.per100g.kcal);
  else if (sortBy === 'kcal-desc') list.sort((a, b) => b.per100g.kcal - a.per100g.kcal);
  else if (sortBy === 'protein-desc') list.sort((a, b) => b.per100g.protein - a.per100g.protein);
  else list.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

  return list;
}

export function sumMealNutrients(mealItems) {
  const totals = {
    totalGrams: 0,
    kcal: 0,
    protein: 0,
    carbs: 0,
    fiber: 0,
    fat: 0,
    satFat: 0,
    micros: { calcium: 0, iron: 0, magnesium: 0, phosphorus: 0, potassium: 0, sodium: 0, zinc: 0, vitC: 0 }
  };

  for (const entry of mealItems) {
    if (!entry.food || !Number.isFinite(entry.grams) || entry.grams <= 0) continue;
    const scaled = scaleFoodNutrients(entry.food, entry.grams);
    totals.totalGrams += entry.grams;
    totals.kcal += scaled.macros.kcal || 0;
    totals.protein += scaled.macros.protein || 0;
    totals.carbs += scaled.macros.carbs || 0;
    totals.fiber += scaled.macros.fiber || 0;
    totals.fat += scaled.macros.fat || 0;
    totals.satFat += scaled.macros.satFat || 0;
    for (const k of Object.keys(totals.micros)) {
      if (scaled.micros[k] !== null && scaled.micros[k] !== undefined) {
        totals.micros[k] += scaled.micros[k];
      }
    }
  }

  totals.totalGrams = roundClean(totals.totalGrams, 1);
  totals.kcal = roundClean(totals.kcal, 1);
  totals.protein = roundClean(totals.protein, 2);
  totals.carbs = roundClean(totals.carbs, 2);
  totals.fiber = roundClean(totals.fiber, 2);
  totals.fat = roundClean(totals.fat, 2);
  totals.satFat = roundClean(totals.satFat, 2);
  for (const k of Object.keys(totals.micros)) {
    totals.micros[k] = roundClean(totals.micros[k], 2);
  }
  return totals;
}

export function mealToCSV(mealItems, totals) {
  const header = 'Alimento,Preparo,Quantidade (g),Calorias (kcal),Proteinas (g),Carboidratos (g),Fibras (g),Gorduras (g),Fonte';
  const rows = mealItems.map((it) => {
    const s = scaleFoodNutrients(it.food, it.grams);
    return `"${it.food.name}","${it.food.prep}",${it.grams},${s.macros.kcal},${s.macros.protein},${s.macros.carbs},${s.macros.fiber},${s.macros.fat},"${it.food.source}"`;
  });
  rows.push(`"TOTAL","",${totals.totalGrams},${totals.kcal},${totals.protein},${totals.carbs},${totals.fiber},${totals.fat},""`);
  return [header, ...rows].join('\n');
}
