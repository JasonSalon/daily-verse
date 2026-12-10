import { interpretationFor } from '@/data/interpretations';
import { VERSES } from '@/data/verses';

export const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getDailyVerseIndex(date: Date) {
  return hash(dateKey(date)) % VERSES.length;
}

export function getDailyVerse(date: Date) {
  return VERSES[getDailyVerseIndex(date)];
}

export function getDailyInterpretation(date: Date) {
  return interpretationFor(getDailyVerse(date));
}

export function dayOfYear(date: Date) {
  const start = new Date(date.getFullYear(), 0, 1);
  const mid = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((mid.getTime() - start.getTime()) / 864e5) + 1;
}

export function daysInYear(date: Date) {
  const y = date.getFullYear();
  return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 366 : 365;
}

/** Whole days from today until next January 1. */
export function daysUntilNewYear(date: Date) {
  const next = new Date(date.getFullYear() + 1, 0, 1);
  const mid = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((next.getTime() - mid.getTime()) / 864e5);
}