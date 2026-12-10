// MERIDIAN World — Pure Timezone & 12h/24h Logic (Intl.DateTimeFormat + IANA + Conventional Names)
import {
  WORLD_REGIONS,
  WORLD_LOCATIONS,
  getRegionDisplayName,
  getCountryDisplayName,
  getCityDisplayName
} from '../../data/world-timezones.js';
import { getLocale, L } from '../../core/i18n.js';

// Abreviações convencionais conhecidas (padrão / verão quando aplicável)
const KNOWN_ABBREVIATIONS = {
  'America/Sao_Paulo': 'BRT',
  'America/Recife': 'BRT',
  'America/Manaus': 'AMT',
  'America/Rio_Branco': 'ACT',
  'America/Noronha': 'FNT',
  'America/Argentina/Buenos_Aires': 'ART',
  'America/Argentina/Cordoba': 'ART',
  'America/Argentina/Mendoza': 'ART',
  'America/Argentina/Salta': 'ART',
  'America/New_York': { std: 'EST', dst: 'EDT', stdOff: -300 },
  'America/Toronto': { std: 'EST', dst: 'EDT', stdOff: -300 },
  'America/Chicago': { std: 'CST', dst: 'CDT', stdOff: -360 },
  'America/Denver': { std: 'MST', dst: 'MDT', stdOff: -420 },
  'America/Edmonton': { std: 'MST', dst: 'MDT', stdOff: -420 },
  'America/Los_Angeles': { std: 'PST', dst: 'PDT', stdOff: -480 },
  'America/Vancouver': { std: 'PST', dst: 'PDT', stdOff: -480 },
  'America/Halifax': { std: 'AST', dst: 'ADT', stdOff: -240 },
  'Pacific/Honolulu': 'HST',
  'Europe/London': { std: 'GMT', dst: 'BST', stdOff: 0 },
  'Europe/Lisbon': { std: 'WET', dst: 'WEST', stdOff: 0 },
  'Atlantic/Madeira': { std: 'WET', dst: 'WEST', stdOff: 0 },
  'Atlantic/Azores': { std: 'AZOT', dst: 'AZOST', stdOff: -60 },
  'Europe/Berlin': { std: 'CET', dst: 'CEST', stdOff: 60 },
  'Europe/Paris': { std: 'CET', dst: 'CEST', stdOff: 60 },
  'Europe/Madrid': { std: 'CET', dst: 'CEST', stdOff: 60 },
  'Europe/Rome': { std: 'CET', dst: 'CEST', stdOff: 60 },
  'Asia/Tokyo': 'JST',
  'Asia/Seoul': 'KST',
  'Asia/Shanghai': 'CST',
  'Asia/Singapore': 'SGT',
  'Asia/Dubai': 'GST',
  'Asia/Kolkata': 'IST',
  'Australia/Sydney': { std: 'AEST', dst: 'AEDT', stdOff: 600 },
  'Australia/Melbourne': { std: 'AEST', dst: 'AEDT', stdOff: 600 },
  'Australia/Brisbane': 'AEST',
  'Australia/Adelaide': { std: 'ACST', dst: 'ACDT', stdOff: 570 },
  'Australia/Perth': 'AWST',
  'Africa/Johannesburg': 'SAST'
};

export function getTimezoneNaming(timeZone, date = new Date(), offsetMin = null, locale = getLocale()) {
  const off = offsetMin !== null ? offsetMin : getOffsetMinutes(timeZone, date);
  let conventionalName = null;
  try {
    const parts = new Intl.DateTimeFormat(locale, {
      timeZone,
      timeZoneName: 'long'
    }).formatToParts(date);
    const rawName = parts.find((p) => p.type === 'timeZoneName')?.value || '';
    // Nunca aceitar um deslocamento bruto GMT±XX ou o próprio IANA como nome convencional
    if (rawName && !/^GMT[+-]?\d/i.test(rawName) && rawName !== timeZone && !rawName.includes('/')) {
      conventionalName = rawName;
    }
  } catch {
    conventionalName = null;
  }

  let abbreviation = null;
  const known = KNOWN_ABBREVIATIONS[timeZone];
  if (typeof known === 'string') {
    abbreviation = known;
  } else if (known && typeof known === 'object') {
    abbreviation = off !== known.stdOff ? known.dst : known.std;
  } else {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        timeZoneName: 'short'
      }).formatToParts(date);
      const shortVal = parts.find((p) => p.type === 'timeZoneName')?.value || '';
      if (shortVal && !/^GMT[+-]/i.test(shortVal)) abbreviation = shortVal;
    } catch {
      abbreviation = null;
    }
  }

  return { conventionalName, abbreviation };
}

export function getOffsetMinutes(timeZone, date = new Date()) {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  });
  const parts = Object.fromEntries(dtf.formatToParts(date).map((p) => [p.type, p.value]));
  const asUtc = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour),
    Number(parts.minute),
    Number(parts.second)
  );
  return Math.round((asUtc - date.getTime()) / 60000);
}

export function formatUtcOffset(offsetMinutes) {
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const abs = Math.abs(offsetMinutes);
  const h = String(Math.floor(abs / 60)).padStart(2, '0');
  const m = String(abs % 60).padStart(2, '0');
  return `UTC${sign}${h}:${m}`;
}

