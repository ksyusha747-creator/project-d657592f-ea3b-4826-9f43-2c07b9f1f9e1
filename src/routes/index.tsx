import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import heroBouquet from "@/assets/hero_bouquet_hd.jpg.asset.json";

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
    ],
  }),
  component: Index,
});

const bouquets = [
  { id: 1, name: "Утренний сад", type: "peony" as const, desc: "Пионовидные розы Остина в нежно-розовых тонах", price: 7900, tones: ["var(--blush)", "var(--primary)", "var(--card)"] },
  { id: 2, name: "Вечная классика", type: "classic" as const, desc: "Голландские красные розы Эксплорер, 25 стеблей", price: 6500, tones: ["var(--blush)", "var(--primary)", "var(--muted)"] },
  { id: 3, name: "Шёпот пудры", type: "peony" as const, desc: "Кремовые и пудровые пионовидные розы с эвкалиптом", price: 9400, tones: ["var(--muted)", "var(--blush)", "var(--secondary)"] },
];

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "Все" },
  { key: "peony", label: "Пионовидные" },
  { key: "classic", label: "Классика" },
];

const PRICE_PER_ROSE = 220;
const counts = [15, 25, 51];
const packs = [
  { key: "kraft", label: "Крафт", price: 300 },
  { key: "ribbon", label: "Лента", price: 150 },
  { key: "box", label: "Шляпная коробка", price: 1500 },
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

function Rose({ tones, className = "" }: { tones: string[]; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path d="M100 120 Q96 170 100 198" stroke="var(--accent)" strokeWidth="4" fill="none" />
      <ellipse cx="78" cy="160" rx="18" ry="8" fill="var(--accent)" transform="rotate(-30 78 160)" />
      <ellipse cx="122" cy="150" rx="18" ry="8" fill="var(--secondary-foreground)" opacity=".6" transform="rotate(30 122 150)" />
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <ellipse key={r} cx="100" cy="72" rx="34" ry="44" fill={tones[0]} opacity=".85" transform={`rotate(${r} 100 90)`} />
      ))}
      <circle cx="100" cy="90" r="38" fill={tones[1]} />
      <path d="M80 90 Q100 60 120 90 Q100 110 80 90Z" fill={tones[2]} opacity=".7" />
      <circle cx="100" cy="88" r="10" fill={tones[0]} />
    </svg>
  );
}

function Index() {
  useReveal();
  const { filter = "all" } = Route.useSearch();
  const shown = useMemo(() => bouquets.filter((b) => filter === "all" || b.type === filter), [filter]);
  const [count, setCount] = useState(25);
  const [pack, setPack] = useState("kraft");
  const total = count * PRICE_PER_ROSE + (packs.find((p) => p.key === pack)?.price ?? 0);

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
                <img
                  src={heroBouquet.url}
                  alt="Флорист в льняном фартуке держит букет пионовидных роз с эвкалиптом"
                  width={1024}
                  height={1024}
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
              <div className="bg-muted p-8">
                <Rose tones={b.tones} className="mx-auto h-48 w-48 transition duration-500 group-hover:scale-105" />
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
          <p className="mt-3 text-center text-muted-foreground">Выберите количество роз и упаковку — стоимость рассчитается сразу.</p>
          <div className="mt-10 rounded-3xl bg-card p-6 shadow-sm md:p-10">
            <p className="mb-3 text-sm font-medium">Количество роз</p>
            <div className="grid grid-cols-3 gap-3">
              {counts.map((c) => (
                <button key={c} onClick={() => setCount(c)} className={`rounded-2xl border py-4 font-serif text-2xl transition ${count === c ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>
                  {c}
                </button>
              ))}
            </div>
            <p className="mt-8 mb-3 text-sm font-medium">Упаковка</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {packs.map((p) => (
                <button key={p.key} onClick={() => setPack(p.key)} className={`rounded-2xl border px-4 py-4 text-left transition ${pack === p.key ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-accent"}`}>
                  <span className="block font-medium">{p.label}</span>
                  <span className="text-sm opacity-75">+{rub(p.price)}</span>
                </button>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
              <div>
                <p className="text-sm text-muted-foreground">Итого</p>
                <p key={total} className="animate-rise font-serif text-4xl font-semibold">{rub(total)}</p>
              </div>
              <a href="#contacts" className="rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground transition hover:-translate-y-0.5">Заказать</a>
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
            <a href="https://wa.me/" target="_blank" rel="noreferrer" className="rounded-full bg-accent px-8 py-4 font-medium text-accent-foreground transition hover:-translate-y-0.5">WhatsApp</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© 2026 Мастерская Роз</footer>
    </div>
  );
}
