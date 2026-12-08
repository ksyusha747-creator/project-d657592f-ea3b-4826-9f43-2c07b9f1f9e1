import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock3, MapPin, Phone } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import heroBouquet from "@/assets/hero_bouquet_hd.jpg.asset.json";
import hero512 from "@/assets/hero_bouquet_512.webp.asset.json";
import hero896 from "@/assets/hero_bouquet_896.webp.asset.json";
import blushPeony from "@/assets/bouquet_peony_blush.jpg.asset.json";
import blush360 from "@/assets/bouquet_peony_blush_360.webp.asset.json";
import blush512 from "@/assets/bouquet_peony_blush_512.webp.asset.json";
import redClassic from "@/assets/bouquet_red_classic.jpg.asset.json";
import red360 from "@/assets/bouquet_red_classic_360.webp.asset.json";
import red509 from "@/assets/bouquet_red_classic_509.webp.asset.json";
import powderPeony from "@/assets/bouquet_powder_peony.jpg.asset.json";
import powder360 from "@/assets/bouquet_powder_peony_360.webp.asset.json";
import powder510 from "@/assets/bouquet_powder_peony_510.webp.asset.json";
import { BouquetOrderDialog } from "@/components/bouquet-order-dialog";
import { OptimizedImage, type ImageSource } from "@/components/optimized-image";
import { BOUQUET_COUNTS, PACKS, ROSE_TYPES, bouquetTotal, type PackKey, type RoseKey } from "@/lib/bouquet-price";
import { STUDIO } from "@/lib/studio";

