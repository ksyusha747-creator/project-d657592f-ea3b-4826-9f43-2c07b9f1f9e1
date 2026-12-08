import { describe, expect, it } from "vitest";

import { BOUQUET_COUNTS, PACKS, ROSE_TYPES, bouquetTotal, pricePerRose } from "@/lib/bouquet-price";

describe("Bouquet calculator prices", () => {
  it("charges 250 ₽ per classic rose and 320 ₽ per peony rose", () => {
    expect(pricePerRose("classic")).toBe(250);
    expect(pricePerRose("peony")).toBe(320);
  });

  it("offers the rose types and counts the studio sells", () => {
    expect(ROSE_TYPES.map((r) => [r.key, r.price])).toEqual([
      ["classic", 250],
      ["peony", 320],
    ]);
    expect(BOUQUET_COUNTS).toEqual([15, 25, 51]);
    expect(PACKS.map((p) => [p.key, p.price])).toEqual([
      ["kraft", 300],
      ["ribbon", 150],
      ["box", 1500],
    ]);
  });

  it("adds the packaging price on top of the roses", () => {
    expect(bouquetTotal({ rose: "classic", count: 25, pack: "kraft" })).toBe(6550);
    expect(bouquetTotal({ rose: "peony", count: 25, pack: "ribbon" })).toBe(8150);
    expect(bouquetTotal({ rose: "peony", count: 51, pack: "box" })).toBe(17820);
  });

  it("keeps the greeting card free", () => {
    expect(bouquetTotal({ rose: "classic", count: 15, pack: "kraft", withCard: true })).toBe(4050);
    expect(bouquetTotal({ rose: "classic", count: 15, pack: "kraft", withCard: false })).toBe(4050);
  });
});
