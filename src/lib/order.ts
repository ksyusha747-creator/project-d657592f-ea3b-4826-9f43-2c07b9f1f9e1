import { PACKS, ROSE_TYPES, bouquetTotal, type PackKey, type RoseKey } from "@/lib/bouquet-price";

export type OrderDetails = {
  rose: RoseKey;
  count: number;
  pack: PackKey;
  withCard: boolean;
  cardText?: string;
  address: string;
};

export const formatRub = (value: number) => `${value.toLocaleString("ru-RU")} ₽`;

export function formatRoseCount(count: number): string {
  const mod100 = count % 100;
  const mod10 = count % 10;
  const word = mod100 >= 11 && mod100 <= 14 ? "роз" : mod10 === 1 ? "роза" : mod10 >= 2 && mod10 <= 4 ? "розы" : "роз";
  return `${count} ${word}`;
}

export function formatOrderMessage(order: OrderDetails): string {
  const roseLabel = ROSE_TYPES.find((item) => item.key === order.rose)?.label ?? order.rose;
  const packLabel = PACKS.find((item) => item.key === order.pack)?.label ?? order.pack;
  const cardText = order.cardText?.trim();
  const card = order.withCard ? (cardText ? `«${cardText}»` : "Добавить, текст не указан") : "Без открытки";
  const total = bouquetTotal(order);

  return [
    "Здравствуйте! Хочу заказать букет в «Мастерской Роз».",
    "",
    `Сорт: ${roseLabel}`,
    `Количество: ${formatRoseCount(order.count)}`,
    `Упаковка: ${packLabel}`,
    `Открытка: ${card}`,
    `Адрес доставки: ${order.address.trim()}`,
    `Итого: ${formatRub(total)}`,
  ].join("\n");
}
