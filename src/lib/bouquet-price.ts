/**
 * Pricing rules for the "Соберите свой букет" calculator.
 * Kept out of the route so the numbers can be asserted directly in tests.
 */

export const ROSE_TYPES = [
  { key: "classic", label: "Классические", price: 250 },
  { key: "peony", label: "Пионовидные", price: 320 },
] as const;

export type RoseKey = (typeof ROSE_TYPES)[number]["key"];

export const BOUQUET_COUNTS = [15, 25, 51];

export const PACKS = [
  { key: "kraft", label: "Крафт", price: 300 },
  { key: "ribbon", label: "Лента", price: 150 },
  { key: "box", label: "Шляпная коробка", price: 1500 },
] as const;

export type PackKey = (typeof PACKS)[number]["key"];

/** A greeting card is a free extra: it never changes the total. */
export const GREETING_CARD_PRICE = 0;

export function pricePerRose(rose: RoseKey): number {
  return ROSE_TYPES.find((r) => r.key === rose)?.price ?? 0;
}

export function bouquetTotal({
  rose,
  count,
  pack,
  withCard = false,
}: {
  rose: RoseKey;
  count: number;
  pack: PackKey;
  withCard?: boolean;
}): number {
  const packPrice = PACKS.find((p) => p.key === pack)?.price ?? 0;
  return count * pricePerRose(rose) + packPrice + (withCard ? GREETING_CARD_PRICE : 0);
}
