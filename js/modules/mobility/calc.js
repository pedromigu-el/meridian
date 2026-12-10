// MERIDIAN Mobility — Pure Calculation Engine (ICE, Flex, EV, Hybrid/PHEV, Moto, Truck, Comparator)
import { parsePositive, parseNonNegative, roundSmart } from '../../core/utils.js';
import { L, getLocale } from '../../core/i18n.js';

export const VEHICLE_CATEGORIES = [
  { id: 'ice', label: 'Carro a Combustão', mode: 'combustion' },
  { id: 'flex', label: 'Carro Flex (Gasolina × Etanol)', mode: 'flex' },
  { id: 'hybrid', label: 'Carro Híbrido (HEV)', mode: 'hybrid' },
  { id: 'phev', label: 'Carro Híbrido Plug-in (PHEV)', mode: 'hybrid' },
  { id: 'ev', label: 'Carro 100% Elétrico (EV)', mode: 'ev' },
  { id: 'moto', label: 'Motocicleta', mode: 'combustion' },
  { id: 'truck', label: 'Caminhão / Veículo Pesado', mode: 'truck' },
  { id: 'van', label: 'Utilitário / Van', mode: 'combustion' },
  { id: 'custom', label: 'Personalizado', mode: 'combustion' }
];

const VEHICLE_CATEGORY_I18N = {
  ice: { 'en-US': 'Combustion Car (ICE)', 'es-ES': 'Coche de Combustión (ICE)' },
  flex: { 'en-US': 'Flex-Fuel Car (Gasoline × Ethanol)', 'es-ES': 'Coche Flex (Gasolina × Etanol)' },
  hybrid: { 'en-US': 'Hybrid Car (HEV)', 'es-ES': 'Coche Híbrido (HEV)' },
  phev: { 'en-US': 'Plug-in Hybrid Car (PHEV)', 'es-ES': 'Coche Híbrido Enchufable (PHEV)' },
  ev: { 'en-US': '100% Electric Car (EV)', 'es-ES': 'Coche 100% Eléctrico (EV)' },
  moto: { 'en-US': 'Motorcycle', 'es-ES': 'Motocicleta' },
  truck: { 'en-US': 'Truck / Heavy Vehicle', 'es-ES': 'Camión / Vehículo Pesado' },
  van: { 'en-US': 'Utility Vehicle / Van', 'es-ES': 'Furgoneta / Utilitario' },
  custom: { 'en-US': 'Custom', 'es-ES': 'Personalizado' }
};

export function getVehicleCategoryLabel(cat, locale = null) {
  const loc = locale || getLocale();
  const id = typeof cat === 'string' ? cat : cat?.id;
  if (loc !== 'pt-BR' && id && VEHICLE_CATEGORY_I18N[id]?.[loc]) {
    return VEHICLE_CATEGORY_I18N[id][loc];
  }
  if (typeof cat === 'object' && cat?.label) return cat.label;
  const found = VEHICLE_CATEGORIES.find((c) => c.id === id);
  return found ? found.label : String(id || '');
}

// 1. Combustão (Carro, Moto, Van, Personalizado)
export function calcCombustionTrip({
  distanceKm,
  consumptionKmL,
  fuelPrice,
  tankLiters = 50,
  occupants = 1,
  tolls = 0,
  parking = 0,
  extras = 0
}) {
  const dist = parsePositive(distanceKm, L('Distância (km)', 'Distance (km)', 'Distancia (km)'));
  const kmL = parsePositive(consumptionKmL, L('Consumo (km/L)', 'Fuel economy (km/L)', 'Consumo (km/L)'));
  const price = parsePositive(fuelPrice, L('Preço por litro', 'Price per liter', 'Precio por litro'));
  const tank = parsePositive(tankLiters, L('Capacidade do tanque (L)', 'Tank capacity (L)', 'Capacidad del depósito (L)'));
  const occ = parsePositive(occupants, L('Ocupantes', 'Occupants', 'Ocupantes'));
  const add =
    parseNonNegative(tolls, L('Pedágios', 'Tolls', 'Peajes')) +
    parseNonNegative(parking, L('Estacionamento', 'Parking', 'Aparcamiento')) +
    parseNonNegative(extras, L('Outras despesas', 'Other expenses', 'Otros gastos'));

  const litersNeeded = dist / kmL;
  const fuelCost = litersNeeded * price;
  const totalCost = fuelCost + add;
  const costPerKm = totalCost / dist;
  const costPerPerson = totalCost / occ;
  const rangeKm = tank * kmL;
  const tankPctUsed = (litersNeeded / tank) * 100;

  return {
    litersNeeded: roundSmart(litersNeeded, 2),
    fuelCost: roundSmart(fuelCost, 2),
    totalCost: roundSmart(totalCost, 2),
    costPerKm: roundSmart(costPerKm, 3),
    costPerPerson: roundSmart(costPerPerson, 2),
    rangeKm: roundSmart(rangeKm, 1),
    tankPctUsed: roundSmart(tankPctUsed, 1)
  };
}