type Filter = "all" | "peony" | "classic";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { filter?: Filter } => {
    const f = search["filter"];
    return f === "peony" || f === "classic" ? { filter: f } : {};
  },
  head: () => ({
    meta: [
      { title: "Мастерская Роз — свежие розы с доставкой за 60 минут" },
      { name: "description", content: "Авторские букеты из роз: пионовидные и классические. Доставка за 60 минут." },
      { property: "og:title", content: "Мастерская Роз — свежие розы с доставкой за 60 минут" },
      { property: "og:description", content: "Авторские букеты из роз: пионовидные и классические. Доставка за 60 минут." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

type Bouquet = {
  id: number;
  name: string;
  type: "peony" | "classic";
  desc: string;
  price: number;
  photo: { url: string };
  alt: string;
  focus: string;
  zoom: number;
  natural: readonly [number, number];
  webp: ImageSource[];
};

/** The hero photo is shown at 250px wide on phones and 430px on desktop. */
const HERO_SIZES = "(max-width: 767px) 250px, 430px";
const HERO_WEBP: ImageSource[] = [
  { url: hero512.url, width: 512 },
  { url: hero896.url, width: 896 },
];

/** Catalog cards: full width on phones, half width on tablets, a third on desktop. */
const CATALOG_SIZES = "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 380px";

const bouquets: Bouquet[] = [
  {
    id: 1, name: "Утренний сад", type: "peony", desc: "Пионовидные розы Остина в нежно-розовых тонах", price: 7900,
    photo: blushPeony, alt: "Флорист держит букет нежно-розовых пионовидных роз с эвкалиптом в молочно-белой упаковке", focus: "46% 50%", zoom: 1,
    natural: [1024, 1024] as const,
    webp: [{ url: blush360.url, width: 360 }, { url: blush512.url, width: 512 }],
  },
  {
    id: 2, name: "Вечная классика", type: "classic", desc: "Голландские красные розы Эксплорер, 25 стеблей", price: 6500,
    photo: redClassic, alt: "Букет классических красных роз в крафтовой упаковке с бордовой лентой", focus: "50% 48%", zoom: 1.15,
    natural: [509, 1024] as const,
    webp: [{ url: red360.url, width: 360 }, { url: red509.url, width: 509 }],
  },
  {
    id: 3, name: "Шёпот пудры", type: "peony", desc: "Кремовые и пудровые пионовидные розы с эвкалиптом", price: 9400,
    photo: powderPeony, alt: "Букет кремовых и пудровых пионовидных роз с эвкалиптом в белой полупрозрачной бумаге", focus: "50% 59%", zoom: 1,
    natural: [510, 1024] as const,
    webp: [{ url: powder360.url, width: 360 }, { url: powder510.url, width: 510 }],
  },
];

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "Все" },
  { key: "peony", label: "Пионовидные" },
  { key: "classic", label: "Классика" },
];

const rub = (n: number) => n.toLocaleString("ru-RU") + " ₽";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  useReveal();
  const { filter = "all" } = Route.useSearch();
  const shown = useMemo(() => bouquets.filter((b) => filter === "all" || b.type === filter), [filter]);
  const [rose, setRose] = useState<RoseKey>("classic");
  const [count, setCount] = useState(25);
  const [pack, setPack] = useState<PackKey>("kraft");
  const [cardOpen, setCardOpen] = useState(false);
  const [cardText, setCardText] = useState("");
  const [orderOpen, setOrderOpen] = useState(false);
  const total = bouquetTotal({ rose, count, pack, withCard: cardOpen });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-serif text-2xl font-semibold tracking-tight">Мастерская Роз</a>
          <nav className="hidden gap-8 text-sm text-muted-foreground sm:flex">
            <a href="#catalog" className="hover:text-foreground">Каталог</a>
            <a href="#calc" className="hover:text-foreground">Калькулятор</a>
            <a href="#contacts" className="hover:text-foreground">Контакты</a>
          </nav>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-2 md:gap-10 md:py-28">
          <div className="animate-rise">
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-accent">Бутик-студия · Москва</p>
            <h1 className="font-serif text-5xl leading-[1.05] font-medium md:text-7xl">
              Свежие розы с доставкой <em className="text-primary">за 60 минут</em>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Собираем букеты вручную из роз, срезанных этим утром. Бережно упакуем и привезём к нужному часу.
            </p>
            <a href="#catalog" className="mt-9 inline-flex rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:shadow-xl">
              Подобрать букет
            </a>
          </div>
          <div className="relative mx-auto w-full max-w-[17rem] animate-rise [animation-delay:.2s] md:max-w-md">
            <div className="absolute -right-5 -bottom-5 -z-10 h-40 w-40 rounded-[2.5rem] bg-secondary/70" aria-hidden="true" />
            <div className="absolute -left-4 -top-4 -z-10 h-24 w-24 rounded-full bg-blush/70 blur-xl" aria-hidden="true" />
            <figure className="relative aspect-square rounded-[2.5rem] bg-card p-3 ring-1 ring-white/80 shadow-bouquet">
              <div className="absolute inset-3 overflow-hidden rounded-[2rem] ring-1 ring-inset ring-white/60">
                <OptimizedImage
                  src={heroBouquet.url}
                  webp={HERO_WEBP}
                  sizes={HERO_SIZES}
                  alt="Флорист в льняном фартуке держит букет пионовидных роз с эвкалиптом"
                  width={1024}
                  height={1024}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="sr-only">Флорист с авторским букетом пионовидных роз</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-6xl px-5 py-20">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-serif text-4xl md:text-5xl">Авторские букеты</h2>
          <div className="flex gap-2 rounded-full bg-muted p-1">
            {filters.map((f) => (
              <Link
                key={f.key}
                to="/"
                search={f.key === "all" ? {} : { filter: f.key }}
                hash="catalog"
                resetScroll={false}
                className={`rounded-full px-4 py-2 text-sm transition ${filter === f.key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                {f.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((b) => (
            <article key={b.id} className="group animate-rise overflow-hidden rounded-3xl bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="aspect-[3/4] overflow-hidden bg-muted">
                <div className="h-full w-full transition duration-700 group-hover:scale-[1.04]">
                  <OptimizedImage
                    src={b.photo.url}
                    webp={b.webp}
                    sizes={CATALOG_SIZES}
                    alt={b.alt}
                    width={b.natural[0]}
                    height={b.natural[1]}
                    loading="lazy"
                    style={{ objectPosition: b.focus, transform: `scale(${b.zoom})`, transformOrigin: b.focus }}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs uppercase tracking-widest text-accent">{b.type === "peony" ? "Пионовидные" : "Классика"}</span>
                <h3 className="mt-1 font-serif text-2xl">{b.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xl font-semibold">{rub(b.price)}</span>
                  <a href="#contacts" className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition hover:opacity-90">Заказать</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="calc" className="bg-secondary/50 py-20">
        <div className="reveal mx-auto max-w-3xl px-5">
          <h2 className="text-center font-serif text-4xl md:text-5xl">Соберите свой букет</h2>
          <p className="mt-3 text-center text-muted-foreground">Выберите сорт роз, количество и упаковку — стоимость рассчитается сразу.</p>
          <div className="mt-10 rounded-3xl bg-card p-6 shadow-sm md:p-10">
            <p className="mb-3 text-sm font-medium">Сорт роз</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {ROSE_TYPES.map((r) => (
                <button key={r.key} onClick={() => setRose(r.key)} className={`rounded-2xl border px-4 py-4 text-left transition ${rose === r.key ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>
                  <span className="block font-medium">{r.label}</span>
                  <span className={`text-sm ${rose === r.key ? "text-primary-foreground" : "text-muted-foreground"}`}>{rub(r.price)} за шт.</span>
                </button>
              ))}
            </div>
            <p className="mt-8 mb-3 text-sm font-medium">Количество роз</p>
            <div className="grid grid-cols-3 gap-3">
              {BOUQUET_COUNTS.map((c) => (
                <button key={c} onClick={() => setCount(c)} className={`rounded-2xl border py-4 font-serif text-2xl transition ${count === c ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>
                  {c}
                </button>
              ))}
            </div>
            <p className="mt-8 mb-3 text-sm font-medium">Упаковка</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {PACKS.map((p) => (
                <button key={p.key} onClick={() => setPack(p.key)} className={`rounded-2xl border px-4 py-4 text-left transition ${pack === p.key ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>
                  <span className="block font-medium">{p.label}</span>
                  <span className={`text-sm ${pack === p.key ? "text-primary-foreground" : "text-muted-foreground"}`}>+{rub(p.price)}</span>
                </button>
              ))}
            </div>
            <div className="mt-10 border-t border-border pt-6">
              <label className="flex cursor-pointer items-start gap-3 select-none">
                <input
                  type="checkbox"
                  checked={cardOpen}
                  onChange={(e) => {
                    setCardOpen(e.target.checked);
                    if (!e.target.checked) setCardText("");
                  }}
                  className="peer sr-only"
                />
                <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition peer-focus-visible:ring-2 peer-focus-visible:ring-ring ${cardOpen ? "border-primary bg-primary" : "border-border bg-background"}`}>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`h-3.5 w-3.5 text-primary-foreground transition-opacity duration-200 ${cardOpen ? "opacity-100" : "opacity-0"}`}>
                    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                  </svg>
                </span>
                <span className="text-sm">Добавить бесплатную открытку с пожеланием</span>
              </label>
              {cardOpen && (
                <div className="mt-4 animate-rise">
                  <label htmlFor="card-text" className="mb-2 block text-sm font-medium">Текст открытки</label>
                  <textarea
                    id="card-text"
                    value={cardText}
                    onChange={(e) => setCardText(e.target.value)}
                    maxLength={200}
                    rows={3}
                    placeholder="Например: С днём рождения! Пусть каждый день будет в цвету."
                    className="w-full resize-none rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30"
                  />
                  <p className="mt-1 text-right text-xs text-muted-foreground">{cardText.length}/200</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
              <div>
                <p className="text-sm text-muted-foreground">Итого</p>
                <p key={total} className="animate-rise font-serif text-4xl font-semibold">{rub(total)}</p>
              </div>
              <button type="button" onClick={() => setOrderOpen(true)} aria-haspopup="dialog" className="rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground transition hover:-translate-y-0.5">Заказать</button>
            </div>
          </div>
        </div>
      </section>

      <section id="contacts" className="mx-auto max-w-6xl px-5 py-20 text-center">
        <div className="reveal">
          <h2 className="font-serif text-4xl md:text-5xl">Напишите нам</h2>
          <p className="mt-3 text-muted-foreground">Ответим за пару минут и поможем выбрать идеальный букет.</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="https://t.me/" target="_blank" rel="noreferrer" className="rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground transition hover:-translate-y-0.5">Telegram</a>
            <a href="https://max.ru/" target="_blank" rel="noreferrer" className="rounded-full bg-accent px-8 py-4 font-medium text-accent-foreground transition hover:-translate-y-0.5">MAX</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-card/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <a href="#top" className="font-serif text-2xl font-semibold text-foreground">Мастерская Роз</a>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">Свежие розы, авторские букеты и бережная доставка.</p>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-medium">Студия</p>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{STUDIO.address}</span>
            </div>
            <div className="mt-3 flex items-center gap-2 text-muted-foreground">
              <Clock3 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{STUDIO.hours}</span>
            </div>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-medium">Связаться с нами</p>
            <a href={STUDIO.phoneHref} className="inline-flex items-center gap-2 text-muted-foreground transition hover:text-foreground">
              <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {STUDIO.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="border-t border-border/70 px-5 py-5 text-center text-xs text-muted-foreground">© 2026 Мастерская Роз</div>
      </footer>

      <BouquetOrderDialog
        open={orderOpen}
        onOpenChange={setOrderOpen}
        rose={rose}
        count={count}
        pack={pack}
        withCard={cardOpen}
        cardText={cardText}
        total={total}
      />
    </div>
  );
}