export function getZoneSnapshot(timeZone, refDate = new Date(), refTz = Intl.DateTimeFormat().resolvedOptions().timeZone, locale = getLocale()) {
  const offsetMin = getOffsetMinutes(timeZone, refDate);
  const refOffsetMin = getOffsetMinutes(refTz, refDate);
  const diffMin = offsetMin - refOffsetMin;

  const timeStr = new Intl.DateTimeFormat(locale, {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: locale === 'en-US'
  }).format(refDate);

  const dateStr = new Intl.DateTimeFormat(locale, {
    timeZone,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(refDate);

  const isoDay = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(refDate);
  const refIsoDay = new Intl.DateTimeFormat('en-CA', { timeZone: refTz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(refDate);

  let dayDiff = 0;
  if (isoDay > refIsoDay) dayDiff = 1;
  else if (isoDay < refIsoDay) dayDiff = -1;

  const { conventionalName, abbreviation } = getTimezoneNaming(timeZone, refDate, offsetMin, locale);

  return {
    timeZone,
    timeZoneName: conventionalName,
    abbreviation,
    timeStr,
    dateStr,
    offsetMin,
    utcLabel: formatUtcOffset(offsetMin),
    diffHours: Math.round((diffMin / 60) * 100) / 100,
    dayDiff
  };
}

// Organiza: Região -> País (alfabético) -> Fusos (UTC crescente) -> Cidades
export function buildWorldHierarchy(date = new Date(), refTz = Intl.DateTimeFormat().resolvedOptions().timeZone, locale = getLocale()) {
  return WORLD_REGIONS.map((region) => {
    const regionDisplay = getRegionDisplayName(region, locale);
    const inRegion = WORLD_LOCATIONS.filter((loc) => loc.region === region);
    const byCountry = new Map();
    for (const loc of inRegion) {
      if (!byCountry.has(loc.country)) byCountry.set(loc.country, []);
      const snap = getZoneSnapshot(loc.tz, date, refTz, locale);
      byCountry.get(loc.country).push({
        ...loc,
        ...snap,
        regionDisplay,
        countryDisplay: getCountryDisplayName(loc.country, locale),
        capitalDisplay: getCityDisplayName(loc.capital, locale),
        cityDisplay: getCityDisplayName(loc.city, locale)
      });
    }

    const countries = [...byCountry.entries()]
      .map(([country, items]) => {
        const countryDisplay = getCountryDisplayName(country, locale);
        items.sort((a, b) => a.offsetMin - b.offsetMin || a.cityDisplay.localeCompare(b.cityDisplay, locale));
        return { country, countryDisplay, items };
      })
      .sort((a, b) =>
        locale === 'pt-BR'
          ? a.country.localeCompare(b.country, 'pt-BR')
          : a.countryDisplay.localeCompare(b.countryDisplay, locale)
      );

    return { region, regionDisplay, countries };
  });
}

// Conversão de data/hora de uma cidade de origem para múltiplas cidades de destino
export function convertTimeBetweenZones({ dateISO, timeHM, fromTz, toTzs }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) {
    throw new Error(L('Data inválida (use AAAA-MM-DD).', 'Invalid date (use YYYY-MM-DD).', 'Fecha no válida (usa AAAA-MM-DD).'));
  }
  if (!/^\d{2}:\d{2}$/.test(timeHM)) {
    throw new Error(L('Horário inválido (use HH:MM).', 'Invalid time (use HH:MM).', 'Hora no válida (usa HH:MM).'));
  }
  const [y, m, d] = dateISO.split('-').map(Number);
  const [hh, mm] = timeHM.split(':').map(Number);
  if (hh < 0 || hh > 23 || mm < 0 || mm > 59) {
    throw new Error(L('Horário fora do intervalo 00:00–23:59.', 'Time out of range (00:00–23:59).', 'Hora fuera del intervalo 00:00–23:59.'));
  }

  // Aproximação iterativa (2 passos) para lidar corretamente com transições de horário de verão
  const naiveUtc = Date.UTC(y, m - 1, d, hh, mm, 0);
  let guess = new Date(naiveUtc - getOffsetMinutes(fromTz, new Date(naiveUtc)) * 60000);
  guess = new Date(naiveUtc - getOffsetMinutes(fromTz, guess) * 60000);

  return toTzs.map((tz) => getZoneSnapshot(tz, guess, fromTz));
}

// Conversor 12h <-> 24h
export function convert12To24(hour12, minute, period) {
  const h = Number(hour12);
  const m = Number(minute);
  if (!Number.isInteger(h) || h < 1 || h > 12) {
    throw new Error(L('Hora (12h) deve ser um inteiro entre 1 e 12.', 'Hour (12h) must be an integer between 1 and 12.', 'La hora (12h) debe ser un número entero entre 1 y 12.'));
  }
  if (!Number.isInteger(m) || m < 0 || m > 59) {
    throw new Error(L('Minutos devem ser um inteiro entre 0 e 59.', 'Minutes must be an integer between 0 and 59.', 'Los minutos deben ser un número entero entre 0 y 59.'));
  }
  const p = String(period).toUpperCase();
  if (p !== 'AM' && p !== 'PM') {
    throw new Error(L('Período deve ser AM ou PM.', 'Period must be AM or PM.', 'El periodo debe ser AM o PM.'));
  }

  let h24 = h % 12;
  if (p === 'PM') h24 += 12;
  return `${String(h24).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function convert24To12(hour24, minute) {
  const h = Number(hour24);
  const m = Number(minute);
  if (!Number.isInteger(h) || h < 0 || h > 23) {
    throw new Error(L('Hora (24h) deve ser um inteiro entre 0 e 23.', 'Hour (24h) must be an integer between 0 and 23.', 'La hora (24h) debe ser un número entero entre 0 y 23.'));
  }
  if (!Number.isInteger(m) || m < 0 || m > 59) {
    throw new Error(L('Minutos devem ser um inteiro entre 0 e 59.', 'Minutes must be an integer between 0 and 59.', 'Los minutos deben ser un número entero entre 0 y 59.'));
  }

  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`;
}
