export interface Holiday {
  name: string;
  date: Date;
}

const ymd = (year: number, monthIndex: number, day: number) => new Date(year, monthIndex, day);

/** Western (Gregorian) Easter Sunday. */
export function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return ymd(year, month - 1, day);
}

const addDays = (date: Date, days: number) =>
  ymd(date.getFullYear(), date.getMonth(), date.getDate() + days);

/** First Sunday of Advent: Sunday nearest to 30 November. */
function firstAdvent(year: number): Date {
  const nov30 = ymd(year, 10, 30);
  const dow = nov30.getDay();
  const delta = dow <= 3 ? -dow : 7 - dow;
  return addDays(nov30, delta);
}

/** Major Western Christian holidays for a calendar year. */
export function holidaysForYear(year: number): Holiday[] {
  const easter = easterSunday(year);
  return [
    { name: 'Epiphany', date: ymd(year, 0, 6) },
    { name: 'Ash Wednesday', date: addDays(easter, -46) },
    { name: 'Palm Sunday', date: addDays(easter, -7) },
    { name: 'Good Friday', date: addDays(easter, -2) },
    { name: 'Easter Sunday', date: easter },
    { name: 'Ascension', date: addDays(easter, 39) },
    { name: 'Pentecost', date: addDays(easter, 49) },
    { name: 'Reformation Day', date: ymd(year, 9, 31) },
    { name: 'All Saints’ Day', date: ymd(year, 10, 1) },
    { name: 'First Sunday of Advent', date: firstAdvent(year) },
    { name: 'Christmas Eve', date: ymd(year, 11, 24) },
    { name: 'Christmas Day', date: ymd(year, 11, 25) }
  ];
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** Lookup map for a year (and prior/next year edges for month grids). */
export function holidayMap(...years: number[]): Map<string, Holiday[]> {
  const map = new Map<string, Holiday[]>();
  for (const year of years) {
    for (const holiday of holidaysForYear(year)) {
      const key = dayKey(holiday.date);
      const list = map.get(key);
      if (list) list.push(holiday);
      else map.set(key, [holiday]);
    }
  }
  return map;
}

export function holidaysOn(map: Map<string, Holiday[]>, date: Date): Holiday[] {
  return map.get(dayKey(date)) ?? [];
}
