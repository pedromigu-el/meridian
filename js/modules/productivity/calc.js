// MERIDIAN Productivity — Pure Date/Time Logic (Node-testable)
import { L } from '../../core/i18n.js';

export function parseISODate(str, fieldName = null) {
  const label = fieldName || L('Data', 'Date', 'Fecha');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(str ?? ''))) {
    throw new Error(L(
      `${label} inválida. Use o formato AAAA-MM-DD.`,
      `${label} is invalid. Use YYYY-MM-DD format.`,
      `${label} no es válida. Usa el formato AAAA-MM-DD.`
    ));
  }
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    throw new Error(L(
      `${label} inexistente no calendário.`,
      `${label} does not exist on the calendar.`,
      `${label} no existe en el calendario.`
    ));
  }
  return dt;
}

export function calcAge(birthISO, refISO) {
  const birth = parseISODate(birthISO, L('Data de nascimento', 'Birth date', 'Fecha de nacimiento'));
  const ref = refISO
    ? parseISODate(refISO, L('Data de referência', 'Reference date', 'Fecha de referencia'))
    : new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
  if (birth > ref) {
    throw new Error(L(
      'A data de nascimento não pode ser futura.',
      'Birth date cannot be in the future.',
      'La fecha de nacimiento no puede ser futura.'
    ));
  }

  let years = ref.getUTCFullYear() - birth.getUTCFullYear();
  let months = ref.getUTCMonth() - birth.getUTCMonth();
  let days = ref.getUTCDate() - birth.getUTCDate();

  if (days < 0) {
    months--;
    const prevMonthLastDay = new Date(Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth(), 0)).getUTCDate();
    days += prevMonthLastDay;
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  const totalDays = Math.round((ref - birth) / 86400000);
  return { years, months, days, totalDays };
}

export function calcDateDiff(startISO, endISO) {
  const d1 = parseISODate(startISO, L('Data inicial', 'Start date', 'Fecha inicial'));
  const d2 = parseISODate(endISO, L('Data final', 'End date', 'Fecha final'));
  const diffDays = Math.round(Math.abs(d2 - d1) / 86400000);
  const weeks = Math.floor(diffDays / 7);
  const remDays = diffDays % 7;
  return { diffDays, weeks, remDays };
}

export function shiftDateDays(baseISO, daysDelta) {
  const base = parseISODate(baseISO, L('Data base', 'Base date', 'Fecha base'));
  const delta = Number(daysDelta);
  if (!Number.isInteger(delta)) {
    throw new Error(L(
      'Número de dias deve ser um inteiro.',
      'Number of days must be an integer.',
      'El número de días debe ser un número entero.'
    ));
  }
  const result = new Date(base.getTime() + delta * 86400000);
  return result.toISOString().slice(0, 10);
}

export function calcEventCountdown(targetISO, nowDate = new Date()) {
  const target = new Date(targetISO);
  if (Number.isNaN(target.getTime())) {
    throw new Error(L(
      'Data/hora do evento inválida.',
      'Invalid event date/time.',
      'Fecha y hora del evento no válidas.'
    ));
  }
  const diffMs = target.getTime() - nowDate.getTime();
  const isPast = diffMs <= 0;
  const absSec = Math.floor(Math.abs(diffMs) / 1000);
  const days = Math.floor(absSec / 86400);
  const hours = Math.floor((absSec % 86400) / 3600);
  const minutes = Math.floor((absSec % 3600) / 60);
  const seconds = absSec % 60;
  return { isPast, days, hours, minutes, seconds };
}
