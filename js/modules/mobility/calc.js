// MERIDIAN Mobility — Pure Calculation Engine (ICE, Flex, EV, Hybrid/PHEV, Moto, Truck, Comparator)
import { parsePositive, parseNonNegative, roundSmart } from '../../core/utils.js';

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
  const dist = parsePositive(distanceKm, 'Distância (km)');
  const kmL = parsePositive(consumptionKmL, 'Consumo (km/L)');
  const price = parsePositive(fuelPrice, 'Preço por litro');
  const tank = parsePositive(tankLiters, 'Capacidade do tanque (L)');
  const occ = parsePositive(occupants, 'Ocupantes');
  const add = parseNonNegative(tolls, 'Pedágios') + parseNonNegative(parking, 'Estacionamento') + parseNonNegative(extras, 'Outras despesas');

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
  const dist = parsePositive(distanceKm, 'Distância (km)');
  const cons = parsePositive(kwhPer100Km, 'Consumo (kWh/100 km)');
  const bat = parsePositive(batteryKwh, 'Capacidade da bateria (kWh)');
  const sStart = parseNonNegative(socStartPct, 'Carga inicial (%)');
  const sTarget = parseNonNegative(socTargetPct, 'Carga desejada (%)');
  if (sStart > 100 || sTarget > 100) throw new Error('Percentuais de bateria devem estar entre 0% e 100%.');
  const price = parseNonNegative(kwhPrice, 'Preço do kWh');
  const eff = parsePositive(chargerEfficiencyPct, 'Eficiência de carregamento (%)') / 100;
  if (eff > 1) throw new Error('Eficiência de carregamento não pode exceder 100%.');
  const pwrKw = parsePositive(chargerPowerKw, 'Potência do carregador (kW)');
  const occ = parsePositive(occupants, 'Ocupantes');
  const add = parseNonNegative(tolls, 'Pedágios') + parseNonNegative(parking, 'Estacionamento') + parseNonNegative(extras, 'Outras despesas');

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
  const dist = parsePositive(distanceKm, 'Distância (km)');
  const elecPct = parseNonNegative(electricSharePct, 'Percentual elétrico (%)');
  if (elecPct > 100) throw new Error('Percentual elétrico deve estar entre 0% e 100%.');
  const distElec = dist * (elecPct / 100);
  const distIce = dist - distElec;

  const kwhCons = parsePositive(kwhPer100Km, 'Consumo elétrico (kWh/100 km)');
  const kwhP = parseNonNegative(kwhPrice, 'Preço do kWh');
  const kmL = parsePositive(consumptionKmL, 'Consumo a combustão (km/L)');
  const fuelP = parseNonNegative(fuelPrice, 'Preço do combustível');
  const eff = parsePositive(chargerEfficiencyPct, 'Eficiência (%)') / 100;
  const occ = parsePositive(occupants, 'Ocupantes');
  const add = parseNonNegative(tolls, 'Pedágios') + parseNonNegative(extras, 'Extras');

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
  const tons = parsePositive(cargoTons, 'Carga transportada (t)');
  const dist = parsePositive(distanceKm, 'Distância (km)');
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
