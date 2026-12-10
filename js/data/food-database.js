// MERIDIAN Food — Curated Offline Nutritional Database
// Primary sources: TACO 4ª ed. (NEPA/UNICAMP), TBCA (USP/FoRC), USDA FoodData Central.
// All nutritional values are standardized per 100 g of edible portion.
// Portion values are computed proportionally from per-100g values using `portionGrams`.
import { getLocale } from '../core/i18n.js';

export const FOOD_CATEGORIES = [
  { id: 'all', name: 'Todos os alimentos', icon: '🍽️' },
  { id: 'fruits', name: 'Frutas', icon: '🍎' },
  { id: 'greens', name: 'Verduras e hortaliças', icon: '🥬' },
  { id: 'vegetables', name: 'Legumes e tubérculos', icon: '🥕' },
  { id: 'grains', name: 'Cereais e grãos', icon: '🌾' },
  { id: 'bakery', name: 'Massas e pães', icon: '🥖' },
  { id: 'dairy', name: 'Laticínios e derivados', icon: '🧀' },
  { id: 'eggs', name: 'Ovos', icon: '🥚' },
  { id: 'beef', name: 'Carnes bovinas', icon: '🥩', meatGroup: true },
  { id: 'pork', name: 'Carnes suínas', icon: '🍖', meatGroup: true },
  { id: 'chicken', name: 'Carnes de frango', icon: '🍗', meatGroup: true },
  { id: 'poultry', name: 'Outras aves', icon: '🦃', meatGroup: true },
  { id: 'seafood', name: 'Peixes e frutos do mar', icon: '🐟', meatGroup: true },
  { id: 'nuts', name: 'Oleaginosas e sementes', icon: '🥜' },
  { id: 'oils', name: 'Óleos e gorduras', icon: '🫒' },
  { id: 'beverages', name: 'Bebidas', icon: '🥤' },
  { id: 'other', name: 'Outros alimentos e preparações', icon: '🍯' }
];

export const FOOD_REFERENCES = [
  {
    id: 'TACO',
    name: 'TACO — Tabela Brasileira de Composição de Alimentos (4ª edição revisada e ampliada)',
    institution: 'NEPA / UNICAMP — Campinas, SP, Brasil (2011)',
    origin: 'BR',
    url: 'https://www.nepa.unicamp.br/taco/'
  },
  {
    id: 'TBCA',
    name: 'TBCA — Tabela Brasileira de Composição de Alimentos (Versão 7.2)',
    institution: 'Universidade de São Paulo (USP) / Food Research Center (FoRC) — Brasil',
    origin: 'BR',
    url: 'https://www.tbca.net.br/'
  },
  {
    id: 'USDA',
    name: 'USDA FoodData Central (SR Legacy & Foundation Foods)',
    institution: 'U.S. Department of Agriculture, Agricultural Research Service — EUA',
    origin: 'US',
    url: 'https://fdc.nal.usda.gov/'
  }
];

// Compact factory to keep 120+ records clean, consistent, and zero-bloat
function f(
  id, name, category, prep,
  portionLabel, portionGrams,
  kcal, protein, carbs, fiber, fat, satFat,
  micros = {},
  source = 'TACO 4ª ed. (NEPA/UNICAMP)',
  origin = 'BR',
  extra = {}
) {
  return {
    id,
    name,
    category,
    prep,
    portionLabel,
    portionGrams,
    per100g: {
      kcal,
      protein,
      carbs,
      fiber,
      fat,
      satFat,
      monoFat: extra.monoFat ?? null,
      polyFat: extra.polyFat ?? null,
      water: extra.water ?? null,
      cholesterol: extra.cholesterol ?? null
    },
    micros: {
      calcium: micros.ca ?? null,      // mg
      iron: micros.fe ?? null,         // mg
      magnesium: micros.mg ?? null,    // mg
      phosphorus: micros.p ?? null,    // mg
      potassium: micros.k ?? null,     // mg
      sodium: micros.na ?? null,       // mg
      zinc: micros.zn ?? null,         // mg
      vitA: micros.vitA ?? null,       // mcg RAE
      vitC: micros.vitC ?? null,       // mg
      vitB6: micros.vitB6 ?? null,     // mg
      vitB12: micros.vitB12 ?? null    // mcg
    },
    source,
    origin,
    notes: extra.notes || ''
  };
}

