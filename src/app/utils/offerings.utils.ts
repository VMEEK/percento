import { SplitRow } from "../interfaces/split-row";
import { SplitRule } from "../interfaces/split-rule";
import {DatedEntry} from "../interfaces/dated-entry";


export const WEEKDAY = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
} as const;

export type WeekdayNumber = (typeof WEEKDAY)[keyof typeof WEEKDAY];

export function sumEntries(entries: DatedEntry[]): number {
  return entries.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
}

export function calculateSplit(
  total: number,
  rules: SplitRule[],
  step = 25,
  favorLocalChurch35 = true
): SplitRow[] {
  const rows: SplitRow[] = rules.map(rule => {
    const exactAmount = (total * rule.percent) / 100;
    
    const cleanExact = Math.round(exactAmount * 100) / 100;

    let netCash: number;
    if (cleanExact % step === 0) {
      netCash = cleanExact;
    } else if (favorLocalChurch35) {
      // Favor Local (true): round remittance DOWN so leftover coins stay with Local Church
      netCash = Math.floor(cleanExact / step) * step;
    } else {
      // Favor Remittance (false): round remittance UP to next 25 Frs
      netCash = Math.ceil(cleanExact / step) * step;
    }

    return {
      name: rule.name,
      percent: rule.percent,
      color: rule.color,
      exactAmount,
      netCash,
    };
  });

  // Give Local Church the exact remaining balance so all cash payouts equal `total`
  const nonLocalCash = rows
    .filter((_, index) => !rules[index].isLocal)
    .reduce((sum, row) => sum + row.netCash, 0);

  const localIndex = rules.findIndex(rule => rule.isLocal);
  if (localIndex !== -1) {
    rows[localIndex].netCash = total - nonLocalCash;
  }

  return rows;
}







// export function getDaysOfCurrentMonth(weekday: WeekdayNumber = WEEKDAY.Sunday): DatedEntry[] {
//   const now = new Date();
//   const year = now.getFullYear();
//   const monthIndex = now.getMonth();

//   const entries: DatedEntry[] = [];
//   const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
//   const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();

//   // Jump straight to the first matching weekday, then step by 7
//   let day = 1 + ((weekday - firstDayOfWeek + 7) % 7);
//   let position = 1;

//   while (day <= daysInMonth) {
//     const date = new Date(year, monthIndex, day);
//     const dateKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

//     entries.push({
//       position,
//       dateKey,
//       // Includes weekday + date -> e.g. "Tue, Dec 1" or "Sun, Dec 6"
//       label: date.toLocaleDateString('en-US', {
//         weekday: 'short',
//         month: 'short',
//         day: 'numeric',
//       }),
//       amount: 0,
//     });

//     day += 7;
//     position++;
//   }

//   return entries;
// }

export function getDaysOfMonth(
  weekday: WeekdayNumber,
  year?: number,
  month?: number,
  locale: string = 'en-US'
): DatedEntry[] {
  const now = new Date();
  const targetYear = year ?? now.getFullYear();
  const targetMonth = month ?? now.getMonth();

  const daysInMonth = new Date(targetYear, targetMonth + 1, 0).getDate();
  const firstDayWeekday = new Date(targetYear, targetMonth, 1).getDay();
  const offset = (weekday - firstDayWeekday + 7) % 7;

  const entries: DatedEntry[] = [];
  let position = 1;

  for (let day = 1 + offset; day <= daysInMonth; day += 7) {
    const date = new Date(targetYear, targetMonth, day);
    const dateKey = `${targetYear}-${String(targetMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const label = date.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
    entries.push({ position, dateKey, label, amount: 0 });
    position++;
  }

  return entries;
}


export function resetEntries(entries: DatedEntry[]): DatedEntry[] {
  return entries.map(item => ({ ...item, amount: 0 }));
}

export function updateEntryAmount(
  entries: DatedEntry[],
  dateKey: string,
  raw: string | number | null | undefined
): DatedEntry[] {
  const parsed = raw === '' || raw == null ? 0 : Number(raw);
  return entries.map(item =>
    item.dateKey === dateKey ? { ...item, amount: parsed } : item
  );
}



