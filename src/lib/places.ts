/* ==================== Places ====================
   Finds the landmark a typed question is about. Ported verbatim. */

import type { TownKey } from "../data/town";

const PLACES: [TownKey, RegExp][] = [
  ["tml", /track ?my ?lang|language learn|anki/i],
  ["fidel", /fidel|visa|mastercard|amex|\bcards?\b/i],
  ["nimo", /nimo|lending|loan|resimac/i],
  ["smartcash", /smart ?cash|crypto/i],
  ["aws", /\baws\b|cloud|lambda|certif|stack|skills/i],
  ["indebted", /indebted|promise|settlement|payment|\bai\b|claude|\bgo\b|now|current/i],
];

export const placeFor = (text: string): TownKey | undefined =>
  PLACES.find(([, match]) => match.test(text))?.[0];