export const FOOD_DATABASE = [
  // ==========================================================================
  // FRUTAS (52 frutas populares no Brasil — TACO / TBCA / USDA)
  // ==========================================================================
  f('fr-banana-prata', 'Banana-prata', 'fruits', 'In natura (crua)', '1 unidade média', 65, 98, 1.3, 26.0, 2.0, 0.1, 0.0, { ca: 8, fe: 0.4, mg: 26, p: 22, k: 358, na: 0, vitC: 21.6 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 71.9 }),
  f('fr-banana-nanica', 'Banana-nanica', 'fruits', 'In natura (crua)', '1 unidade média', 86, 92, 1.4, 23.8, 1.9, 0.1, 0.0, { ca: 3, fe: 0.3, mg: 28, p: 27, k: 376, na: 0, vitC: 5.9 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 73.8 }),
  f('fr-maca-fuji', 'Maçã Fuji com casca', 'fruits', 'In natura (crua)', '1 unidade média', 130, 56, 0.3, 15.2, 1.3, 0.0, 0.0, { ca: 2, fe: 0.1, mg: 5, p: 9, k: 117, na: 0, vitC: 2.4 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 84.3 }),
  f('fr-laranja-pera', 'Laranja-pera', 'fruits', 'In natura (crua)', '1 unidade média', 140, 37, 1.0, 8.9, 0.8, 0.1, 0.0, { ca: 22, fe: 0.1, mg: 9, p: 17, k: 163, na: 0, vitC: 53.7 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 89.6 }),
  f('fr-limao-tahiti', 'Limão-tahiti', 'fruits', 'In natura (cru)', '1 unidade média', 60, 32, 0.9, 11.1, 1.2, 0.1, 0.0, { ca: 51, fe: 0.2, mg: 10, p: 17, k: 79, na: 1, vitC: 38.2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 87.4 }),
  f('fr-mamao-papaia', 'Mamão papaia', 'fruits', 'In natura (cru)', '1/2 unidade média', 150, 40, 0.5, 10.4, 1.0, 0.1, 0.0, { ca: 22, fe: 0.2, mg: 22, p: 11, k: 222, na: 2, vitC: 82.2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 88.6 }),
  f('fr-mamao-formosa', 'Mamão formosa', 'fruits', 'In natura (cru)', '1 fatia média', 170, 45, 0.8, 11.6, 1.8, 0.1, 0.0, { ca: 25, fe: 0.2, mg: 17, p: 14, k: 126, na: 3, vitC: 78.5 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 86.9 }),
  f('fr-melancia', 'Melancia', 'fruits', 'In natura (crua)', '1 fatia média', 200, 33, 0.9, 8.1, 0.1, 0.0, 0.0, { ca: 8, fe: 0.2, mg: 10, p: 12, k: 104, na: 0, vitC: 6.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 90.7 }),
  f('fr-melao', 'Melão amarelo', 'fruits', 'In natura (cru)', '1 fatia média', 115, 29, 0.7, 7.5, 0.3, 0.0, 0.0, { ca: 3, fe: 0.2, mg: 6, p: 10, k: 428, na: 11, vitC: 8.5 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 91.3 }),
  f('fr-abacaxi', 'Abacaxi pérola', 'fruits', 'In natura (cru)', '1 fatia média', 75, 48, 0.9, 12.3, 1.0, 0.1, 0.0, { ca: 22, fe: 0.3, mg: 18, p: 13, k: 131, na: 0, vitC: 34.6 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 86.3 }),
  f('fr-manga-palmer', 'Manga Palmer', 'fruits', 'In natura (crua)', '1/2 unidade média', 140, 72, 0.4, 19.4, 1.6, 0.2, 0.0, { ca: 12, fe: 0.2, mg: 8, p: 15, k: 173, na: 0, vitC: 65.5 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 79.5 }),
  f('fr-uva-italia', 'Uva Itália', 'fruits', 'In natura (crua)', '1 cacho pequeno', 120, 53, 0.7, 13.6, 0.9, 0.2, 0.0, { ca: 7, fe: 0.1, mg: 5, p: 17, k: 162, na: 0, vitC: 3.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 85.1 }),
  f('fr-morango', 'Morango', 'fruits', 'In natura (cru)', '10 unidades médias', 120, 30, 0.9, 6.8, 1.7, 0.3, 0.0, { ca: 11, fe: 0.3, mg: 10, p: 22, k: 184, na: 0, vitC: 63.6 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 91.5 }),
  f('fr-pera-williams', 'Pera Williams', 'fruits', 'In natura (crua)', '1 unidade média', 133, 53, 0.6, 14.0, 3.0, 0.1, 0.0, { ca: 9, fe: 0.1, mg: 6, p: 10, k: 125, na: 0, vitC: 2.3 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 85.0 }),
  f('fr-abacate', 'Abacate', 'fruits', 'In natura (cru)', '2 colheres de sopa', 90, 96, 1.2, 6.0, 6.3, 8.4, 2.3, { ca: 8, fe: 0.2, mg: 15, p: 22, k: 206, na: 0, vitC: 8.7 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 83.8, monoFat: 4.3, polyFat: 1.4 }),
  f('fr-kiwi', 'Kiwi', 'fruits', 'In natura (cru)', '1 unidade média', 76, 51, 1.3, 11.5, 2.7, 0.6, 0.0, { ca: 24, fe: 0.3, mg: 12, p: 36, k: 269, na: 0, vitC: 70.8 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 85.9 }),
  f('fr-goiaba-vermelha', 'Goiaba vermelha com casca', 'fruits', 'In natura (crua)', '1 unidade média', 170, 54, 1.1, 13.0, 6.2, 0.4, 0.1, { ca: 4, fe: 0.2, mg: 7, p: 15, k: 198, na: 0, vitC: 80.6 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 85.0 }),
  f('fr-maracuja', 'Maracujá (polpa)', 'fruits', 'In natura (cru)', '1 unidade média', 45, 68, 2.0, 12.3, 1.1, 2.1, 0.3, { ca: 5, fe: 0.6, mg: 28, p: 51, k: 338, na: 2, vitC: 19.8 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 82.9 }),
  f('fr-acerola', 'Acerola', 'fruits', 'In natura (crua)', '10 unidades', 100, 33, 0.9, 8.0, 1.5, 0.2, 0.0, { ca: 13, fe: 0.2, mg: 13, p: 9, k: 165, na: 0, vitC: 941.4 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 90.5 }),
  f('fr-caju', 'Caju', 'fruits', 'In natura (cru)', '1 unidade média', 100, 43, 1.0, 10.3, 1.7, 0.3, 0.0, { ca: 1, fe: 0.2, mg: 10, p: 15, k: 124, na: 3, vitC: 219.3 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 88.1 }),
  f('fr-coco-polpa', 'Coco (polpa)', 'fruits', 'In natura (cru)', '1 pedaço médio', 45, 406, 3.7, 10.4, 5.4, 42.0, 37.2, { ca: 6, fe: 1.8, mg: 39, p: 92, k: 334, na: 16, vitC: 0.9 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 43.0 }),
  f('fr-pitaya', 'Pitaya (fruta-do-dragão)', 'fruits', 'In natura (crua)', '1/2 unidade média', 150, 50, 1.1, 11.0, 3.0, 0.4, 0.0, { ca: 18, fe: 0.7, mg: 40, k: 206, vitC: 20.5 }, 'TBCA (USP) / USDA', 'BR', { water: 87.0 }),
  f('fr-ameixa-fresca', 'Ameixa fresca', 'fruits', 'In natura (crua)', '1 unidade média', 42, 53, 0.8, 13.9, 2.4, 0.0, 0.0, { ca: 6, fe: 0.1, mg: 7, p: 17, k: 141, na: 0, vitC: 0.0 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 85.0 }),
  f('fr-pessego', 'Pêssego', 'fruits', 'In natura (cru)', '1 unidade média', 100, 36, 0.8, 9.3, 1.4, 0.0, 0.0, { ca: 3, fe: 0.2, mg: 5, p: 20, k: 170, na: 0, vitC: 3.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 89.3 }),
  f('fr-caqui', 'Caqui chocolate', 'fruits', 'In natura (cru)', '1 unidade média', 110, 71, 0.4, 19.3, 6.5, 0.1, 0.0, { ca: 18, fe: 0.1, mg: 8, p: 20, k: 163, na: 0, vitC: 17.8 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 79.9 }),
  f('fr-jabuticaba', 'Jabuticaba', 'fruits', 'In natura (crua)', '10 unidades', 50, 58, 0.6, 15.3, 2.3, 0.1, 0.0, { ca: 8, fe: 0.1, mg: 18, p: 15, k: 130, na: 0, vitC: 16.2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 83.6 }),
  f('fr-graviola', 'Graviola (polpa)', 'fruits', 'In natura (crua)', '1/2 xícara de polpa', 100, 62, 0.8, 15.8, 1.9, 0.2, 0.0, { ca: 40, fe: 0.2, mg: 23, p: 19, k: 250, na: 4, vitC: 19.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 82.2 }),
  f('fr-cupuacu', 'Cupuaçu (polpa)', 'fruits', 'In natura (crua)', '1/2 xícara de polpa', 100, 49, 1.2, 10.4, 3.1, 1.0, 0.5, { ca: 40, fe: 0.0, mg: 11, p: 19, k: 33, na: 3, vitC: 7.0 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 86.7 }),
  f('fr-acai-polpa', 'Açaí (polpa sem açúcar)', 'fruits', 'Polpa congelada pura', '100 g de polpa', 100, 58, 0.8, 6.2, 2.6, 3.9, 1.0, { ca: 35, fe: 0.4, mg: 17, p: 16, k: 124, na: 7, vitC: 0.0 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 88.7 }),
  f('fr-tangerina-ponka', 'Tangerina ponkã', 'fruits', 'In natura (crua)', '1 unidade média', 135, 38, 0.8, 9.6, 0.9, 0.1, 0.0, { ca: 13, fe: 0.1, mg: 8, p: 16, k: 147, na: 0, vitC: 48.8 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 89.2 }),
  f('fr-figo', 'Figo fresco', 'fruits', 'In natura (cru)', '1 unidade média', 55, 41, 1.0, 10.2, 1.8, 0.2, 0.0, { ca: 27, fe: 0.2, mg: 11, p: 12, k: 162, na: 0, vitC: 2.0 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 88.1 }),
  f('fr-amora', 'Amora-preta', 'fruits', 'In natura (crua)', '1/2 xícara', 70, 43, 1.4, 9.6, 5.3, 0.5, 0.0, { ca: 29, fe: 0.6, mg: 20, p: 22, k: 162, na: 1, vitC: 21.0 }, 'USDA FoodData Central', 'US', { water: 88.2 }),
  f('fr-mirtilo', 'Mirtilo (blueberry)', 'fruits', 'In natura (cru)', '1/2 xícara', 75, 57, 0.7, 14.5, 2.4, 0.3, 0.0, { ca: 6, fe: 0.3, mg: 6, p: 12, k: 77, na: 1, vitC: 9.7 }, 'USDA FoodData Central', 'US', { water: 84.2 }),
  f('fr-framboesa', 'Framboesa', 'fruits', 'In natura (crua)', '1/2 xícara', 60, 52, 1.2, 11.9, 6.5, 0.7, 0.0, { ca: 25, fe: 0.7, mg: 22, p: 29, k: 151, na: 1, vitC: 26.2 }, 'USDA FoodData Central', 'US', { water: 85.8 }),
  f('fr-cereja', 'Cereja fresca', 'fruits', 'In natura (crua)', '10 unidades', 80, 63, 1.1, 16.0, 2.1, 0.2, 0.0, { ca: 13, fe: 0.4, mg: 11, p: 21, k: 222, na: 0, vitC: 7.0 }, 'USDA FoodData Central', 'US', { water: 82.3 }),
  f('fr-carambola', 'Carambola', 'fruits', 'In natura (crua)', '1 unidade média', 90, 46, 0.9, 11.5, 2.0, 0.2, 0.0, { ca: 5, fe: 0.2, mg: 10, p: 16, k: 137, na: 2, vitC: 60.9 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 87.1 }),
  f('fr-roma', 'Romã', 'fruits', 'In natura (crua)', '1/2 unidade média', 87, 56, 0.4, 15.1, 0.4, 0.0, 0.0, { ca: 5, fe: 0.1, mg: 7, p: 8, k: 215, na: 1, vitC: 6.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 84.1 }),
  f('fr-lichia', 'Lichia', 'fruits', 'In natura (crua)', '5 unidades', 50, 66, 0.8, 16.5, 1.3, 0.4, 0.1, { ca: 5, fe: 0.3, mg: 10, p: 31, k: 171, na: 1, vitC: 71.5 }, 'USDA FoodData Central', 'US', { water: 81.8 }),
  f('fr-pinha', 'Pinha (fruta-do-conde)', 'fruits', 'In natura (crua)', '1 unidade média', 120, 88, 1.5, 22.4, 3.4, 0.3, 0.0, { ca: 21, fe: 0.2, mg: 22, p: 31, k: 263, na: 1, vitC: 35.9 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 75.2 }),
  f('fr-atemoia', 'Atemoia', 'fruits', 'In natura (crua)', '1/2 unidade média', 120, 97, 1.0, 25.3, 2.1, 0.3, 0.0, { ca: 23, fe: 0.2, mg: 18, p: 24, k: 250, na: 1, vitC: 11.4 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 72.8 }),
  f('fr-jaca', 'Jaca', 'fruits', 'In natura (crua)', '3 bagos', 75, 88, 1.4, 22.5, 2.4, 0.3, 0.0, { ca: 11, fe: 0.4, mg: 40, p: 21, k: 230, na: 2, vitC: 5.0 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 75.1 }),
  f('fr-siriguela', 'Ciriguela', 'fruits', 'In natura (crua)', '5 unidades', 60, 76, 1.4, 18.9, 3.9, 0.4, 0.0, { ca: 27, fe: 0.4, mg: 19, p: 42, k: 257, na: 2, vitC: 29.6 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 78.6 }),
  f('fr-caja', 'Cajá (polpa)', 'fruits', 'Polpa congelada', '100 g de polpa', 100, 26, 0.6, 6.4, 1.4, 0.2, 0.0, { ca: 12, fe: 0.1, mg: 8, p: 18, k: 96, na: 2, vitC: 3.9 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 92.6 }),
  f('fr-umbu', 'Umbu', 'fruits', 'In natura (cru)', '5 unidades', 80, 37, 0.8, 9.4, 2.0, 0.0, 0.0, { ca: 12, fe: 0.1, mg: 11, p: 13, k: 152, na: 0, vitC: 18.4 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 89.3 }),
  f('fr-pequi', 'Pequi (polpa)', 'fruits', 'In natura (cru)', '2 caroços (polpa)', 40, 205, 2.3, 13.0, 19.0, 18.0, 7.1, { ca: 32, fe: 0.4, mg: 30, p: 43, k: 199, na: 0, vitC: 8.3 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 65.9 }),
  f('fr-tamarindo', 'Tamarindo (polpa)', 'fruits', 'In natura (cru)', '2 colheres de sopa', 30, 276, 3.2, 72.5, 6.4, 0.5, 0.2, { ca: 35, fe: 0.7, mg: 65, p: 81, k: 660, na: 16, vitC: 4.5 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 22.1 }),
  f('fr-damasco', 'Damasco fresco', 'fruits', 'In natura (cru)', '2 unidades', 70, 48, 1.4, 11.1, 2.0, 0.4, 0.0, { ca: 13, fe: 0.4, mg: 10, p: 23, k: 259, na: 1, vitC: 10.0 }, 'USDA FoodData Central', 'US', { water: 86.4 }),
  f('fr-nectarina', 'Nectarina', 'fruits', 'In natura (crua)', '1 unidade média', 140, 44, 1.1, 10.6, 1.7, 0.3, 0.0, { ca: 6, fe: 0.3, mg: 9, p: 26, k: 201, na: 0, vitC: 5.4 }, 'USDA FoodData Central', 'US', { water: 87.6 }),
  f('fr-nespera', 'Nêspera (ameixa-amarela)', 'fruits', 'In natura (crua)', '3 unidades', 90, 43, 0.3, 11.5, 3.0, 0.0, 0.0, { ca: 19, fe: 0.1, mg: 11, p: 13, k: 185, na: 0, vitC: 0.0 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 87.8 }),
  f('fr-pitanga', 'Pitanga', 'fruits', 'In natura (crua)', '10 unidades', 50, 41, 0.9, 10.2, 3.2, 0.2, 0.0, { ca: 18, fe: 0.2, mg: 12, p: 15, k: 136, na: 2, vitC: 24.9 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 88.3 }),
  f('fr-jambo', 'Jambo-vermelho', 'fruits', 'In natura (cru)', '1 unidade média', 70, 27, 0.9, 6.5, 5.1, 0.1, 0.0, { ca: 12, fe: 0.3, mg: 9, p: 14, k: 116, na: 0, vitC: 13.7 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 92.2 }),
  f('fr-tamarillo', 'Tomate-de-árvore (Tamarillo)', 'fruits', 'In natura (cru)', '1 unidade média', 80, 31, 2.0, 3.8, 3.3, 0.4, 0.0, { ca: 11, fe: 0.4, mg: 21, p: 39, k: 321, na: 1, vitC: 29.8 }, 'USDA FoodData Central', 'US', { water: 86.0 }),

  // ==========================================================================
  // VERDURAS E HORTALIÇAS
  // ==========================================================================
  f('gr-alface-crespa', 'Alface crespa', 'greens', 'In natura (crua)', '4 folhas médias', 40, 11, 1.3, 1.7, 1.8, 0.2, 0.0, { ca: 38, fe: 0.4, mg: 11, p: 26, k: 267, na: 3, vitC: 15.6 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 96.1 }),
  f('gr-brocolis-cozido', 'Brócolis', 'greens', 'Cozido', '1 xícara picado', 90, 25, 2.1, 4.4, 3.4, 0.5, 0.1, { ca: 51, fe: 0.5, mg: 15, p: 45, k: 118, na: 2, vitC: 42.0 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 92.6 }),
  f('gr-couve-manteiga', 'Couve-manteiga', 'greens', 'In natura (crua)', '2 folhas médias', 50, 27, 2.9, 4.3, 3.1, 0.5, 0.1, { ca: 131, fe: 0.5, mg: 35, p: 49, k: 403, na: 6, vitC: 96.7 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 90.9 }),
  f('gr-espinafre', 'Espinafre Nova Zelândia', 'greens', 'In natura (cru)', '1 xícara de folhas', 30, 16, 2.0, 2.6, 2.1, 0.2, 0.0, { ca: 98, fe: 0.4, mg: 82, p: 25, k: 336, na: 16, vitC: 16.8 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 94.0 }),
  f('gr-rucula', 'Rúcula', 'greens', 'In natura (crua)', '1 prato de sobremesa', 40, 13, 1.8, 2.2, 1.7, 0.1, 0.0, { ca: 117, fe: 0.6, mg: 18, p: 31, k: 256, na: 9, vitC: 46.3 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 94.8 }),

  // ==========================================================================
  // LEGUMES E TUBÉRCULOS
  // ==========================================================================
  f('vg-batata-inglesa', 'Batata inglesa', 'vegetables', 'Cozida', '1 unidade média', 140, 52, 1.2, 11.9, 1.3, 0.0, 0.0, { ca: 4, fe: 0.2, mg: 5, p: 24, k: 161, na: 2, vitC: 3.8 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 86.4 }),
  f('vg-batata-doce', 'Batata-doce', 'vegetables', 'Cozida', '1 unidade pequena', 100, 77, 0.6, 18.4, 2.2, 0.1, 0.0, { ca: 17, fe: 0.2, mg: 11, p: 15, k: 148, na: 3, vitC: 23.8 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 80.4 }),
  f('vg-mandioca-cozida', 'Mandioca (aipim)', 'vegetables', 'Cozida', '2 pedaços médios', 100, 125, 0.6, 30.1, 1.6, 0.3, 0.1, { ca: 19, fe: 0.1, mg: 27, p: 22, k: 100, na: 1, vitC: 11.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 68.7 }),
  f('vg-inhame-cozido', 'Inhame', 'vegetables', 'Cozido', '2 rodelas médias', 100, 97, 2.1, 23.2, 1.7, 0.2, 0.0, { ca: 12, fe: 0.4, mg: 29, p: 65, k: 568, na: 0, vitC: 5.5 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 73.7 }),
  f('vg-tomate', 'Tomate com semente', 'vegetables', 'In natura (cru)', '1 unidade média', 100, 15, 1.1, 3.1, 1.2, 0.2, 0.0, { ca: 7, fe: 0.2, mg: 11, p: 20, k: 222, na: 1, vitC: 21.2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 95.1 }),
  f('vg-cenoura-crua', 'Cenoura', 'vegetables', 'In natura (crua)', '1 unidade média', 100, 34, 1.3, 7.7, 3.2, 0.2, 0.0, { ca: 23, fe: 0.2, mg: 11, p: 28, k: 315, na: 3, vitC: 5.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 90.1 }),
  f('vg-pepino', 'Pepino', 'vegetables', 'In natura (cru)', '1/2 unidade média', 100, 10, 0.9, 2.0, 1.1, 0.0, 0.0, { ca: 10, fe: 0.1, mg: 8, p: 21, k: 162, na: 0, vitC: 0.0 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 96.8 }),
  f('vg-cebola', 'Cebola', 'vegetables', 'In natura (crua)', '1/2 unidade média', 70, 39, 1.7, 8.9, 2.2, 0.1, 0.0, { ca: 14, fe: 0.2, mg: 12, p: 36, k: 177, na: 1, vitC: 4.7 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 88.9 }),
  f('vg-beterraba-cozida', 'Beterraba', 'vegetables', 'Cozida', '3 fatias médias', 90, 32, 1.3, 7.2, 1.9, 0.1, 0.0, { ca: 15, fe: 0.2, mg: 17, p: 20, k: 245, na: 16, vitC: 1.9 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 90.6 }),
  f('vg-abobora-cabotia', 'Abóbora cabotiá', 'vegetables', 'Cozida', '2 colheres de sopa', 80, 48, 1.4, 10.8, 2.5, 0.7, 0.2, { ca: 9, fe: 0.5, mg: 12, p: 28, k: 194, na: 1, vitC: 8.6 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 86.4 }),
  f('vg-milho-verde', 'Milho verde', 'vegetables', 'Cozido', '3 colheres de sopa', 75, 98, 3.2, 17.1, 4.6, 2.4, 0.4, { ca: 2, fe: 0.5, mg: 29, p: 82, k: 211, na: 1, vitC: 3.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 76.7 }),

  // ==========================================================================
  // CEREAIS E GRÃOS
  // ==========================================================================
  f('gn-arroz-branco', 'Arroz branco tipo 1', 'grains', 'Cozido', '1 colher de servir cheia', 50, 128, 2.5, 28.1, 1.6, 0.2, 0.1, { ca: 4, fe: 0.1, mg: 2, p: 18, k: 15, na: 1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 69.1 }),
  f('gn-arroz-integral', 'Arroz integral', 'grains', 'Cozido', '1 colher de servir cheia', 50, 124, 2.6, 25.8, 2.7, 1.0, 0.3, { ca: 5, fe: 0.3, mg: 59, p: 106, k: 75, na: 1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 70.1 }),
  f('gn-feijao-carioca', 'Feijão carioca', 'grains', 'Cozido (com caldo)', '1 concha média', 86, 76, 4.8, 13.6, 8.5, 0.5, 0.1, { ca: 27, fe: 1.3, mg: 42, p: 87, k: 255, na: 2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 80.4 }),
  f('gn-feijao-preto', 'Feijão preto', 'grains', 'Cozido (com caldo)', '1 concha média', 86, 77, 4.5, 14.0, 8.4, 0.5, 0.1, { ca: 29, fe: 1.5, mg: 40, p: 88, k: 256, na: 2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 80.3 }),
  f('gn-lentilha', 'Lentilha', 'grains', 'Cozida', '1 concha pequena', 80, 93, 6.3, 16.3, 7.9, 0.5, 0.1, { ca: 16, fe: 1.5, mg: 22, p: 87, k: 184, na: 2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 76.3 }),
  f('gn-grao-de-bico', 'Grão-de-bico', 'grains', 'Cozido', '3 colheres de sopa', 75, 164, 8.9, 27.4, 7.6, 2.6, 0.3, { ca: 49, fe: 2.9, mg: 48, p: 168, k: 291, na: 7 }, 'USDA FoodData Central', 'US', { water: 60.2 }),
  f('gn-aveia-flocos', 'Aveia em flocos', 'grains', 'Crua', '2 colheres de sopa', 30, 394, 13.9, 66.6, 9.1, 8.5, 1.5, { ca: 48, fe: 4.4, mg: 119, p: 153, k: 336, na: 5, zn: 2.6 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 9.1 }),
  f('gn-farinha-mandioca', 'Farinha de mandioca torrada', 'grains', 'Torrada', '2 colheres de sopa', 30, 365, 1.2, 89.2, 6.5, 0.3, 0.1, { ca: 76, fe: 1.1, mg: 35, p: 42, k: 356, na: 10 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 8.7 }),

  // ==========================================================================
  // MASSAS E PÃES
  // ==========================================================================
  f('bk-macarrao-cozido', 'Macarrão de trigo', 'bakery', 'Cozido', '1 pegador cheio', 110, 158, 5.8, 30.9, 1.8, 0.9, 0.2, { ca: 7, fe: 1.3, mg: 18, p: 58, k: 44, na: 1 }, 'USDA FoodData Central', 'US', { water: 62.1 }),
  f('bk-pao-frances', 'Pão francês de padaria', 'bakery', 'Assado', '1 unidade média', 50, 300, 8.0, 58.6, 2.3, 3.1, 1.0, { ca: 16, fe: 1.0, mg: 25, p: 95, k: 142, na: 648 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 28.5 }),
  f('bk-pao-integral', 'Pão de forma integral', 'bakery', 'Assado', '2 fatias', 50, 253, 9.4, 49.9, 6.9, 3.7, 0.7, { ca: 132, fe: 3.0, mg: 78, p: 193, k: 229, na: 506 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 34.7 }),
  f('bk-tapioca', 'Goma de tapioca hidratada', 'bakery', 'Hidratada', '3 colheres de sopa', 60, 240, 0.0, 60.0, 0.0, 0.0, 0.0, { na: 0 }, 'TBCA (USP)', 'BR', { water: 40.0 }),

  // ==========================================================================
  // LATICÍNIOS E DERIVADOS
  // ==========================================================================
  f('dy-leite-integral', 'Leite de vaca integral', 'dairy', 'Pasteurizado / UHT', '1 copo americano', 200, 61, 3.2, 4.8, 0.0, 3.3, 1.9, { ca: 113, fe: 0.0, mg: 10, p: 84, k: 132, na: 43, vitA: 46, vitB12: 0.5 }, 'USDA FoodData Central', 'US', { water: 88.1, cholesterol: 10 }),
  f('dy-leite-desnatado', 'Leite de vaca desnatado', 'dairy', 'Pasteurizado / UHT', '1 copo americano', 200, 34, 3.4, 5.0, 0.0, 0.1, 0.1, { ca: 122, fe: 0.0, mg: 11, p: 101, k: 156, na: 42, vitB12: 0.5 }, 'USDA FoodData Central', 'US', { water: 90.8, cholesterol: 2 }),
  f('dy-queijo-minas', 'Queijo minas frescal', 'dairy', 'Fresco', '1 fatia média', 30, 264, 17.4, 3.2, 0.0, 20.2, 12.6, { ca: 579, fe: 0.2, mg: 25, p: 363, k: 109, na: 31 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 55.6, cholesterol: 62 }),
  f('dy-queijo-mucarela', 'Queijo muçarela', 'dairy', 'Pronto p/ consumo', '1 fatia média', 20, 330, 22.6, 3.0, 0.0, 25.2, 15.6, { ca: 875, fe: 0.3, mg: 32, p: 500, k: 84, na: 581 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 45.3, cholesterol: 80 }),
  f('dy-queijo-parmesao', 'Queijo parmesão', 'dairy', 'Curado', '1 colher de sopa ralado', 10, 453, 35.6, 1.7, 0.0, 33.5, 20.6, { ca: 992, fe: 0.5, mg: 42, p: 662, k: 103, na: 1844 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 21.8, cholesterol: 106 }),
  f('dy-iogurte-natural', 'Iogurte natural integral', 'dairy', 'Pronto p/ consumo', '1 pote', 170, 51, 4.1, 1.9, 0.0, 3.0, 1.9, { ca: 143, fe: 0.0, mg: 14, p: 119, k: 194, na: 52 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 90.0, cholesterol: 14 }),

  // ==========================================================================
  // OVOS
  // ==========================================================================
  f('eg-ovo-cozido', 'Ovo de galinha inteiro', 'eggs', 'Cozido (10 min)', '1 unidade média', 50, 146, 13.3, 0.6, 0.0, 9.5, 2.8, { ca: 49, fe: 1.5, mg: 12, p: 179, k: 128, na: 146, zn: 1.1, vitB12: 1.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 75.6, cholesterol: 397 }),
  f('eg-ovo-cru', 'Ovo de galinha inteiro', 'eggs', 'Cru', '1 unidade média', 50, 143, 13.0, 1.6, 0.0, 8.9, 2.6, { ca: 42, fe: 1.6, mg: 13, p: 164, k: 150, na: 168, zn: 1.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 75.6, cholesterol: 356 }),

  // ==========================================================================
  // CARNES BOVINAS (Cortes populares — TACO 4ª ed.)
  // ==========================================================================
  f('bf-patinho-grelhado', 'Patinho bovino sem gordura', 'beef', 'Grelhado', '1 bife médio', 100, 219, 35.9, 0.0, 0.0, 7.3, 2.8, { ca: 5, fe: 3.0, mg: 27, p: 259, k: 377, na: 60, zn: 6.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 56.2, cholesterol: 126 }),
  f('bf-alcatra-grelhada', 'Alcatra bovina sem gordura', 'beef', 'Grelhada', '1 bife médio', 100, 241, 31.9, 0.0, 0.0, 11.6, 4.9, { ca: 4, fe: 2.3, mg: 25, p: 243, k: 344, na: 54, zn: 4.8 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 55.6, cholesterol: 92 }),
  f('bf-picanha-grelhada', 'Picanha bovina com gordura', 'beef', 'Grelhada', '1 fatia média', 100, 289, 26.4, 0.0, 0.0, 19.5, 8.1, { ca: 5, fe: 2.3, mg: 22, p: 199, k: 325, na: 50, zn: 4.5 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 53.3, cholesterol: 100 }),
  f('bf-contrafile-grelhado', 'Contrafilé bovino sem gordura', 'beef', 'Grelhado', '1 bife médio', 100, 194, 32.4, 0.0, 0.0, 6.2, 2.6, { ca: 4, fe: 1.9, mg: 26, p: 245, k: 369, na: 51, zn: 4.6 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 60.4, cholesterol: 102 }),
  f('bf-file-mignon-grelhado', 'Filé-mignon bovino sem gordura', 'beef', 'Grelhado', '1 medalhão médio', 100, 220, 32.8, 0.0, 0.0, 8.8, 3.6, { ca: 4, fe: 2.9, mg: 28, p: 251, k: 373, na: 49, zn: 4.5 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 57.2, cholesterol: 103 }),
  f('bf-maminha-grelhada', 'Maminha bovina', 'beef', 'Grelhada', '1 fatia média', 100, 153, 30.7, 0.0, 0.0, 2.4, 1.0, { ca: 4, fe: 2.8, mg: 27, p: 245, k: 382, na: 52, zn: 5.8 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 65.4, cholesterol: 88 }),
  f('bf-fraldinha-cozida', 'Fraldinha bovina com gordura', 'beef', 'Cozida', '1 porção média', 100, 338, 24.2, 0.0, 0.0, 26.0, 11.4, { ca: 4, fe: 2.2, mg: 18, p: 170, k: 229, na: 45, zn: 4.5 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 49.0, cholesterol: 62 }),
  f('bf-coxao-mole-cozido', 'Coxão mole bovino sem gordura', 'beef', 'Cozido', '1 bife médio', 100, 219, 32.4, 0.0, 0.0, 8.9, 3.6, { ca: 4, fe: 2.6, mg: 24, p: 215, k: 283, na: 52, zn: 5.5 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 57.6, cholesterol: 84 }),
  f('bf-acem-cozido', 'Acém bovino moído', 'beef', 'Cozido', '3 colheres de sopa', 90, 212, 26.7, 0.0, 0.0, 10.9, 4.7, { ca: 5, fe: 2.6, mg: 18, p: 190, k: 244, na: 55, zn: 6.2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 61.5, cholesterol: 103 }),
  f('bf-musculo-cozido', 'Músculo bovino sem gordura', 'beef', 'Cozido', '1 porção média', 100, 194, 31.2, 0.0, 0.0, 6.7, 2.5, { ca: 5, fe: 2.6, mg: 21, p: 195, k: 263, na: 77, zn: 6.7 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 60.9, cholesterol: 82 }),
  f('bf-costela-assada', 'Costela bovina', 'beef', 'Assada', '1 pedaço médio', 100, 373, 28.8, 0.0, 0.0, 27.7, 12.1, { ca: 8, fe: 2.6, mg: 17, p: 171, k: 245, na: 70, zn: 6.8 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 42.6, cholesterol: 98 }),

  // ==========================================================================
  // CARNES SUÍNAS (TACO 4ª ed.)
  // ==========================================================================
  f('pk-lombo-assado', 'Lombo suíno', 'pork', 'Assado', '1 fatia média', 100, 210, 35.7, 0.0, 0.0, 6.4, 2.3, { ca: 10, fe: 0.9, mg: 30, p: 277, k: 427, na: 62, zn: 2.3 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 56.9, cholesterol: 103 }),
  f('pk-pernil-assado', 'Pernil suíno', 'pork', 'Assado', '1 fatia média', 100, 262, 32.1, 0.0, 0.0, 13.9, 5.1, { ca: 8, fe: 1.3, mg: 26, p: 247, k: 380, na: 60, zn: 3.1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 52.8, cholesterol: 112 }),
  f('pk-costela-assada', 'Costelinha suína', 'pork', 'Assada', '2 unidades', 100, 402, 30.2, 0.0, 0.0, 30.3, 11.4, { ca: 24, fe: 1.3, mg: 22, p: 235, k: 314, na: 77, zn: 3.7 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 38.4, cholesterol: 117 }),
  f('pk-bisteca-grelhada', 'Bisteca suína', 'pork', 'Grelhada', '1 unidade média', 100, 280, 28.9, 0.0, 0.0, 17.4, 6.5, { ca: 18, fe: 1.0, mg: 25, p: 237, k: 360, na: 58, zn: 2.9 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 52.7, cholesterol: 82 }),

  // ==========================================================================
  // CARNES DE FRANGO E OUTRAS AVES (TACO 4ª ed.)
  // ==========================================================================
  f('ch-peito-grelhado', 'Peito de frango sem pele', 'chicken', 'Grelhado', '1 filé médio', 100, 159, 32.0, 0.0, 0.0, 2.5, 0.8, { ca: 7, fe: 0.4, mg: 32, p: 258, k: 332, na: 50, zn: 0.8 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 64.6, cholesterol: 89 }),
  f('ch-peito-cru', 'Peito de frango sem pele', 'chicken', 'Cru', '1 filé médio', 120, 119, 21.5, 0.0, 0.0, 3.0, 0.9, { ca: 7, fe: 0.4, mg: 27, p: 220, k: 281, na: 56, zn: 0.7 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 74.8, cholesterol: 59 }),
  f('ch-coxa-assada', 'Coxa de frango sem pele', 'chicken', 'Assada', '1 unidade média', 80, 215, 28.5, 0.0, 0.0, 10.4, 3.0, { ca: 9, fe: 1.0, mg: 24, p: 215, k: 271, na: 94, zn: 2.4 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 60.1, cholesterol: 145 }),
  f('ch-sobrecoxa-assada', 'Sobrecoxa de frango sem pele', 'chicken', 'Assada', '1 unidade média', 100, 233, 29.2, 0.0, 0.0, 12.0, 3.5, { ca: 9, fe: 1.0, mg: 24, p: 219, k: 276, na: 93, zn: 2.3 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 57.8, cholesterol: 145 }),
  f('ch-asa-assada', 'Asa de frango com pele', 'chicken', 'Assada', '2 unidades', 80, 290, 26.9, 0.0, 0.0, 19.5, 5.5, { ca: 15, fe: 1.3, mg: 19, p: 150, k: 184, na: 82, zn: 1.8 }, 'USDA FoodData Central', 'US', { water: 52.8, cholesterol: 84 }),
  f('ch-coracao-grelhado', 'Coração de frango', 'chicken', 'Grelhado', '10 unidades', 70, 207, 22.4, 0.6, 0.0, 12.1, 3.7, { ca: 16, fe: 6.4, mg: 20, p: 175, k: 180, na: 85, zn: 6.5 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 63.8, cholesterol: 280 }),
  f('pl-peru-assado', 'Peito de peru sem pele', 'poultry', 'Assado', '2 fatias médias', 80, 135, 30.1, 0.0, 0.0, 0.7, 0.2, { ca: 19, fe: 1.4, mg: 29, p: 223, k: 293, na: 52, zn: 1.7 }, 'USDA FoodData Central', 'US', { water: 68.1, cholesterol: 83 }),

  // ==========================================================================
  // PEIXES E FRUTOS DO MAR
  // ==========================================================================
  f('sf-tilapia-grelhada', 'Filé de tilápia', 'seafood', 'Grelhado', '1 filé médio', 100, 128, 26.2, 0.0, 0.0, 2.7, 0.9, { ca: 14, fe: 0.7, mg: 34, p: 204, k: 380, na: 56, vitB12: 1.9 }, 'USDA FoodData Central', 'US', { water: 71.6, cholesterol: 57 }),
  f('sf-salmao-grelhado', 'Salmão sem pele', 'seafood', 'Grelhado', '1 posta média', 100, 243, 26.1, 0.0, 0.0, 14.5, 2.7, { ca: 15, fe: 0.3, mg: 30, p: 266, k: 424, na: 60, vitB12: 3.2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 58.3, cholesterol: 96, polyFat: 4.5 }),
  f('sf-sardinha-assada', 'Sardinha', 'seafood', 'Assada', '2 unidades médias', 100, 164, 32.2, 0.0, 0.0, 3.0, 1.0, { ca: 438, fe: 2.3, mg: 51, p: 650, k: 444, na: 77 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 63.3, cholesterol: 109 }),
  f('sf-atum-agua', 'Atum sólido em água (escorrido)', 'seafood', 'Conserva em água', '1/2 lata escorrida', 60, 116, 25.5, 0.0, 0.0, 0.8, 0.2, { ca: 11, fe: 1.5, mg: 27, p: 163, k: 237, na: 247, vitB12: 3.0 }, 'USDA FoodData Central', 'US', { water: 74.5, cholesterol: 30 }),
  f('sf-merluza-assada', 'Filé de merluza', 'seafood', 'Assado', '1 filé médio', 100, 122, 26.6, 0.0, 0.0, 0.9, 0.3, { ca: 36, fe: 0.6, mg: 38, p: 276, k: 363, na: 160 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 71.2, cholesterol: 95 }),
  f('sf-pescada-grelhada', 'Pescada branca', 'seafood', 'Cozida/Grelhada', '1 filé médio', 100, 111, 21.9, 0.0, 0.0, 1.9, 0.5, { ca: 27, fe: 0.4, mg: 30, p: 215, k: 340, na: 90 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 75.5, cholesterol: 78 }),
  f('sf-camarao-cozido', 'Camarão-rosa', 'seafood', 'Cozido', '10 unidades médias', 80, 90, 19.0, 0.0, 0.0, 1.0, 0.3, { ca: 75, fe: 0.4, mg: 39, p: 204, k: 185, na: 256 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 78.6, cholesterol: 201 }),

  // ==========================================================================
  // OLEAGINOSAS E SEMENTES
  // ==========================================================================
  f('nt-castanha-para', 'Castanha-do-pará', 'nuts', 'In natura', '2 unidades', 10, 643, 14.5, 15.1, 7.9, 63.5, 15.3, { ca: 146, fe: 2.3, mg: 365, p: 853, k: 651, na: 1, zn: 4.2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 3.5 }),
  f('nt-amendoim-torrado', 'Amendoim torrado sem sal', 'nuts', 'Torrado', '1 colher de sopa', 15, 606, 22.5, 18.7, 7.8, 54.0, 7.9, { ca: 44, fe: 2.0, mg: 171, p: 423, k: 669, na: 3, zn: 3.2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 2.2 }),
  f('nt-amendoas', 'Amêndoa torrada', 'nuts', 'Torrada', '10 unidades', 12, 581, 18.6, 29.5, 11.6, 47.3, 3.9, { ca: 237, fe: 3.1, mg: 222, p: 451, k: 648, na: 2, zn: 3.3 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 1.8 }),

  // ==========================================================================
  // ÓLEOS E GORDURAS
  // ==========================================================================
  f('ol-azeite-oliva', 'Azeite de oliva extravirgem', 'oils', 'Pronto p/ consumo', '1 colher de sopa', 13, 884, 0.0, 0.0, 0.0, 100.0, 13.8, { fe: 0.6, na: 2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { monoFat: 73.0, polyFat: 10.5 }),
  f('ol-manteiga', 'Manteiga com sal', 'oils', 'Pronta p/ consumo', '1 ponta de faca / colher chá', 10, 726, 0.4, 0.1, 0.0, 82.4, 49.2, { ca: 9, fe: 0.0, mg: 1, p: 24, k: 15, na: 579 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 15.2, cholesterol: 201 }),

  // ==========================================================================
  // BEBIDAS E OUTROS ALIMENTOS
  // ==========================================================================
  f('bv-cafe-infusao', 'Café (infusão 10% sem açúcar)', 'beverages', 'Infusão', '1 xícara pequena', 50, 9, 0.7, 1.5, 0.0, 0.1, 0.0, { ca: 3, fe: 0.0, mg: 11, p: 8, k: 121, na: 1 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 97.6 }),
  f('bv-agua-coco', 'Água de coco verde', 'beverages', 'In natura', '1 copo médio', 200, 22, 0.0, 5.3, 0.1, 0.0, 0.0, { ca: 19, fe: 0.1, mg: 11, p: 5, k: 162, na: 2 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 94.3 }),
  f('ot-mel', 'Mel de abelha', 'other', 'In natura', '1 colher de sopa', 20, 309, 0.0, 84.0, 0.0, 0.0, 0.0, { ca: 10, fe: 0.3, mg: 6, p: 4, k: 99, na: 6 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 15.8 }),
  f('ot-chocolate-amargo', 'Chocolate meio amargo (70%)', 'other', 'Pronto p/ consumo', '2 quadradinhos', 25, 475, 4.9, 62.4, 4.9, 29.9, 17.5, { ca: 35, fe: 3.1, mg: 102, p: 158, k: 416, na: 10 }, 'TACO 4ª ed. (NEPA/UNICAMP)', 'BR', { water: 1.4 })
];

// ============================================================================
// TRILINGUAL LOCALIZATION MAPS (pt-BR | en-US | es-ES)
// ============================================================================

const CATEGORY_I18N = {
  all: { 'en-US': 'All foods', 'es-ES': 'Todos los alimentos' },
  fruits: { 'en-US': 'Fruits', 'es-ES': 'Frutas' },
  greens: { 'en-US': 'Leafy greens', 'es-ES': 'Verduras y hortalizas' },
  vegetables: { 'en-US': 'Vegetables & tubers', 'es-ES': 'Legumbres y tubérculos' },
  grains: { 'en-US': 'Cereals & grains', 'es-ES': 'Cereales y granos' },
  bakery: { 'en-US': 'Pasta & breads', 'es-ES': 'Pastas y panes' },
  dairy: { 'en-US': 'Dairy products', 'es-ES': 'Lácteos y derivados' },
  eggs: { 'en-US': 'Eggs', 'es-ES': 'Huevos' },
  beef: { 'en-US': 'Beef cuts', 'es-ES': 'Carnes de vacuno' },
  pork: { 'en-US': 'Pork cuts', 'es-ES': 'Carnes de cerdo' },
  chicken: { 'en-US': 'Chicken cuts', 'es-ES': 'Carnes de pollo' },
  poultry: { 'en-US': 'Other poultry', 'es-ES': 'Otras aves' },
  seafood: { 'en-US': 'Fish & seafood', 'es-ES': 'Pescados y mariscos' },
  nuts: { 'en-US': 'Nuts & seeds', 'es-ES': 'Frutos secos y semillas' },
  oils: { 'en-US': 'Oils & fats', 'es-ES': 'Aceites y grasas' },
  beverages: { 'en-US': 'Beverages', 'es-ES': 'Bebidas' },
  other: { 'en-US': 'Other foods & items', 'es-ES': 'Otros alimentos y preparaciones' }
};

const REFERENCE_I18N = {
  TACO: {
    'en-US': {
      name: 'TACO — Brazilian Food Composition Table (4th revised and expanded edition)',
      institution: 'NEPA / UNICAMP — Campinas, SP, Brazil (2011)'
    },
    'es-ES': {
      name: 'TACO — Tabla Brasileña de Composición de Alimentos (4.ª edición revisada y ampliada)',
      institution: 'NEPA / UNICAMP — Campinas, SP, Brasil (2011)'
    }
  },
  TBCA: {
    'en-US': {
      name: 'TBCA — Brazilian Food Composition Table (Version 7.2)',
      institution: 'University of São Paulo (USP) / Food Research Center (FoRC) — Brazil'
    },
    'es-ES': {
      name: 'TBCA — Tabla Brasileña de Composición de Alimentos (Versión 7.2)',
      institution: 'Universidad de São Paulo (USP) / Food Research Center (FoRC) — Brasil'
    }
  },
  USDA: {
    'en-US': {
      name: 'USDA FoodData Central (SR Legacy & Foundation Foods)',
      institution: 'U.S. Department of Agriculture, Agricultural Research Service — USA'
    },
    'es-ES': {
      name: 'USDA FoodData Central (SR Legacy y Foundation Foods)',
      institution: 'Departamento de Agricultura de los EE. UU., Servicio de Investigación Agrícola — EE. UU.'
    }
  }
};

const PREP_I18N = {
  'In natura (crua)': { 'en-US': 'Fresh (raw)', 'es-ES': 'Fresco (crudo)' },
  'In natura (cru)': { 'en-US': 'Fresh (raw)', 'es-ES': 'Fresco (crudo)' },
  'In natura': { 'en-US': 'Fresh (raw)', 'es-ES': 'Fresco (crudo)' },
  'Polpa congelada pura': { 'en-US': 'Pure frozen pulp', 'es-ES': 'Pulpa congelada pura' },
  'Polpa congelada': { 'en-US': 'Frozen pulp', 'es-ES': 'Pulpa congelada' },
  'Cozido': { 'en-US': 'Cooked', 'es-ES': 'Cocido' },
  'Cozida': { 'en-US': 'Cooked', 'es-ES': 'Cocida' },
  'Cozido (com caldo)': { 'en-US': 'Cooked (with broth)', 'es-ES': 'Cocido (con caldo)' },
  'Crua': { 'en-US': 'Raw', 'es-ES': 'Cruda' },
  'Cru': { 'en-US': 'Raw', 'es-ES': 'Crudo' },
  'Torrada': { 'en-US': 'Toasted', 'es-ES': 'Tostada' },
  'Torrado': { 'en-US': 'Roasted', 'es-ES': 'Tostado' },
  'Assado': { 'en-US': 'Baked / Roasted', 'es-ES': 'Asado / Horneado' },
  'Assada': { 'en-US': 'Roasted', 'es-ES': 'Asada' },
  'Hidratada': { 'en-US': 'Hydrated', 'es-ES': 'Hidratada' },
  'Pasteurizado / UHT': { 'en-US': 'Pasteurized / UHT', 'es-ES': 'Pasteurizada / UHT' },
  'Fresco': { 'en-US': 'Fresh', 'es-ES': 'Fresco' },
  'Pronto p/ consumo': { 'en-US': 'Ready to eat', 'es-ES': 'Listo para consumir' },
  'Pronta p/ consumo': { 'en-US': 'Ready to eat', 'es-ES': 'Lista para consumir' },
  'Curado': { 'en-US': 'Aged / Cured', 'es-ES': 'Curado' },
  'Cozido (10 min)': { 'en-US': 'Hard-boiled (10 min)', 'es-ES': 'Cocido (10 min)' },
  'Grelhado': { 'en-US': 'Grilled', 'es-ES': 'A la plancha' },
  'Grelhada': { 'en-US': 'Grilled', 'es-ES': 'A la plancha' },
  'Conserva em água': { 'en-US': 'Canned in water', 'es-ES': 'En conserva al natural' },
  'Cozida/Grelhada': { 'en-US': 'Cooked / Grilled', 'es-ES': 'Cocida / A la plancha' },
  'Infusão': { 'en-US': 'Brewed infusion', 'es-ES': 'Infusión' }
};

const PORTION_I18N = {
  '1 unidade média': { 'en-US': '1 medium unit', 'es-ES': '1 unidad mediana' },
  '1/2 unidade média': { 'en-US': '1/2 medium unit', 'es-ES': '1/2 unidad mediana' },
  '1 unidade pequena': { 'en-US': '1 small unit', 'es-ES': '1 unidad pequeña' },
  '1 fatia média': { 'en-US': '1 medium slice', 'es-ES': '1 rebanada mediana' },
  '1 cacho pequeno': { 'en-US': '1 small bunch', 'es-ES': '1 racimo pequeño' },
  '10 unidades médias': { 'en-US': '10 medium units', 'es-ES': '10 unidades medianas' },
  '10 unidades': { 'en-US': '10 units', 'es-ES': '10 unidades' },
  '2 colheres de sopa': { 'en-US': '2 tablespoons', 'es-ES': '2 cucharadas soperas' },
  '3 colheres de sopa': { 'en-US': '3 tablespoons', 'es-ES': '3 cucharadas soperas' },
  '1 colher de sopa': { 'en-US': '1 tablespoon', 'es-ES': '1 cucharada sopera' },
  '1 colher de sopa ralado': { 'en-US': '1 tbsp grated', 'es-ES': '1 cucharada rallado' },
  '1 pedaço médio': { 'en-US': '1 medium piece', 'es-ES': '1 trozo mediano' },
  '2 pedaços médios': { 'en-US': '2 medium pieces', 'es-ES': '2 trozos medianos' },
  '1/2 xícara de polpa': { 'en-US': '1/2 cup pulp', 'es-ES': '1/2 taza de pulpa' },
  '100 g de polpa': { 'en-US': '100 g of pulp', 'es-ES': '100 g de pulpa' },
  '1/2 xícara': { 'en-US': '1/2 cup', 'es-ES': '1/2 taza' },
  '5 unidades': { 'en-US': '5 units', 'es-ES': '5 unidades' },
  '3 bagos': { 'en-US': '3 bulbs', 'es-ES': '3 gajos' },
  '2 caroços (polpa)': { 'en-US': '2 pits (pulp)', 'es-ES': '2 huesos (pulpa)' },
  '2 unidades': { 'en-US': '2 units', 'es-ES': '2 unidades' },
  '3 unidades': { 'en-US': '3 units', 'es-ES': '3 unidades' },
  '4 folhas médias': { 'en-US': '4 medium leaves', 'es-ES': '4 hojas medianas' },
  '1 xícara picado': { 'en-US': '1 cup chopped', 'es-ES': '1 taza troceado' },
  '2 folhas médias': { 'en-US': '2 medium leaves', 'es-ES': '2 hojas medianas' },
  '1 xícara de folhas': { 'en-US': '1 cup leaves', 'es-ES': '1 taza de hojas' },
  '1 prato de sobremesa': { 'en-US': '1 small salad plate', 'es-ES': '1 plato de postre' },
  '2 rodelas médias': { 'en-US': '2 medium slices', 'es-ES': '2 rodajas medianas' },
  '3 fatias médias': { 'en-US': '3 medium slices', 'es-ES': '3 rodajas medianas' },
  '1 colher de servir cheia': { 'en-US': '1 heaped serving spoon', 'es-ES': '1 cuchara de servir llena' },
  '1 concha média': { 'en-US': '1 medium ladle', 'es-ES': '1 cucharón mediano' },
  '1 concha pequena': { 'en-US': '1 small ladle', 'es-ES': '1 cucharón pequeño' },
  '1 pegador cheio': { 'en-US': '1 full serving tongs', 'es-ES': '1 ración de pasta' },
  '2 fatias': { 'en-US': '2 slices', 'es-ES': '2 rebanadas' },
  '2 fatias médias': { 'en-US': '2 medium slices', 'es-ES': '2 lonchas medianas' },
  '1 copo americano': { 'en-US': '1 glass (200 mL)', 'es-ES': '1 vaso (200 mL)' },
  '1 copo médio': { 'en-US': '1 medium glass', 'es-ES': '1 vaso mediano' },
  '1 pote': { 'en-US': '1 container', 'es-ES': '1 envase' },
  '1 bife médio': { 'en-US': '1 medium steak', 'es-ES': '1 filete mediano' },
  '1 medalhão médio': { 'en-US': '1 medium medallion', 'es-ES': '1 medallón mediano' },
  '1 porção média': { 'en-US': '1 medium serving', 'es-ES': '1 ración mediana' },
  '1 filé médio': { 'en-US': '1 medium fillet', 'es-ES': '1 filete mediano' },
  '1 posta média': { 'en-US': '1 medium fillet', 'es-ES': '1 lomo mediano' },
  '2 unidades médias': { 'en-US': '2 medium units', 'es-ES': '2 unidades medianas' },
  '1/2 lata escorrida': { 'en-US': '1/2 drained can', 'es-ES': '1/2 lata escurrida' },
  '1 ponta de faca / colher chá': { 'en-US': '1 teaspoon / pat', 'es-ES': '1 cucharadita' },
  '1 xícara pequena': { 'en-US': '1 small cup', 'es-ES': '1 taza pequeña' },
  '2 quadradinhos': { 'en-US': '2 squares', 'es-ES': '2 onzas' }
};

const SOURCE_I18N = {
  'TACO 4ª ed. (NEPA/UNICAMP)': {
    'en-US': 'TACO 4th ed. (NEPA/UNICAMP)',
    'es-ES': 'TACO 4.ª ed. (NEPA/UNICAMP)'
  },
  'TBCA (USP) / USDA': {
    'en-US': 'TBCA (USP) / USDA',
    'es-ES': 'TBCA (USP) / USDA'
  },
  'TBCA (USP)': {
    'en-US': 'TBCA (USP)',
    'es-ES': 'TBCA (USP)'
  },
  'USDA FoodData Central': {
    'en-US': 'USDA FoodData Central',
    'es-ES': 'USDA FoodData Central'
  }
};

const FOOD_NAME_I18N = {
  // Fruits (52)
  'fr-banana-prata': { 'en-US': 'Silver banana (Prata)', 'es-ES': 'Plátano plata' },
  'fr-banana-nanica': { 'en-US': 'Cavendish banana (Nanica)', 'es-ES': 'Plátano cavendish' },
  'fr-maca-fuji': { 'en-US': 'Fuji apple with skin', 'es-ES': 'Manzana Fuji con piel' },
  'fr-laranja-pera': { 'en-US': 'Pera orange', 'es-ES': 'Naranja pera' },
  'fr-limao-tahiti': { 'en-US': 'Tahiti lime', 'es-ES': 'Lima Tahití' },
  'fr-mamao-papaia': { 'en-US': 'Papaya (Solo)', 'es-ES': 'Papaya común' },
  'fr-mamao-formosa': { 'en-US': 'Formosa papaya', 'es-ES': 'Papaya formosa' },
  'fr-melancia': { 'en-US': 'Watermelon', 'es-ES': 'Sandía' },
  'fr-melao': { 'en-US': 'Yellow melon', 'es-ES': 'Melón amarillo' },
  'fr-abacaxi': { 'en-US': 'Pérola pineapple', 'es-ES': 'Piña perla' },
  'fr-manga-palmer': { 'en-US': 'Palmer mango', 'es-ES': 'Mango Palmer' },
  'fr-uva-italia': { 'en-US': 'Italia white grape', 'es-ES': 'Uva Italia' },
  'fr-morango': { 'en-US': 'Strawberry', 'es-ES': 'Fresa' },
  'fr-pera-williams': { 'en-US': 'Williams pear', 'es-ES': 'Pera Williams' },
  'fr-abacate': { 'en-US': 'Avocado', 'es-ES': 'Aguacate' },
  'fr-kiwi': { 'en-US': 'Kiwi', 'es-ES': 'Kiwi' },
  'fr-goiaba-vermelha': { 'en-US': 'Red guava with skin', 'es-ES': 'Guayaba roja con piel' },
  'fr-maracuja': { 'en-US': 'Passion fruit (pulp)', 'es-ES': 'Maracuyá (pulpa)' },
  'fr-acerola': { 'en-US': 'Acerola cherry', 'es-ES': 'Acerola' },
  'fr-caju': { 'en-US': 'Cashew apple', 'es-ES': 'Anacardo (fruto)' },
  'fr-coco-polpa': { 'en-US': 'Coconut (meat)', 'es-ES': 'Coco (pulpa)' },
  'fr-pitaya': { 'en-US': 'Dragon fruit (Pitaya)', 'es-ES': 'Pitahaya (fruta del dragón)' },
  'fr-ameixa-fresca': { 'en-US': 'Fresh plum', 'es-ES': 'Ciruela fresca' },
  'fr-pessego': { 'en-US': 'Peach', 'es-ES': 'Melocotón' },
  'fr-caqui': { 'en-US': 'Chocolate persimmon', 'es-ES': 'Caqui chocolate' },
  'fr-jabuticaba': { 'en-US': 'Jabuticaba', 'es-ES': 'Jabuticaba' },
  'fr-graviola': { 'en-US': 'Soursop (pulp)', 'es-ES': 'Guanábana (pulpa)' },
  'fr-cupuacu': { 'en-US': 'Cupuaçu (pulp)', 'es-ES': 'Copoazú (pulpa)' },
  'fr-acai-polpa': { 'en-US': 'Açaí (unsweetened pulp)', 'es-ES': 'Açaí (pulpa sin azúcar)' },
  'fr-tangerina-ponka': { 'en-US': 'Ponkan tangerine', 'es-ES': 'Mandarina ponkan' },
  'fr-figo': { 'en-US': 'Fresh fig', 'es-ES': 'Higo fresco' },
  'fr-amora': { 'en-US': 'Blackberry', 'es-ES': 'Mora negra' },
  'fr-mirtilo': { 'en-US': 'Blueberry', 'es-ES': 'Arándano azul' },
  'fr-framboesa': { 'en-US': 'Raspberry', 'es-ES': 'Frambuesa' },
  'fr-cereja': { 'en-US': 'Fresh cherry', 'es-ES': 'Cereza fresca' },
  'fr-carambola': { 'en-US': 'Starfruit (Carambola)', 'es-ES': 'Carambola' },
  'fr-roma': { 'en-US': 'Pomegranate', 'es-ES': 'Granada' },
  'fr-lichia': { 'en-US': 'Lychee', 'es-ES': 'Lichi' },
  'fr-pinha': { 'en-US': 'Sugar apple (Sweetsop)', 'es-ES': 'Anón (chirimoya dulce)' },
  'fr-atemoia': { 'en-US': 'Atemoya', 'es-ES': 'Atemoya' },
  'fr-jaca': { 'en-US': 'Jackfruit', 'es-ES': 'Yaca' },
  'fr-siriguela': { 'en-US': 'Red mombin (Siriguela)', 'es-ES': 'Jocote (ciruela tropical)' },
  'fr-caja': { 'en-US': 'Yellow mombin (Cajá pulp)', 'es-ES': 'Jobo (pulpa de cajá)' },
  'fr-umbu': { 'en-US': 'Umbu fruit', 'es-ES': 'Umbu' },
  'fr-pequi': { 'en-US': 'Pequi (pulp)', 'es-ES': 'Pequi (pulpa)' },
  'fr-tamarindo': { 'en-US': 'Tamarind (pulp)', 'es-ES': 'Tamarindo (pulpa)' },
  'fr-damasco': { 'en-US': 'Fresh apricot', 'es-ES': 'Albaricoque fresco' },
  'fr-nectarina': { 'en-US': 'Nectarine', 'es-ES': 'Nectarina' },
  'fr-nespera': { 'en-US': 'Loquat', 'es-ES': 'Níspero' },
  'fr-pitanga': { 'en-US': 'Surinam cherry (Pitanga)', 'es-ES': 'Pitanga (cereza de Cayena)' },
  'fr-jambo': { 'en-US': 'Malay rose apple (Jambo)', 'es-ES': 'Pomarrosa roja' },
  'fr-tamarillo': { 'en-US': 'Tree tomato (Tamarillo)', 'es-ES': 'Tomate de árbol (Tamarillo)' },

  // Greens (5)
  'gr-alface-crespa': { 'en-US': 'Green leaf lettuce', 'es-ES': 'Lechuga rizada' },
  'gr-brocolis-cozido': { 'en-US': 'Broccoli', 'es-ES': 'Brócoli' },
  'gr-couve-manteiga': { 'en-US': 'Collard greens', 'es-ES': 'Berza (col gallega)' },
  'gr-espinafre': { 'en-US': 'New Zealand spinach', 'es-ES': 'Espinaca de Nueva Zelanda' },
  'gr-rucula': { 'en-US': 'Arugula (Rocket)', 'es-ES': 'Rúcula' },

  // Vegetables & Tubers (11)
  'vg-batata-inglesa': { 'en-US': 'White potato', 'es-ES': 'Patata blanca' },
  'vg-batata-doce': { 'en-US': 'Sweet potato', 'es-ES': 'Batata (boniato)' },
  'vg-mandioca-cozida': { 'en-US': 'Cassava (Yuca)', 'es-ES': 'Yuca (mandioca)' },
  'vg-inhame-cozido': { 'en-US': 'Yam (Taro)', 'es-ES': 'Ñame' },
  'vg-tomate': { 'en-US': 'Tomato with seeds', 'es-ES': 'Tomate con semillas' },
  'vg-cenoura-crua': { 'en-US': 'Carrot', 'es-ES': 'Zanahoria' },
  'vg-pepino': { 'en-US': 'Cucumber', 'es-ES': 'Pepino' },
  'vg-cebola': { 'en-US': 'Onion', 'es-ES': 'Cebolla' },
  'vg-beterraba-cozida': { 'en-US': 'Beetroot', 'es-ES': 'Remolacha' },
  'vg-abobora-cabotia': { 'en-US': 'Kabocha squash', 'es-ES': 'Calabaza kabocha' },
  'vg-milho-verde': { 'en-US': 'Sweet corn', 'es-ES': 'Maíz dulce' },

  // Grains (8)
  'gn-arroz-branco': { 'en-US': 'White rice (Type 1)', 'es-ES': 'Arroz blanco tipo 1' },
  'gn-arroz-integral': { 'en-US': 'Brown rice', 'es-ES': 'Arroz integral' },
  'gn-feijao-carioca': { 'en-US': 'Pinto beans (Carioca)', 'es-ES': 'Alubias pintas (carioca)' },
  'gn-feijao-preto': { 'en-US': 'Black beans', 'es-ES': 'Alubias negras' },
  'gn-lentilha': { 'en-US': 'Lentils', 'es-ES': 'Lentejas' },
  'gn-grao-de-bico': { 'en-US': 'Chickpeas', 'es-ES': 'Garbanzos' },
  'gn-aveia-flocos': { 'en-US': 'Rolled oats', 'es-ES': 'Copos de avena' },
  'gn-farinha-mandioca': { 'en-US': 'Toasted cassava flour', 'es-ES': 'Harina de yuca tostada' },

  // Bakery (4)
  'bk-macarrao-cozido': { 'en-US': 'Wheat pasta', 'es-ES': 'Pasta de trigo' },
  'bk-pao-frances': { 'en-US': 'French bakery roll', 'es-ES': 'Panecillo blanco de panadería' },
  'bk-pao-integral': { 'en-US': 'Whole wheat sliced bread', 'es-ES': 'Pan de molde integral' },
  'bk-tapioca': { 'en-US': 'Hydrated tapioca starch', 'es-ES': 'Harina de tapioca hidratada' },

  // Dairy (6)
  'dy-leite-integral': { 'en-US': 'Whole cow milk', 'es-ES': 'Leche entera de vaca' },
  'dy-leite-desnatado': { 'en-US': 'Skim cow milk', 'es-ES': 'Leche desnatada de vaca' },
  'dy-queijo-minas': { 'en-US': 'Minas fresh cheese', 'es-ES': 'Queso fresco Minas' },
  'dy-queijo-mucarela': { 'en-US': 'Mozzarella cheese', 'es-ES': 'Queso mozzarella' },
  'dy-queijo-parmesao': { 'en-US': 'Parmesan cheese', 'es-ES': 'Queso parmesano' },
  'dy-iogurte-natural': { 'en-US': 'Plain whole-milk yogurt', 'es-ES': 'Yogur natural entero' },

  // Eggs (2)
  'eg-ovo-cozido': { 'en-US': 'Whole chicken egg', 'es-ES': 'Huevo entero de gallina' },
  'eg-ovo-cru': { 'en-US': 'Whole chicken egg', 'es-ES': 'Huevo entero de gallina' },

  // Beef (11)
  'bf-patinho-grelhado': { 'en-US': 'Lean knuckle beef steak', 'es-ES': 'Babilla de vacuno sin grasa' },
  'bf-alcatra-grelhada': { 'en-US': 'Lean top sirloin beef', 'es-ES': 'Cadera de vacuno sin grasa' },
  'bf-picanha-grelhada': { 'en-US': 'Top sirloin cap (Picanha) with fat', 'es-ES': 'Picaña de vacuno con grasa' },
  'bf-contrafile-grelhado': { 'en-US': 'Lean strip loin beef', 'es-ES': 'Lomo bajo de vacuno sin grasa' },
  'bf-file-mignon-grelhado': { 'en-US': 'Lean beef tenderloin', 'es-ES': 'Solomillo de vacuno sin grasa' },
  'bf-maminha-grelhada': { 'en-US': 'Beef tri-tip', 'es-ES': 'Vacio / Rabillo de cadera de vacuno' },
  'bf-fraldinha-cozida': { 'en-US': 'Beef flank steak with fat', 'es-ES': 'Falda de vacuno con grasa' },
  'bf-coxao-mole-cozido': { 'en-US': 'Lean top round beef', 'es-ES': 'Tapa de vacuno sin grasa' },
  'bf-acem-cozido': { 'en-US': 'Ground beef chuck', 'es-ES': 'Aguja de vacuno picada' },
  'bf-musculo-cozido': { 'en-US': 'Lean beef shank', 'es-ES': 'Morcillo de vacuno sin grasa' },
  'bf-costela-assada': { 'en-US': 'Beef ribs', 'es-ES': 'Costilla de vacuno' },

  // Pork (4)
  'pk-lombo-assado': { 'en-US': 'Pork loin', 'es-ES': 'Lomo de cerdo' },
  'pk-pernil-assado': { 'en-US': 'Pork leg roast', 'es-ES': 'Pierna de cerdo' },
  'pk-costela-assada': { 'en-US': 'Pork ribs', 'es-ES': 'Costillas de cerdo' },
  'pk-bisteca-grelhada': { 'en-US': 'Pork chop', 'es-ES': 'Chuleta de cerdo' },

  // Chicken & Poultry (7)
  'ch-peito-grelhado': { 'en-US': 'Skinless chicken breast', 'es-ES': 'Pechuga de pollo sin piel' },
  'ch-peito-cru': { 'en-US': 'Skinless chicken breast', 'es-ES': 'Pechuga de pollo sin piel' },
  'ch-coxa-assada': { 'en-US': 'Skinless chicken drumstick', 'es-ES': 'Muslo de pollo sin piel' },
  'ch-sobrecoxa-assada': { 'en-US': 'Skinless chicken thigh', 'es-ES': 'Contramuslo de pollo sin piel' },
  'ch-asa-assada': { 'en-US': 'Chicken wing with skin', 'es-ES': 'Alita de pollo con piel' },
  'ch-coracao-grelhado': { 'en-US': 'Chicken heart', 'es-ES': 'Corazón de pollo' },
  'pl-peru-assado': { 'en-US': 'Skinless turkey breast', 'es-ES': 'Pechuga de pavo sin piel' },

  // Seafood (7)
  'sf-tilapia-grelhada': { 'en-US': 'Tilapia fillet', 'es-ES': 'Filete de tilapia' },
  'sf-salmao-grelhado': { 'en-US': 'Skinless salmon', 'es-ES': 'Salmón sin piel' },
  'sf-sardinha-assada': { 'en-US': 'Sardine', 'es-ES': 'Sardina' },
  'sf-atum-agua': { 'en-US': 'Solid tuna in water (drained)', 'es-ES': 'Atún al natural (escurrido)' },
  'sf-merluza-assada': { 'en-US': 'Hake fillet', 'es-ES': 'Filete de merluza' },
  'sf-pescada-grelhada': { 'en-US': 'White whiting fish', 'es-ES': 'Pescadilla blanca' },
  'sf-camarao-cozido': { 'en-US': 'Pink shrimp', 'es-ES': 'Gamba rosada' },

  // Nuts (3)
  'nt-castanha-para': { 'en-US': 'Brazil nut', 'es-ES': 'Nuez de Brasil' },
  'nt-amendoim-torrado': { 'en-US': 'Unsalted roasted peanuts', 'es-ES': 'Cacahuetes tostados sin sal' },
  'nt-amendoas': { 'en-US': 'Roasted almonds', 'es-ES': 'Almendras tostadas' },

  // Oils (2)
  'ol-azeite-oliva': { 'en-US': 'Extra virgin olive oil', 'es-ES': 'Aceite de oliva virgen extra' },
  'ol-manteiga': { 'en-US': 'Salted butter', 'es-ES': 'Mantequilla con sal' },

  // Beverages & Other (4)
  'bv-cafe-infusao': { 'en-US': 'Black coffee (10% brew, unsweetened)', 'es-ES': 'Café (infusión 10% sin azúcar)' },
  'bv-agua-coco': { 'en-US': 'Green coconut water', 'es-ES': 'Agua de coco verde' },
  'ot-mel': { 'en-US': 'Honey', 'es-ES': 'Miel de abeja' },
  'ot-chocolate-amargo': { 'en-US': 'Dark chocolate (70% cocoa)', 'es-ES': 'Chocolate negro (70% cacao)' }
};

export function getFoodCategoryName(cat, locale = null) {
  const loc = locale || getLocale();
  const id = typeof cat === 'string' ? cat : cat?.id;
  if (loc !== 'pt-BR' && id && CATEGORY_I18N[id]?.[loc]) {
    return CATEGORY_I18N[id][loc];
  }
  if (typeof cat === 'object' && cat?.name) return cat.name;
  const found = FOOD_CATEGORIES.find((c) => c.id === id);
  return found ? found.name : String(id || '');
}

export function getFoodDisplay(item, locale = null) {
  if (!item) return { name: '', prep: '', portionLabel: '', source: '' };
  const loc = locale || getLocale();
  if (loc === 'pt-BR') {
    return {
      name: item.name,
      prep: item.prep,
      portionLabel: item.portionLabel,
      source: item.source
    };
  }
  return {
    name: FOOD_NAME_I18N[item.id]?.[loc] || item.name,
    prep: PREP_I18N[item.prep]?.[loc] || item.prep,
    portionLabel: PORTION_I18N[item.portionLabel]?.[loc] || item.portionLabel,
    source: SOURCE_I18N[item.source]?.[loc] || item.source
  };
}

export function getFoodReferenceDisplay(ref, locale = null) {
  if (!ref) return { name: '', institution: '' };
  const loc = locale || getLocale();
  if (loc !== 'pt-BR' && REFERENCE_I18N[ref.id]?.[loc]) {
    return REFERENCE_I18N[ref.id][loc];
  }
  return { name: ref.name, institution: ref.institution };
}
