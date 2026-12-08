import { useMemo, useState, type FormEvent } from "react";
import { Clock3, MapPin, MessageCircleMore, Phone, Send } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PACKS, ROSE_TYPES, type PackKey, type RoseKey } from "@/lib/bouquet-price";
import { formatOrderMessage, formatRoseCount, formatRub } from "@/lib/order";
import { STUDIO } from "@/lib/studio";

export type DeliveryMethod = "telegram" | "max" | "phone";

type BouquetOrderDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rose: RoseKey;
  count: number;
  pack: PackKey;
  withCard: boolean;
  cardText: string;
  total: number;
};

const methods = [
  { key: "telegram" as const, label: "Telegram", note: "Готовый текст", icon: Send },
  { key: "max" as const, label: "MAX", note: "Готовый текст", icon: MessageCircleMore },
  { key: "phone" as const, label: "По телефону", note: "Звонок студии", icon: Phone },
];

export function BouquetOrderDialog({
  open,
  onOpenChange,
  rose,
  count,
  pack,
  withCard,
  cardText,
  total,
}: BouquetOrderDialogProps) {
  const [method, setMethod] = useState<DeliveryMethod>("telegram");
  const [address, setAddress] = useState("");
  const [addressError, setAddressError] = useState(false);

  const roseLabel = ROSE_TYPES.find((item) => item.key === rose)?.label ?? rose;
  const packLabel = PACKS.find((item) => item.key === pack)?.label ?? pack;
  const message = useMemo(
    () => formatOrderMessage({ rose, count, pack, withCard, cardText, address }),
    [rose, count, pack, withCard, cardText, address],
  );

  const submitOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!address.trim()) {
      setAddressError(true);
      return;
    }

    if (method === "phone") {
      window.location.href = STUDIO.phoneHref;
      return;
    }

    const url = method === "telegram"
      ? `https://t.me/share/url?url=${encodeURIComponent(window.location.origin)}&text=${encodeURIComponent(message)}`
      : `https://max.ru/:share?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl gap-5 overflow-y-auto rounded-[1.75rem] border-border bg-card p-5 shadow-2xl sm:p-8">
        <DialogHeader className="pr-8 text-left">
          <DialogTitle className="font-serif text-3xl font-medium leading-tight">Проверьте заказ</DialogTitle>
          <DialogDescription>Укажите адрес и выберите, как связаться с флористом.</DialogDescription>
        </DialogHeader>

        <dl className="grid gap-3 rounded-2xl bg-background p-5 text-sm">
          <div className="flex items-start justify-between gap-5">
            <dt className="shrink-0 text-muted-foreground">Сорт роз</dt>
            <dd className="text-right font-medium">{roseLabel}</dd>
          </div>
          <div className="flex items-start justify-between gap-5">
            <dt className="shrink-0 text-muted-foreground">Количество</dt>
            <dd className="text-right font-medium">{formatRoseCount(count)}</dd>
          </div>
          <div className="flex items-start justify-between gap-5">
            <dt className="shrink-0 text-muted-foreground">Упаковка</dt>
            <dd className="text-right font-medium">{packLabel}</dd>
          </div>
          <div className="flex items-start justify-between gap-5">
            <dt className="shrink-0 text-muted-foreground">Открытка</dt>
            <dd className="max-w-[65%] whitespace-pre-wrap break-words text-right font-medium">
              {withCard ? (cardText.trim() ? `«${cardText.trim()}»` : "Текст не указан") : "Без открытки"}
            </dd>
          </div>
          <div className="mt-1 flex items-end justify-between gap-5 border-t border-border pt-4">
            <dt className="text-muted-foreground">Итого</dt>
            <dd className="font-serif text-3xl font-semibold">{formatRub(total)}</dd>
          </div>
        </dl>

        <form onSubmit={submitOrder} className="grid gap-5" noValidate>
          <div>
            <label htmlFor="delivery-address" className="mb-2 flex items-center gap-2 text-sm font-medium">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              Адрес доставки
            </label>
            <input
              id="delivery-address"
              value={address}
              onChange={(event) => {
                setAddress(event.target.value);
                setAddressError(false);
              }}
              placeholder="Город, улица, дом, квартира"
              autoComplete="street-address"
              aria-invalid={addressError}
              aria-describedby={addressError ? "delivery-address-error" : undefined}
              className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30"
            />
            {addressError && (
              <p id="delivery-address-error" role="alert" className="mt-2 text-sm text-destructive">
                Укажите адрес, чтобы флорист знал, куда привезти букет.
              </p>
            )}
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-medium">Способ отправки заявки</legend>
            <div className="grid grid-cols-3 gap-2">
              {methods.map((item) => {
                const Icon = item.icon;
                const selected = method === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setMethod(item.key)}
                    className={`flex min-w-0 flex-col items-center gap-1 rounded-2xl border px-2 py-3 text-center transition ${selected ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}
                  >
                    <Icon className="mb-1 h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-medium sm:text-sm">{item.label}</span>
                    <span className={`text-[10px] sm:text-xs ${selected ? "text-primary-foreground" : "text-muted-foreground"}`}>{item.note}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <button type="submit" className="w-full rounded-full bg-primary px-6 py-4 font-medium text-primary-foreground transition hover:-translate-y-0.5">
            {method === "telegram" ? "Продолжить в Telegram" : method === "max" ? "Продолжить в MAX" : "Позвонить в студию"}
          </button>
          <p className="-mt-2 flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-muted-foreground">
            <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {method === "phone"
              ? "Откроется звонок в студию. Назовите флористу состав заказа и адрес."
              : "Откроется мессенджер с готовым текстом. Выберите чат студии и отправьте сообщение."}
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