// 2. Flex (Gasolina vs Etanol baseado nos dados reais informados)
export function calcFlexComparison({ distanceKm, gasKmL, gasPrice, ethKmL, ethPrice }) {
  const gas = calcCombustionTrip({ distanceKm, consumptionKmL: gasKmL, fuelPrice: gasPrice });
  const eth = calcCombustionTrip({ distanceKm, consumptionKmL: ethKmL, fuelPrice: ethPrice });
  const savings = Math.abs(gas.fuelCost - eth.fuelCost);
  const cheaper = eth.fuelCost < gas.fuelCost ? 'ethanol' : gas.fuelCost < eth.fuelCost ? 'gasoline' : 'tie';
  const ratioPct = roundSmart((eth.fuelCost / gas.fuelCost) * 100, 1);
  return { gas, eth, cheaper, savings: roundSmart(savings, 2), ratioPct };
}

// 3. Veículo Elétrico (distingue energia da bateria, energia da tomada e perdas de carregamento)
export function calcElectricTrip({
  distanceKm,
  kwhPer100Km,
  batteryKwh,
  socStartPct = 80,
  socTargetPct = 20,
  kwhPrice,
  chargerEfficiencyPct = 90,
  chargerPowerKw = 7.4,
  occupants = 1,
  tolls = 0,
  parking = 0,
  extras = 0
}) {
  const dist = parsePositive(distanceKm, L('Distância (km)', 'Distance (km)', 'Distancia (km)'));
  const cons = parsePositive(kwhPer100Km, L('Consumo (kWh/100 km)', 'Consumption (kWh/100 km)', 'Consumo (kWh/100 km)'));
  const bat = parsePositive(batteryKwh, L('Capacidade da bateria (kWh)', 'Battery capacity (kWh)', 'Capacidad de la batería (kWh)'));
  const sStart = parseNonNegative(socStartPct, L('Carga inicial (%)', 'Initial charge (%)', 'Carga inicial (%)'));
  const sTarget = parseNonNegative(socTargetPct, L('Carga desejada (%)', 'Target arrival charge (%)', 'Carga deseada (%)'));
  if (sStart > 100 || sTarget > 100) {
    throw new Error(L(
      'Percentuais de bateria devem estar entre 0% e 100%.',
      'Battery percentages must be between 0% and 100%.',
      'Los porcentajes de batería deben estar entre 0% y 100%.'
    ));
  }
  const price = parseNonNegative(kwhPrice, L('Preço do kWh', 'Price per kWh', 'Precio del kWh'));
  const eff = parsePositive(chargerEfficiencyPct, L('Eficiência de carregamento (%)', 'Charging efficiency (%)', 'Eficiencia de carga (%)')) / 100;
  if (eff > 1) {
    throw new Error(L(
      'Eficiência de carregamento não pode exceder 100%.',
      'Charging efficiency cannot exceed 100%.',
      'La eficiencia de carga no puede superar el 100%.'
    ));
  }
  const pwrKw = parsePositive(chargerPowerKw, L('Potência do carregador (kW)', 'Charger power (kW)', 'Potencia del cargador (kW)'));
  const occ = parsePositive(occupants, L('Ocupantes', 'Occupants', 'Ocupantes'));
  const add =
    parseNonNegative(tolls, L('Pedágios', 'Tolls', 'Peajes')) +
    parseNonNegative(parking, L('Estacionamento', 'Parking', 'Aparcamiento')) +
    parseNonNegative(extras, L('Outras despesas', 'Other expenses', 'Otros gastos'));

  const batteryEnergyKwh = (dist / 100) * cons;
  const batteryEnergyWh = batteryEnergyKwh * 1000;
  const gridEnergyKwh = batteryEnergyKwh / eff;
  const chargingLossKwh = gridEnergyKwh - batteryEnergyKwh;
  const energyCost = gridEnergyKwh * price;
  const totalCost = energyCost + add;
  const rangeFullKm = (bat / cons) * 100;
  const socUsedPct = (batteryEnergyKwh / bat) * 100;
  const socEndPct = sStart - socUsedPct;
  const rechargeHours = gridEnergyKwh / pwrKw;

  return {
    batteryEnergyKwh: roundSmart(batteryEnergyKwh, 2),
    batteryEnergyWh: roundSmart(batteryEnergyWh, 0),
    gridEnergyKwh: roundSmart(gridEnergyKwh, 2),
    chargingLossKwh: roundSmart(chargingLossKwh, 2),
    energyCost: roundSmart(energyCost, 2),
    totalCost: roundSmart(totalCost, 2),
    costPerKm: roundSmart(totalCost / dist, 3),
    costPerPerson: roundSmart(totalCost / occ, 2),
    rangeFullKm: roundSmart(rangeFullKm, 1),
    socUsedPct: roundSmart(socUsedPct, 1),
    socEndPct: roundSmart(socEndPct, 1),
    needsMidCharge: socEndPct < sTarget,
    rechargeHours: roundSmart(rechargeHours, 2)
  };
}

