import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Check, Phone, Search, SlidersHorizontal, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeVideos from "@/components/YouTubeVideos";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Eyebrow, kdButton } from "@/components/kd";
import { ShopCard } from "@/components/shop/ShopCard";
import { useShopProducts, type Product } from "@/hooks/useProducts";
import { AC_TYPES, SHOP_POLICIES, derive, inr } from "@/lib/shop";
import { SHOP_META, SHOP_PATH, buildShopJsonLd } from "@/seo/shop";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/* ── Filters, kept in the URL so a filtered view can be shared ────────────── */

const TON_BANDS = [
  { id: "1", label: "Up to 1 ton", test: (t: number) => t <= 1 },
  { id: "1.5", label: "1.1–1.5 ton", test: (t: number) => t > 1 && t <= 1.5 },
  { id: "2", label: "1.6–2 ton", test: (t: number) => t > 1.5 && t <= 2 },
  { id: "3", label: "2.1–3 ton", test: (t: number) => t > 2 && t <= 3 },
  { id: "5", label: "3.1–5.5 ton", test: (t: number) => t > 3 && t <= 5.5 },
  { id: "big", label: "Over 5.5 ton", test: (t: number) => t > 5.5 },
];
const PRICE_BANDS = [
  { id: "30", label: "Under ₹30,000", test: (p: number) => p < 30000 },
  { id: "50", label: "₹30,000–50,000", test: (p: number) => p >= 30000 && p < 50000 },
  { id: "100", label: "₹50,000–1 lakh", test: (p: number) => p >= 50000 && p < 100000 },
  { id: "max", label: "Over ₹1 lakh", test: (p: number) => p >= 100000 },
];
const SORTS = [
  { id: "price", label: "Price, low to high" },
  { id: "price-desc", label: "Price, high to low" },
  { id: "ton", label: "Capacity" },
  { id: "new", label: "Recently updated" },
] as const;
type SortId = (typeof SORTS)[number]["id"];
const PAGE = 24;

type Key = "type" | "brand" | "ton" | "star" | "tech" | "price";
const KEYS: Key[] = ["type", "brand", "ton", "star", "tech", "price"];

interface Row {
  p: Product;
  type: string;
  brand: string;
  ton: string | null;
  star: string | null;
  tech: string | null;
  price: string | null;
  text: string;
}

const toRow = (p: Product): Row => {
  const d = derive(p);
  return {
    p,
    type: p.ac_type,
    brand: p.brand,
    ton: TON_BANDS.find((b) => p.tonnage && b.test(Number(p.tonnage)))?.id ?? null,
    star: d.star ? String(d.star) : null,
    tech: d.tech,
    price: PRICE_BANDS.find((b) => b.test(p.price))?.id ?? null,
    text: `${p.name} ${p.model} ${p.brand} ${p.series ?? ""} ${p.ac_type}`.toLowerCase(),
  };
};

/* ── Controls ────────────────────────────────────────────────────────────── */

