import { describe, expect, it } from "vitest";

import { formatOrderMessage, formatRoseCount } from "@/lib/order";

describe("Order confirmation", () => {
  it("includes the selected bouquet, card text, trimmed address and exact total", () => {
    const message = formatOrderMessage({
      rose: "classic",
      count: 25,
      pack: "kraft",
      withCard: true,
      cardText: "С днём рождения!",
      address: "  Москва, Тверская улица, 1  ",
    });

    expect(message).toContain("Сорт: Классические");
    expect(message).toContain("Количество: 25 роз");
    expect(message).toContain("Упаковка: Крафт");
    expect(message).toContain("Открытка: «С днём рождения!»");
    expect(message).toContain("Адрес доставки: Москва, Тверская улица, 1");
    expect(message).toContain("Итого: 6\u00a0550 ₽");
  });

  it("omits card text when the free card was not selected", () => {
    const message = formatOrderMessage({
      rose: "peony",
      count: 51,
      pack: "box",
      withCard: false,
      cardText: "Не должно попасть в заказ",
      address: "Москва, Арбат, 10",
    });

    expect(message).toContain("Открытка: Без открытки");
    expect(message).not.toContain("Не должно попасть в заказ");
    expect(message).toContain("Итого: 17\u00a0820 ₽");
  });

  it("uses natural Russian rose-count labels", () => {
    expect(formatRoseCount(15)).toBe("15 роз");
    expect(formatRoseCount(25)).toBe("25 роз");
    expect(formatRoseCount(51)).toBe("51 роза");
  });
});