// 4. Híbrido / Plug-in (separa parcela elétrica e combustão)
export function calcHybridTrip({
  distanceKm,
  electricSharePct = 50,
  kwhPer100Km,
  kwhPrice,
  consumptionKmL,
  fuelPrice,
  chargerEfficiencyPct = 90,
  occupants = 1,
  tolls = 0,
  extras = 0
}) {
  const dist = parsePositive(distanceKm, L('Distância (km)', 'Distance (km)', 'Distancia (km)'));
  const elecPct = parseNonNegative(electricSharePct, L('Percentual elétrico (%)', 'Electric share (%)', 'Porcentaje eléctrico (%)'));
  if (elecPct > 100) {
    throw new Error(L(
      'Percentual elétrico deve estar entre 0% e 100%.',
      'Electric share must be between 0% and 100%.',
      'El porcentaje eléctrico debe estar entre 0% y 100%.'
    ));
  }
  const distElec = dist * (elecPct / 100);
  const distIce = dist - distElec;

  const kwhCons = parsePositive(kwhPer100Km, L('Consumo elétrico (kWh/100 km)', 'Electric consumption (kWh/100 km)', 'Consumo eléctrico (kWh/100 km)'));
  const kwhP = parseNonNegative(kwhPrice, L('Preço do kWh', 'Price per kWh', 'Precio del kWh'));
  const kmL = parsePositive(consumptionKmL, L('Consumo a combustão (km/L)', 'Combustion fuel economy (km/L)', 'Consumo de combustión (km/L)'));
  const fuelP = parseNonNegative(fuelPrice, L('Preço do combustível', 'Fuel price', 'Precio del combustible'));
  const eff = parsePositive(chargerEfficiencyPct, L('Eficiência (%)', 'Efficiency (%)', 'Eficiencia (%)')) / 100;
  const occ = parsePositive(occupants, L('Ocupantes', 'Occupants', 'Ocupantes'));
  const add =
    parseNonNegative(tolls, L('Pedágios', 'Tolls', 'Peajes')) +
    parseNonNegative(extras, L('Extras', 'Extras', 'Extras'));

  const gridKwh = distElec > 0 ? ((distElec / 100) * kwhCons) / eff : 0;
  const liters = distIce > 0 ? distIce / kmL : 0;
  const electricCost = gridKwh * kwhP;
  const fuelCost = liters * fuelP;
  const totalCost = electricCost + fuelCost + add;

  return {
    distElec: roundSmart(distElec, 1),
    distIce: roundSmart(distIce, 1),
    gridKwh: roundSmart(gridKwh, 2),
    liters: roundSmart(liters, 2),
    electricCost: roundSmart(electricCost, 2),
    fuelCost: roundSmart(fuelCost, 2),
    totalCost: roundSmart(totalCost, 2),
    costPerKm: roundSmart(totalCost / dist, 3),
    costPerPerson: roundSmart(totalCost / occ, 2)
  };
}

// 5. Caminhão / Veículo Pesado (custo por tonelada e tonelada-quilômetro)
export function calcTruckTrip({
  distanceKm,
  consumptionKmL,
  dieselPrice,
  cargoTons = 10,
  tolls = 0,
  extras = 0
}) {
  const base = calcCombustionTrip({
    distanceKm,
    consumptionKmL,
    fuelPrice: dieselPrice,
    tankLiters: 400,
    occupants: 1,
    tolls,
    extras
  });
  const tons = parsePositive(cargoTons, L('Carga transportada (t)', 'Cargo load (t)', 'Carga transportada (t)'));
  const dist = parsePositive(distanceKm, L('Distância (km)', 'Distance (km)', 'Distancia (km)'));
  return {
    ...base,
    cargoTons: tons,
    costPerTon: roundSmart(base.totalCost / tons, 2),
    costPerTonKm: roundSmart(base.totalCost / (tons * dist), 4)
  };
}

// 6. Comparador de Cenários
export function compareMobilityScenarios(scenarioA, scenarioB) {
  const diff = roundSmart(Math.abs(scenarioA.totalCost - scenarioB.totalCost), 2);
  const cheaper = scenarioA.totalCost < scenarioB.totalCost ? 'A' : scenarioB.totalCost < scenarioA.totalCost ? 'B' : 'tie';
  const maxCost = Math.max(scenarioA.totalCost, scenarioB.totalCost);
  const savingsPct = maxCost > 0 ? roundSmart((diff / maxCost) * 100, 1) : 0;
  return { scenarioA, scenarioB, cheaper, diff, savingsPct };
}