const Facet = ({
  title,
  options,
  active,
  onToggle,
}: {
  title: string;
  options: { id: string; label: string; n: number }[];
  active: string[];
  onToggle: (id: string) => void;
}) =>
  options.length === 0 ? null : (
    <fieldset className="border-b border-kd-ink/10 py-4 first:pt-0">
      <legend className="kd-mono mb-2 text-[10px] text-kd-ink/45">{title}</legend>
      <div className="grid gap-1">
        {options.map((o) => {
          const on = active.includes(o.id);
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              disabled={!on && o.n === 0}
              onClick={() => onToggle(o.id)}
              className={cn(
                "flex items-center justify-between gap-3 rounded-[8px] px-2 py-1.5 text-left text-[14px] transition-colors",
                on ? "bg-kd-ink font-semibold text-white" : "text-kd-ink hover:bg-kd-soft",
                !on && o.n === 0 && "cursor-default opacity-35 hover:bg-transparent",
              )}
            >
              <span className="flex items-center gap-2">
                <span className={cn("grid h-4 w-4 place-items-center rounded-[4px] border", on ? "border-white" : "border-kd-ink/25")}>
                  {on && <Check className="h-3 w-3" aria-hidden="true" />}
                </span>
                {o.label}
              </span>
              <span className={cn("text-[12px] tabular-nums", on ? "text-white/70" : "text-kd-ink/40")}>{o.n}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );

/* ── Page ─────────────────────────────────────────────────────────────────── */

export default function Shop() {
  const { data: products = [], isLoading, isError } = useShopProducts();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [all, setAll] = useState(false);
  const [panel, setPanel] = useState(false);

  const active = useMemo(() => Object.fromEntries(KEYS.map((k) => [k, params.get(k)?.split(",").filter(Boolean) ?? []])) as Record<Key, string[]>, [params]);
  const sort = (params.get("sort") as SortId) || "price";
  const q = (params.get("q") ?? "").trim().toLowerCase();

  const update = (fn: (p: URLSearchParams) => void) => {
    const next = new URLSearchParams(params);
    fn(next);
    setParams(next, { replace: true });
    setAll(false);
  };
  const toggle = (k: Key, id: string) =>
    update((p) => {
      const cur = active[k];
      const nxt = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
      if (nxt.length) p.set(k, nxt.join(","));
      else p.delete(k);
    });
  const clear = () => {
    setQuery("");
    update((p) => [...KEYS, "q"].forEach((k) => p.delete(k)));
  };

  const rows = useMemo(() => products.map(toRow), [products]);
  const matches = (r: Row, skip?: Key) =>
    KEYS.every((k) => k === skip || active[k].length === 0 || active[k].includes(r[k] ?? "")) && (!q || q.split(/\s+/).every((w) => r.text.includes(w)));
  const shown = rows
    .filter((r) => matches(r))
    .sort((a, b) =>
      sort === "price-desc"
        ? b.p.price - a.p.price
        : sort === "ton"
          ? Number(a.p.tonnage) - Number(b.p.tonnage) || a.p.price - b.p.price
          : sort === "new"
            ? (b.p.updated_at ?? "").localeCompare(a.p.updated_at ?? "")
            : a.p.price - b.p.price,
    );
  const visible = all ? shown : shown.slice(0, PAGE);

  /** Options for a facet, counted against every other active filter. */
  const facet = (k: Key, opts: { id: string; label: string }[]) => {
    const pool = rows.filter((r) => matches(r, k));
    return opts.map((o) => ({ ...o, n: pool.filter((r) => r[k] === o.id).length })).filter((o) => o.n > 0 || active[k].includes(o.id));
  };
  const brands = [...new Set(products.map((p) => p.brand))].sort();
  const facets: { k: Key; title: string; opts: { id: string; label: string; n: number }[] }[] = [
    { k: "type", title: "Type", opts: facet("type", AC_TYPES.map((t) => ({ id: t.id, label: t.label }))) },
    { k: "brand", title: "Brand", opts: facet("brand", brands.map((b) => ({ id: b, label: b }))) },
    { k: "ton", title: "Capacity", opts: facet("ton", TON_BANDS) },
    { k: "price", title: "Price", opts: facet("price", PRICE_BANDS) },
    { k: "tech", title: "Compressor", opts: facet("tech", [{ id: "inverter", label: "Inverter" }, { id: "fixed", label: "Non-inverter" }]) },
    { k: "star", title: "BEE rating", opts: facet("star", ["5", "4", "3", "2", "1"].map((s) => ({ id: s, label: `${s} star` }))) },
  ];
  const chips = KEYS.flatMap((k) =>
    active[k].map((id) => ({ k, id, label: facets.find((f) => f.k === k)?.opts.find((o) => o.id === id)?.label ?? id })),
  );
  const nActive = chips.length + (q ? 1 : 0);

  const byType = AC_TYPES.map((t) => {
    const m = products.filter((p) => p.ac_type === t.id);
    return { ...t, n: m.length, from: m.length ? Math.min(...m.map((p) => p.price)) : 0, brands: [...new Set(m.map((p) => p.brand))] };
  }).filter((t) => t.n > 0);

  const jsonLd = useMemo(() => (products.length ? jsonLdString(buildShopJsonLd(products)) : null), [products]);
  const url = abs(SHOP_PATH);

  const Filters = (
    <div>
      {facets.map((f) => (
        <Facet key={f.k} title={f.title} options={f.opts} active={active[f.k]} onToggle={(id) => toggle(f.k, id)} />
      ))}
      {nActive > 0 && (
        <button type="button" onClick={clear} className="mt-4 text-[13px] font-semibold text-kd-blue hover:underline">
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <>
      <Helmet>
        <title>{SHOP_META.title}</title>
        <meta name="description" content={SHOP_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={SHOP_META.title} />
        <meta property="og:description" content={SHOP_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(SHOP_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SHOP_META.title} />
        <meta name="twitter:description" content={SHOP_META.description} />
        {jsonLd && <script type="application/ld+json">{jsonLd}</script>}
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          {/* Hero */}
          <section className="border-b border-kd-ink/10 bg-[radial-gradient(110%_90%_at_90%_0%,hsl(var(--kd-sky)/0.14),transparent_60%)]">
            <div className="container mx-auto px-4 pb-8 pt-8 md:pb-12 md:pt-14">
              <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
                <Link to="/" className="hover:text-kd-ink">Home</Link>
                <span className="mx-2">/</span>
                <span className="text-kd-blue">Shop</span>
              </nav>
              <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <Eyebrow tone="blue">Shop · prices include GST</Eyebrow>
                  <h1 className="kd-display text-[clamp(2.25rem,5vw,3.75rem)]">
                    Every AC we sell,
                    <br />
                    <span className="text-kd-blue">priced on the page.</span>
                  </h1>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
                    From a 0.8 ton bedroom split to a 16 ton ducted unit. Filter by type, size and brand, then buy online or order on WhatsApp.
                  </p>
                </div>
                <dl className="grid grid-cols-3 border-y border-kd-ink/10">
                  {[
                    { v: products.length ? String(products.length) : "…", l: "products" },
                    { v: products.length ? String(brands.length) : "…", l: "brands" },
                    { v: products.length ? inr(Math.min(...products.map((p) => p.price))) : "…", l: "from, incl. GST" },
                  ].map((x) => (
                    <div key={x.l} className="py-4 pr-2">
                      <dd className="font-display text-[clamp(1.5rem,3.4vw,2.25rem)] font-extrabold leading-none tabular-nums text-kd-ink">{x.v}</dd>
                      <dt className="mt-1 text-[13px] text-kd-body">{x.l}</dt>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Types */}
              <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
                {(byType.length ? byType : AC_TYPES.map((t) => ({ ...t, n: 0, from: 0, brands: [] as string[] }))).map((t) => {
                  const on = active.type.length === 1 && active.type[0] === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() =>
                        update((p) => {
                          if (on) p.delete("type");
                          else p.set("type", t.id);
                        })
                      }
                      aria-pressed={on}
                      className={cn(
                        "rounded-[14px] border p-4 text-left transition-colors",
                        on ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/10 bg-white hover:border-kd-ink/40",
                      )}
                    >
                      <span className="block font-display text-[16px] font-extrabold">{t.plural}</span>
                      <span className={cn("mt-0.5 block text-[12px]", on ? "text-white/70" : "text-kd-body")}>{t.blurb}</span>
                      <span className={cn("kd-mono mt-3 block text-[10px]", on ? "text-white/70" : "text-kd-ink/45")}>
                        {t.n ? `${t.n} · from ${inr(t.from)}` : "…"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Toolbar */}
          <div className="sticky top-0 z-30 border-b border-kd-ink/10 bg-white/95 backdrop-blur">
            <div className="container mx-auto flex flex-wrap items-center gap-3 px-4 py-3">
              <form
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  update((p) => (query.trim() ? p.set("q", query.trim()) : p.delete("q")));
                }}
                className="relative min-w-[200px] flex-1"
              >
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-kd-ink/40" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (!e.target.value) update((p) => p.delete("q"));
                  }}
                  placeholder="Search model, series or brand, e.g. FTKM50 or 1.5 ton"
                  aria-label="Search products"
                  className="h-10 w-full rounded-full border border-kd-ink/15 bg-white pl-9 pr-4 text-[14px] text-kd-ink placeholder:text-kd-ink/40 focus:border-kd-ink/40 focus:outline-none"
                />
              </form>
              <button type="button" onClick={() => setPanel(!panel)} className={cn(kdButton.outline, "h-10 px-4 lg:hidden")} aria-expanded={panel}>
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> Filters{nActive ? ` (${nActive})` : ""}
              </button>
              <label className="flex items-center gap-2 text-[13px] text-kd-body">
                Sort
                <select
                  value={sort}
                  onChange={(e) => update((p) => (e.target.value === "price" ? p.delete("sort") : p.set("sort", e.target.value)))}
                  className="h-10 rounded-full border border-kd-ink/15 bg-white px-3 text-[13px] font-semibold text-kd-ink"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Results */}
          <section className="container mx-auto grid gap-8 px-4 py-8 lg:grid-cols-[240px_1fr] lg:gap-10">
            <aside className={cn("lg:block", panel ? "block" : "hidden")} aria-label="Filters">
              <div className="lg:sticky lg:top-24">{Filters}</div>
            </aside>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="mr-2 text-[14px] text-kd-body" aria-live="polite">
                  {isLoading ? "Loading the shop…" : isError ? "" : `${shown.length} of ${products.length} products`}
                </p>
                {q && (
                  <button type="button" onClick={() => { setQuery(""); update((p) => p.delete("q")); }} className="flex items-center gap-1 rounded-full bg-kd-soft px-3 py-1 text-[12px] font-semibold text-kd-ink">
                    “{q}” <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {chips.map((c) => (
                  <button key={`${c.k}-${c.id}`} type="button" onClick={() => toggle(c.k, c.id)} className="flex items-center gap-1 rounded-full bg-kd-soft px-3 py-1 text-[12px] font-semibold text-kd-ink">
                    {c.label} <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
              </div>

              {isError ? (
                <p className="mt-6 rounded-[12px] border border-kd-ink/10 p-5 text-kd-body">
                  We couldn't load the shop just now. Please refresh, or{" "}
                  <a href={whatsappLink("Hi, I'd like AC prices.")} target="_blank" rel="noopener noreferrer" className="font-semibold text-kd-blue hover:underline">
                    ask us on WhatsApp
                  </a>
                  .
                </p>
              ) : (
                <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {isLoading
                    ? Array.from({ length: 9 }, (_, i) => <div key={i} className="h-[380px] animate-pulse rounded-[16px] bg-kd-soft" />)
                    : visible.map((r) => <ShopCard key={r.p.id} product={r.p} />)}
                </div>
              )}

              {!isLoading && !isError && shown.length === 0 && (
                <div className="mt-6 rounded-[16px] border border-kd-ink/10 p-8 text-center">
                  <p className="font-display text-xl font-extrabold text-kd-ink">Nothing matches all of that</p>
                  <p className="mt-2 text-kd-body">Loosen a filter, or tell us what you need and we'll find it.</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <button type="button" onClick={clear} className={kdButton.outline}>
                      Clear filters
                    </button>
                    <a href={whatsappLink("Hi, I'm looking for an AC.")} target="_blank" rel="noopener noreferrer" className={kdButton.dark}>
                      <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Ask us
                    </a>
                  </div>
                </div>
              )}

              {!all && shown.length > visible.length && (
                <div className="mt-8 text-center">
                  <button type="button" onClick={() => setAll(true)} className={kdButton.outline}>
                    Show all {shown.length} products
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Policies */}
          <section className="border-y border-kd-ink/10 bg-kd-soft py-10 md:py-14">
            <div className="container mx-auto grid gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
              {SHOP_POLICIES.map((x) => (
                <div key={x.t} className="border-t-2 border-kd-ink pt-4">
                  <h2 className="font-display text-lg font-extrabold text-kd-ink">{x.t}</h2>
                  <p className="mt-1 text-[14px] text-kd-body">
                    {x.d}{" "}
                    {x.href && (
                      <Link to={x.href} className="font-semibold text-kd-blue hover:underline">
                        Refund policy
                      </Link>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Guides */}
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <Eyebrow tone="blue">Not sure which type?</Eyebrow>
              <h2 className="kd-display max-w-2xl text-[clamp(1.75rem,3.6vw,2.5rem)]">Each type has a page that explains how to choose</h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {AC_TYPES.map((t) => (
                  <Link key={t.id} to={t.page} className="group flex items-center justify-between gap-4 rounded-[14px] border border-kd-ink/10 p-5 transition-colors hover:border-kd-ink/40">
                    <span>
                      <span className="block font-display text-lg font-extrabold text-kd-ink">{t.plural}</span>
                      <span className="text-[14px] text-kd-body">{t.blurb}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 flex-none text-kd-blue transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <YouTubeVideos category="shop" title="Product videos" description="Demonstrations of the units we sell." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Buying for a whole building?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Send us the floor plan</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    For more than a few rooms, a VRV or ducted system can beat a row of splits. We'll size it and price both.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={whatsappLink("Hi, I'd like a quote for air conditioning.")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
                    <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp us
                  </a>
                  <a href={`tel:${SITE.phone.tel}`} className={kdButton.ghost}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phone.display}
                  </a>
                </div>
              </BlueprintPanel>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
