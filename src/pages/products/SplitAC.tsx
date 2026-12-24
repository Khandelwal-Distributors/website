import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Check, Phone, Plus, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MitsubishiLink from "@/components/products/MitsubishiLink";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Eyebrow, SectionHeading, kdButton } from "@/components/kd";
import { supabase } from "@/integrations/supabase/client";
import {
  INSTALL_PRICE,
  SPLIT_COLUMNS,
  commonTons,
  SPLIT_FAQS,
  SPLIT_PATH,
  pickTon,
  productPath,
  roomTons,
  toSplitAcs,
  tonLabel,
  yearlyUnits,
  type Room,
  type SplitAc,
  type SplitRow,
  type Tech,
} from "@/data/split-ac";
import { OUR_PRICES } from "@/data/stabilizers";
import { SPLIT_META, buildSplitAcJsonLd } from "@/seo/split-ac";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const techLabel = (t: Tech | null) => (t === "inverter" ? "Inverter" : t === "fixed" ? "Non-inverter" : null);
const uniq = <T,>(xs: T[]) => [...new Set(xs)];

function useSplitAcs() {
  return useQuery({
    queryKey: ["split-acs"],
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select(SPLIT_COLUMNS).eq("ac_type", "split").eq("is_available", true);
      if (error) throw error;
      return toSplitAcs((data ?? []) as unknown as SplitRow[]);
    },
    staleTime: 5 * 60 * 1000,
  });
}

/* ── Small controls ───────────────────────────────────────────────────────── */

const Chip = ({ on, onClick, children, dark }: { on: boolean; onClick: () => void; children: React.ReactNode; dark?: boolean }) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={onClick}
    className={cn(
      "rounded-full border px-3 py-1.5 text-[13px] font-semibold transition-colors",
      dark
        ? on
          ? "border-kd-sky bg-kd-sky text-kd-navy"
          : "border-white/20 text-white hover:border-white/50"
        : on
          ? "border-kd-ink bg-kd-ink text-white"
          : "border-kd-ink/15 text-kd-ink hover:border-kd-ink/40",
    )}
  >
    {on && <Check className="-ml-0.5 mr-1 inline h-3.5 w-3.5" aria-hidden="true" />}
    {children}
  </button>
);

const Slider = ({
  label,
  value,
  unit,
  min,
  max,
  step = 1,
  onChange,
  dark,
}: {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step?: number;
  onChange: (n: number) => void;
  dark?: boolean;
}) => (
  <label className="block">
    <span className="flex items-baseline justify-between gap-2">
      <span className={cn("kd-mono text-[11px]", dark ? "text-kd-on-navy-muted" : "text-kd-ink/55")}>{label}</span>
      <span className={cn("font-display text-lg font-extrabold tabular-nums", dark ? "text-white" : "text-kd-ink")}>
        {value}
        <span className="ml-1 text-[12px] font-semibold opacity-70">{unit}</span>
      </span>
    </span>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className={cn("mt-1 w-full", dark ? "accent-[hsl(var(--kd-sky))]" : "accent-[hsl(var(--kd-blue))]")}
    />
  </label>
);

const AcImage = ({ a, className }: { a: SplitAc; className?: string }) => {
  const [broken, setBroken] = useState(false);
  return (
    <div className={cn("flex items-center justify-center overflow-hidden bg-white p-4", className)}>
      {a.image && !broken ? (
        <img
          src={a.image}
          alt={`${a.brand} ${a.model} split AC`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setBroken(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="kd-mono text-[11px] text-kd-ink/35">
          {a.brand} {a.model}
        </span>
      )}
    </div>
  );
};

/* ── Hero: room sizer ────────────────────────────────────────────────────── */

const Hero = ({ acs, room, setRoom, onShow }: { acs: SplitAc[]; room: Room; setRoom: (r: Room) => void; onShow: (ton: number) => void }) => {
  const tons = uniq(acs.map((a) => a.ton)).sort((a, b) => a - b);
  const common = commonTons(acs);
  const need = roomTons(room);
  const ton = common.length ? pickTon(need, common) : null;
  const at = ton ? acs.filter((a) => a.ton === ton) : [];
  const from = at.length ? Math.min(...at.map((a) => a.price)) : null;
  const brands = uniq(acs.map((a) => a.brand));
  const cheapest = acs.length ? Math.min(...acs.map((a) => a.price)) : null;

  return (
    <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(110%_90%_at_90%_0%,hsl(var(--kd-sky)/0.14),transparent_60%)]">
      <div className="container mx-auto grid items-center gap-10 px-4 pb-10 pt-8 md:pb-14 md:pt-14 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
            <Link to="/" className="hover:text-kd-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-kd-ink">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-kd-blue">Split AC</span>
          </nav>
          <Eyebrow tone="blue">Split ACs · inverter & non-inverter · {brands.length ? brands.join(" · ") : "Daikin · Godrej · Mitsubishi Heavy"}</Eyebrow>
          <h1 className="kd-display text-[clamp(2.375rem,5.6vw,4.25rem)]">
            The right ton for the room.
            <br />
            <span className="text-kd-blue">The price, on the page.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
            Every split AC in our shop, at our price with GST, side by side. Size it to your room, see what it costs to run, then order it with installation.
          </p>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 border-y border-kd-ink/10 sm:grid-cols-[auto_auto_auto_auto] sm:justify-between">
            {[
              { v: acs.length ? String(acs.length) : "…", l: "models in the shop" },
              { v: cheapest ? inr(cheapest) : "…", l: "from, incl. GST" },
              { v: tons.length ? `${tons[0]}–${tons[tons.length - 1]}` : "…", l: "ton range" },
              { v: inr(INSTALL_PRICE), l: "installation" },
            ].map((x) => (
              <div key={x.l} className="py-4 pr-2">
                <dd className="font-display text-[clamp(1.5rem,3.6vw,2.25rem)] font-extrabold leading-none tabular-nums text-kd-ink">{x.v}</dd>
                <dt className="mt-1 text-[13px] text-kd-body">{x.l}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#models" className={kdButton.dark}>
              See all models <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#running-cost" className={kdButton.outline}>
              Running cost
            </a>
          </div>
        </div>

        <BlueprintPanel className="p-4 sm:p-6 md:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="kd-mono text-[11px] text-kd-eyebrow-dark">Room sizer</span>
            <span className="kd-mono text-[11px] text-kd-on-navy-muted">rule of thumb · we check on site</span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Slider dark label="Floor area" unit="sq ft" value={room.area} min={60} max={400} step={10} onChange={(area) => setRoom({ ...room, area })} />
            <Slider dark label="Ceiling height" unit="ft" value={room.ceiling} min={8} max={14} onChange={(ceiling) => setRoom({ ...room, ceiling })} />
            <Slider dark label="People usually in the room" unit="" value={room.people} min={1} max={8} onChange={(people) => setRoom({ ...room, people })} />
            <div className="flex flex-wrap content-end gap-2">
              <Chip dark on={room.topFloor} onClick={() => setRoom({ ...room, topFloor: !room.topFloor })}>
                Top floor
              </Chip>
              <Chip dark on={room.sunny} onClick={() => setRoom({ ...room, sunny: !room.sunny })}>
                Sun-facing wall
              </Chip>
            </div>
          </div>
          <div className="mt-5 grid gap-px overflow-hidden rounded-[12px] bg-white/10 sm:grid-cols-2">
            <div className="bg-kd-navy p-4">
              <p className="kd-mono text-[10px] text-kd-on-navy-muted">Heat load</p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-white">
                {need.toFixed(2)} <span className="text-base font-semibold text-kd-on-navy-muted">ton</span>
              </p>
            </div>
            <div className="bg-kd-navy p-4">
              <p className="kd-mono text-[10px] text-kd-on-navy-muted">Buy</p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-kd-sky">{ton ? tonLabel(ton) : "…"}</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[14px] text-kd-on-navy-muted">
              {at.length ? (
                <>
                  <span className="font-bold text-white">
                    {at.length} {at.length === 1 ? "model" : "models"}
                  </span> at {ton} ton, from <span className="font-bold text-white">{inr(from!)}</span>
                </>
              ) : (
                "Loading the shop…"
              )}
            </p>
            {ton && (
              <button type="button" onClick={() => onShow(ton)} className={kdButton.primary}>
                Show {ton} ton models <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── Catalogue ───────────────────────────────────────────────────────────── */

export interface Filters {
  tech: Tech | "all";
  ton: number | null;
  brand: string | null;
  star: number | null;
  sort: "price" | "price-desc" | "iseer";
}

const PAGE = 12;

const AcCard = ({ a, compared, onCompare, onOrder }: { a: SplitAc; compared: boolean; onCompare: () => void; onOrder: () => void }) => (
  <article className="flex flex-col overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
    <Link to={productPath(a.slug)} aria-label={`${a.brand} ${a.model}`}>
      <AcImage a={a} className="h-40" />
    </Link>
    <div className="flex flex-1 flex-col border-t border-kd-ink/10 p-5">
      <p className="kd-mono text-[11px] text-kd-blue">
        {a.brand}
        {a.series && !a.series.includes(a.model) ? ` · ${a.series}` : ""}
      </p>
      <h3 className="mt-1 font-display text-lg font-extrabold leading-tight text-kd-ink">
        <Link to={productPath(a.slug)} className="hover:underline">
          {a.model}
        </Link>
      </h3>
      <p className="mt-1 text-[14px] text-kd-body">
        {tonLabel(a.ton)}
        {a.star ? ` · ${a.star}-star BEE` : ""}
        {techLabel(a.tech) ? ` · ${techLabel(a.tech)}` : ""}
        {a.heatCool ? " · hot & cold" : ""}
      </p>
      <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-kd-ink/10 pt-3">
        <div>
          <dt className="kd-mono text-[10px] text-kd-ink/45">ISEER</dt>
          <dd className="text-[13px] font-semibold text-kd-ink">{a.iseer ?? "–"}</dd>
        </div>
        <div>
          <dt className="kd-mono text-[10px] text-kd-ink/45">Cooling</dt>
          <dd className="text-[13px] font-semibold text-kd-ink">{a.capacityW ? `${(a.capacityW / 1000).toFixed(2)} kW` : "–"}</dd>
        </div>
        <div>
          <dt className="kd-mono text-[10px] text-kd-ink/45">Gas</dt>
          <dd className="text-[13px] font-semibold text-kd-ink">{a.refrigerant ?? "–"}</dd>
        </div>
      </dl>
      <div className="mt-auto pt-4">
        <p className="font-display text-2xl font-extrabold tabular-nums text-kd-ink">{inr(a.price)}</p>
        <p className="text-[12px] text-kd-body">
          incl. GST · + {inr(INSTALL_PRICE)} installation{a.inStock ? "" : " · ask for stock"}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <label className="flex cursor-pointer items-center gap-2 text-[13px] font-semibold text-kd-ink">
            <input type="checkbox" checked={compared} onChange={onCompare} className="h-4 w-4 accent-[hsl(var(--kd-blue))]" />
            Compare
          </label>
          <span className="flex gap-3 text-[13px] font-semibold">
            <button type="button" onClick={onOrder} className="text-kd-ink hover:underline">
              Price it
            </button>
            <Link to={productPath(a.slug)} className="text-kd-blue hover:underline">
              Buy →
            </Link>
          </span>
        </div>
      </div>
    </div>
  </article>
);

const Catalogue = ({
  acs,
  loading,
  failed,
  filters,
  setFilters,
  compare,
  toggleCompare,
  onOrder,
}: {
  acs: SplitAc[];
  loading: boolean;
  failed: boolean;
  filters: Filters;
  setFilters: (f: Filters) => void;
  compare: string[];
  toggleCompare: (slug: string) => void;
  onOrder: (slug: string) => void;
}) => {
  const tons = uniq(acs.map((a) => a.ton)).sort((a, b) => a - b);
  const brands = uniq(acs.map((a) => a.brand)).sort();
  const stars = uniq(acs.map((a) => a.star).filter((s): s is number => s !== null)).sort();
  const shown = acs
    .filter(
      (a) =>
        (filters.tech === "all" || a.tech === filters.tech) &&
        (filters.ton === null || a.ton === filters.ton) &&
        (filters.brand === null || a.brand === filters.brand) &&
        (filters.star === null || a.star === filters.star),
    )
    .sort((a, b) =>
      filters.sort === "price-desc" ? b.price - a.price : filters.sort === "iseer" ? (b.iseer ?? 0) - (a.iseer ?? 0) || a.price - b.price : a.price - b.price,
    );
  const set = (p: Partial<Filters>) => {
    setFilters({ ...filters, ...p });
    setAll(false);
  };
  const [all, setAll] = useState(false);
  const visible = all ? shown : shown.slice(0, PAGE);

  return (
    <section id="models" className="scroll-mt-20 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Shop prices · GST included"
          title="Every split AC we sell"
          lead="Straight from our shop, so the price here is the price at checkout. Tick up to three to compare."
        />
        <div className="grid gap-3 rounded-[16px] border border-kd-ink/10 bg-kd-soft p-4 md:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="kd-mono w-16 text-[10px] text-kd-ink/45">Type</span>
            {(["all", "inverter", "fixed"] as const).map((t) => (
              <Chip key={t} on={filters.tech === t} onClick={() => set({ tech: t })}>
                {t === "all" ? "All" : techLabel(t)}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="kd-mono w-16 text-[10px] text-kd-ink/45">Ton</span>
            <Chip on={filters.ton === null} onClick={() => set({ ton: null })}>
              Any
            </Chip>
            {tons.map((t) => (
              <Chip key={t} on={filters.ton === t} onClick={() => set({ ton: filters.ton === t ? null : t })}>
                {t}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="kd-mono w-16 text-[10px] text-kd-ink/45">Brand</span>
            <Chip on={filters.brand === null} onClick={() => set({ brand: null })}>
              Any
            </Chip>
            {brands.map((b) => (
              <Chip key={b} on={filters.brand === b} onClick={() => set({ brand: filters.brand === b ? null : b })}>
                {b}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="kd-mono w-16 text-[10px] text-kd-ink/45">BEE</span>
            <Chip on={filters.star === null} onClick={() => set({ star: null })}>
              Any
            </Chip>
            {stars.map((s) => (
              <Chip key={s} on={filters.star === s} onClick={() => set({ star: filters.star === s ? null : s })}>
                {s} star
              </Chip>
            ))}
            <label className="ml-auto flex items-center gap-2 text-[13px] text-kd-body">
              Sort
              <select
                value={filters.sort}
                onChange={(e) => set({ sort: e.target.value as Filters["sort"] })}
                className="rounded-full border border-kd-ink/15 bg-white px-3 py-1.5 text-[13px] font-semibold text-kd-ink"
              >
                <option value="price">Price, low to high</option>
                <option value="price-desc">Price, high to low</option>
                <option value="iseer">Most efficient (ISEER)</option>
              </select>
            </label>
          </div>
        </div>

        <p className="mt-4 text-[13px] text-kd-body" aria-live="polite">
          {loading ? "Loading the shop…" : failed ? "" : `${shown.length} of ${acs.length} models`}
        </p>

        {failed ? (
          <p className="mt-4 rounded-[12px] border border-kd-ink/10 p-5 text-kd-body">
            We couldn't load the shop just now. <Link to="/shop" className="font-semibold text-kd-blue hover:underline">Open the shop</Link> or{" "}
            <a href={whatsappLink("Hi, I'd like split AC prices.")} target="_blank" rel="noopener noreferrer" className="font-semibold text-kd-blue hover:underline">
              ask us on WhatsApp
            </a>
            .
          </p>
        ) : (
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {loading
              ? Array.from({ length: 8 }, (_, i) => <div key={i} className="h-[430px] animate-pulse rounded-[16px] bg-kd-soft" />)
              : visible.map((a) => (
                  <AcCard key={a.slug} a={a} compared={compare.includes(a.slug)} onCompare={() => toggleCompare(a.slug)} onOrder={() => onOrder(a.slug)} />
                ))}
          </div>
        )}
        {!loading && !failed && shown.length > visible.length && (
          <div className="mt-6 text-center">
            <button type="button" onClick={() => setAll(true)} className={kdButton.outline}>
              Show all {shown.length} models
            </button>
          </div>
        )}
        {!loading && !failed && shown.length === 0 && (
          <p className="mt-4 text-kd-body">
            No model matches all of those.{" "}
            <button type="button" className="font-semibold text-kd-blue hover:underline" onClick={() => setFilters({ tech: "all", ton: null, brand: null, star: null, sort: filters.sort })}>
              Clear the filters
            </button>
          </p>
        )}
      </div>
    </section>
  );
};

/* ── Compare ─────────────────────────────────────────────────────────────── */

const CMP_HOURS = 8;
const CMP_DAYS = 180;

const Compare = ({ acs, compare, toggleCompare }: { acs: SplitAc[]; compare: string[]; toggleCompare: (slug: string) => void }) => {
  const picked = compare.map((s) => acs.find((a) => a.slug === s)).filter((a): a is SplitAc => !!a);
  if (picked.length === 0) return null;
  const rows: { l: string; v: (a: SplitAc) => string }[] = [
    { l: "Price incl. GST", v: (a) => inr(a.price) },
    { l: "With installation", v: (a) => inr(a.price + INSTALL_PRICE) },
    { l: "Capacity", v: (a) => tonLabel(a.ton) },
    { l: "Type", v: (a) => techLabel(a.tech) ?? "–" },
    { l: "BEE rating", v: (a) => (a.star ? `${a.star} star` : "–") },
    { l: "ISEER", v: (a) => (a.iseer ? String(a.iseer) : "–") },
    { l: "Cooling", v: (a) => (a.capacityW ? `${a.capacityW} W` : "–") },
    { l: "Refrigerant", v: (a) => a.refrigerant ?? "–" },
    { l: "Hot & cold", v: (a) => (a.heatCool ? "Yes" : "Cooling only") },
    {
      l: `Est. units a year (${CMP_HOURS} h × ${CMP_DAYS} days)`,
      v: (a) => {
        const u = yearlyUnits(a, CMP_HOURS, CMP_DAYS);
        return u ? Math.round(u).toLocaleString("en-IN") : "no ISEER";
      },
    },
  ];
  return (
    <section id="compare" className="scroll-mt-20 pb-12 md:pb-20">
      <div className="container mx-auto px-4">
        <div className="overflow-x-auto rounded-[16px] border border-kd-ink/10">
          <table className="w-full min-w-[560px] text-left text-[14px]">
            <thead>
              <tr className="bg-kd-soft">
                <th className="kd-mono w-48 p-4 text-[11px] font-normal text-kd-ink/55">Compare {picked.length} of 3</th>
                {picked.map((a) => (
                  <th key={a.slug} className="p-4 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <span>
                        <span className="kd-mono block text-[10px] font-normal text-kd-blue">{a.brand}</span>
                        <Link to={productPath(a.slug)} className="font-display text-[16px] font-extrabold text-kd-ink hover:underline">
                          {a.model}
                        </Link>
                      </span>
                      <button type="button" onClick={() => toggleCompare(a.slug)} aria-label={`Remove ${a.model}`} className="text-kd-ink/40 hover:text-kd-ink">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.l} className="border-t border-kd-ink/10">
                  <th className="p-4 text-[13px] font-semibold text-kd-body">{r.l}</th>
                  {picked.map((a) => (
                    <td key={a.slug} className="p-4 font-semibold tabular-nums text-kd-ink">
                      {r.v(a)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {picked.length < 2 && <p className="mt-3 text-[13px] text-kd-body">Tick one or two more models above to compare them.</p>}
      </div>
    </section>
  );
};

const CompareBar = ({ count, clear }: { count: number; clear: () => void }) =>
  count === 0 ? null : (
    <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div className="flex items-center gap-4 rounded-full bg-kd-navy py-2 pl-5 pr-2 text-white shadow-lg">
        <span className="text-[14px] font-semibold">{count} to compare</span>
        <a href="#compare" className="rounded-full bg-kd-orange px-4 py-1.5 text-[13px] font-bold">
          Compare →
        </a>
        <button type="button" onClick={clear} aria-label="Clear comparison" className="rounded-full p-1.5 text-white/60 hover:text-white">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

/* ── Running cost ────────────────────────────────────────────────────────── */

const RunningCost = ({ acs, ton, setTon }: { acs: SplitAc[]; ton: number | null; setTon: (t: number) => void }) => {
  const [hours, setHours] = useState(8);
  const [days, setDays] = useState(180);
  const [tariff, setTariff] = useState(7);
  const rated = acs.filter((a) => a.iseer);
  const tons = uniq(rated.map((a) => a.ton))
    .filter((t) => rated.filter((a) => a.ton === t).length >= 2)
    .sort((a, b) => a - b);
  const t = ton !== null && tons.includes(ton) ? ton : tons.includes(1.5) ? 1.5 : tons[0];
  const models = rated
    .filter((a) => a.ton === t)
    .map((a) => {
      const units = yearlyUnits(a, hours, days)!;
      return { a, units, cost: units * tariff };
    })
    .sort((x, y) => x.cost - y.cost);
  const base = [...models].sort((x, y) => x.a.price - y.a.price)[0];
  const max = Math.max(...models.map((m) => m.cost), 1);

  return (
    <section id="running-cost" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Running cost"
          title="What it costs to run, and when the dearer one pays back"
          lead="Set how you use the AC and what you pay per unit. We work out each model's yearly units from its rated cooling and ISEER, then how long the extra price of a more efficient model takes to come back as savings."
        />
        <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-10">
          <div className="grid content-start gap-5 rounded-[16px] border border-kd-ink/10 bg-white p-5">
            <div>
              <span className="kd-mono text-[11px] text-kd-ink/55">Capacity</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {tons.map((x) => (
                  <Chip key={x} on={x === t} onClick={() => setTon(x)}>
                    {x} ton
                  </Chip>
                ))}
              </div>
            </div>
            <Slider label="Hours a day" unit="h" value={hours} min={2} max={20} onChange={setHours} />
            <Slider label="Days a year" unit="days" value={days} min={30} max={300} step={10} onChange={setDays} />
            <Slider label="Your rate per unit (from your bill)" unit="₹" value={tariff} min={4} max={12} step={0.5} onChange={setTariff} />
            <p className="text-[12px] leading-relaxed text-kd-body">
              Estimate: rated cooling × hours ÷ ISEER. Real use depends on the room, the thermostat and the weather. Only models whose ISEER is published in the shop are listed.
            </p>
          </div>

          <div className="rounded-[16px] border border-kd-ink/10 bg-white">
            <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-kd-ink/10 p-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)_auto_auto]">
              <span className="kd-mono text-[10px] text-kd-ink/45">Model</span>
              <span className="kd-mono hidden text-[10px] text-kd-ink/45 md:block">Yearly running cost</span>
              <span className="kd-mono hidden text-right text-[10px] text-kd-ink/45 md:block">Price</span>
              <span className="kd-mono text-right text-[10px] text-kd-ink/45">Pays back vs {base ? base.a.model : "cheapest"}</span>
            </div>
            {models.map(({ a, units, cost }) => {
              const extra = a.price - base.a.price;
              const saving = base.cost - cost;
              const payback = a.slug === base.a.slug ? null : saving > 0 ? extra / saving : Infinity;
              return (
                <div key={a.slug} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-b border-kd-ink/10 p-4 last:border-0 md:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)_auto_auto]">
                  <div>
                    <Link to={productPath(a.slug)} className="font-display text-[15px] font-extrabold text-kd-ink hover:underline">
                      {a.brand} {a.model}
                    </Link>
                    <p className="text-[12px] text-kd-body">
                      ISEER {a.iseer}
                      {a.star ? ` · ${a.star} star` : ""}
                      {techLabel(a.tech) ? ` · ${techLabel(a.tech)}` : ""}
                    </p>
                  </div>
                  <div className="order-last col-span-2 md:order-none md:col-span-1">
                    <div className="flex items-center gap-3">
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-kd-soft">
                        <div className="h-full rounded-full bg-kd-blue" style={{ width: `${(cost / max) * 100}%` }} />
                      </div>
                      <span className="w-28 text-right text-[13px] font-semibold tabular-nums text-kd-ink">
                        {inr(cost)}
                        <span className="block text-[11px] font-normal text-kd-body">{Math.round(units).toLocaleString("en-IN")} units</span>
                      </span>
                    </div>
                  </div>
                  <span className="hidden text-right text-[14px] font-semibold tabular-nums text-kd-ink md:block">{inr(a.price)}</span>
                  <span className="text-right text-[13px] font-semibold tabular-nums">
                    {payback === null ? (
                      <span className="text-kd-body">lowest price</span>
                    ) : payback === Infinity ? (
                      <span className="text-kd-body">{extra <= 0 ? "cheaper and as good" : "never"}</span>
                    ) : extra <= 0 ? (
                      <span className="text-kd-green">cheaper and saves</span>
                    ) : (
                      <span className={payback <= 5 ? "text-kd-green" : "text-kd-ink"}>{payback < 1 ? `${Math.max(1, Math.round(payback * 12))} months` : `${payback.toFixed(1)} years`}</span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Inverter vs non-inverter ────────────────────────────────────────────── */

const InverterVsFixed = () => {
  const W = 520;
  const H = 150;
  // Illustrative compressor speed over an afternoon (0–100 %), not measured data.
  const fixed = Array.from({ length: 48 }, (_, i) => (i < 8 || i % 8 < 5 ? 100 : 0));
  const inv = Array.from({ length: 48 }, (_, i) => (i < 6 ? 100 : 100 - Math.min(60, (i - 6) * 8) + (i % 6 === 0 ? 6 : 0)));
  const x = (i: number) => 30 + (i / 47) * (W - 40);
  const y = (v: number) => 16 + (1 - v / 100) * (H - 40);
  const step = (vals: number[]) => vals.map((v, i) => `${x(i)},${y(v)} ${x(i + 1 > 47 ? 47 : i + 1)},${y(v)}`).join(" ");
  const smooth = (vals: number[]) => vals.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-2 lg:gap-14">
        <div>
          <Eyebrow tone="blue">Inverter or non-inverter</Eyebrow>
          <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.75rem)]">One runs flat out and stops. The other slows down.</h2>
          <div className="mt-6 border-t-2 border-kd-ink">
            {[
              { t: "Non-inverter", d: "The compressor runs at full speed until the room is cold, switches off, and starts again when it warms up. Lower price; fine for a few hours a day." },
              { t: "Inverter", d: "The compressor pulls the room down at full speed, then slows to hold the temperature. Steadier cooling and fewer units over long hours." },
              { t: "How to choose", d: "If the AC will run most of the day, or most of the year, the running cost table above usually favours an inverter. For a guest room, a non-inverter can be the better buy." },
            ].map((r, i) => (
              <div key={r.t} className="grid grid-cols-[44px_1fr] gap-3 border-b border-border py-5">
                <span className="font-mono text-2xl font-semibold leading-none text-kd-blue">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-bold text-kd-ink">{r.t}</h3>
                  <p className="mt-1 text-[15px] text-kd-body">{r.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <BlueprintPanel className="p-4 sm:p-6 md:p-7">
          <span className="kd-mono text-[11px] text-kd-eyebrow-dark">Compressor speed over an afternoon (illustration)</span>
          <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 h-auto w-full" role="img" aria-label="A non-inverter compressor switching between full speed and off, against an inverter compressor slowing down to a steady low speed">
            {[0, 50, 100].map((v) => (
              <g key={v}>
                <line x1="30" x2={W - 10} y1={y(v)} y2={y(v)} stroke="white" strokeOpacity="0.08" />
                <text x="24" y={y(v) + 3} textAnchor="end" className="fill-kd-on-navy-muted font-mono" fontSize="9">
                  {v}%
                </text>
              </g>
            ))}
            <polyline points={step(fixed)} fill="none" stroke="white" strokeOpacity="0.55" strokeWidth="2" />
            <polyline points={smooth(inv)} fill="none" className="stroke-kd-green" strokeWidth="2.5" />
          </svg>
          <div className="mt-3 flex flex-wrap gap-4 text-[12px] text-kd-on-navy-muted">
            <span className="flex items-center gap-2"><i className="h-0.5 w-5 bg-white/60" /> non-inverter</span>
            <span className="flex items-center gap-2"><i className="h-0.5 w-5 bg-kd-green" /> inverter</span>
          </div>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── Your order: AC + installation + stabilizer ───────────────────────────── */

const stabKva = (ton: number) => (ton <= 1.5 ? 4 : ton <= 2 ? 5 : null);

const Order = ({ acs, slug, setSlug }: { acs: SplitAc[]; slug: string | null; setSlug: (s: string) => void }) => {
  const [stab, setStab] = useState<string>("none");
  const a = acs.find((x) => x.slug === slug) ?? acs[0];
  if (!a) return null;
  const kva = stabKva(a.ton);
  const options = kva ? OUR_PRICES.filter((p) => p.kva === kva) : [];
  const s = options.find((p) => p.brand === stab) ?? null;
  const total = a.price + INSTALL_PRICE + (s?.price ?? 0);
  const lines = [
    { l: `${a.brand} ${a.model}, ${tonLabel(a.ton)}`, v: a.price },
    { l: "Standard installation", v: INSTALL_PRICE },
    ...(s ? [{ l: `${s.brand} ${s.kva} kVA stabilizer, from ${s.lowV} V`, v: s.price }] : []),
  ];
  const msg = `Hi, I'd like to order: ${lines.map((x) => `${x.l} (${inr(x.v)})`).join(", ")}. Total ${inr(total)}.`;
  const byTon = uniq(acs.map((x) => x.ton)).sort((x, y) => x - y);

  return (
    <section id="order" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <Eyebrow tone="blue">Installed price</Eyebrow>
          <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.75rem)]">The AC, fitted, and a stabilizer if your supply needs one</h2>
          <p className="mt-4 max-w-xl text-kd-body">
            Standard installation of a split AC is {inr(INSTALL_PRICE)}. If your voltage drops low in the evening, add a stabilizer that works from 130 V; the{" "}
            <Link to="/products/stabilizers" className="font-semibold text-kd-blue hover:underline">
              stabilizers page
            </Link>{" "}
            explains how to tell.
          </p>
          <div className="mt-6 border-t-2 border-kd-ink">
            {[
              { t: "Send photos", d: "On WhatsApp: the wall for the indoor unit and where the outdoor unit will go." },
              { t: "We confirm", d: "The price, and anything your site needs beyond standard installation, before we come." },
              { t: "We fit it", d: "Then run the AC with you." },
            ].map((r, i) => (
              <div key={r.t} className="grid grid-cols-[44px_1fr] gap-3 border-b border-border py-4">
                <span className="font-mono text-2xl font-semibold leading-none text-kd-blue">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-bold text-kd-ink">{r.t}</h3>
                  <p className="mt-1 text-[15px] text-kd-body">{r.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[16px] border border-kd-ink/10 bg-white p-5 md:p-7">
          <label className="block">
            <span className="kd-mono text-[11px] text-kd-ink/55">Air conditioner</span>
            <select
              value={a.slug}
              onChange={(e) => setSlug(e.target.value)}
              className="mt-2 w-full rounded-[10px] border border-kd-ink/15 bg-white px-3 py-2.5 text-[15px] font-semibold text-kd-ink"
            >
              {byTon.map((t) => (
                <optgroup key={t} label={tonLabel(t)}>
                  {acs
                    .filter((x) => x.ton === t)
                    .map((x) => (
                      <option key={x.slug} value={x.slug}>
                        {x.brand} {x.model}
                        {x.star ? ` · ${x.star} star` : ""} · {inr(x.price)}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>

          <div className="mt-5">
            <span className="kd-mono text-[11px] text-kd-ink/55">Stabilizer{kva ? ` · ${kva} kVA for up to ${kva === 4 ? 1.5 : 2} ton` : ""}</span>
            {kva ? (
              <div className="mt-2 flex flex-wrap gap-2">
                <Chip on={!s} onClick={() => setStab("none")}>
                  None
                </Chip>
                {options.map((p) => (
                  <Chip key={p.brand} on={s?.brand === p.brand} onClick={() => setStab(p.brand)}>
                    {p.brand} · {inr(p.price)}
                  </Chip>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-[14px] text-kd-body">For an AC above 2 ton, ask us which stabilizer to pair with it.</p>
            )}
          </div>

          <dl className="mt-6 border-t-2 border-kd-ink">
            {lines.map((x) => (
              <div key={x.l} className="flex items-baseline justify-between gap-4 border-b border-border py-3">
                <dt className="text-[14px] text-kd-body">{x.l}</dt>
                <dd className="font-semibold tabular-nums text-kd-ink">{inr(x.v)}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 pt-4">
              <dt className="font-display text-lg font-extrabold text-kd-ink">Total</dt>
              <dd className="font-display text-3xl font-extrabold tabular-nums text-kd-ink">{inr(total)}</dd>
            </div>
          </dl>
          <p className="mt-1 text-[12px] text-kd-body">GST included. Free shipping across UP.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Order on WhatsApp
            </a>
            <Link to={productPath(a.slug)} className={kdButton.outline}>
              Buy the AC online
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Brands ──────────────────────────────────────────────────────────────── */

const Brands = ({ acs, onPick }: { acs: SplitAc[]; onPick: (b: string) => void }) => {
  const brands = uniq(acs.map((a) => a.brand))
    .map((b) => {
      const m = acs.filter((a) => a.brand === b);
      const tons = m.map((a) => a.ton);
      return {
        b,
        n: m.length,
        lo: Math.min(...m.map((a) => a.price)),
        hi: Math.max(...m.map((a) => a.price)),
        tons: Math.min(...tons) === Math.max(...tons) ? tonLabel(tons[0]) : `${Math.min(...tons)}–${Math.max(...tons)} ton`,
        inv: m.filter((a) => a.tech === "inverter").length,
      };
    })
    .sort((x, y) => y.n - x.n);
  if (!brands.length) return null;
  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="Brands" title="Who makes what we sell" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {brands.map((x) => (
            <button
              key={x.b}
              type="button"
              onClick={() => onPick(x.b)}
              className="rounded-[16px] border border-kd-ink/10 bg-white p-5 text-left transition-colors hover:border-kd-ink/40"
            >
              <h3 className="font-display text-xl font-extrabold text-kd-ink">{x.b}</h3>
              <p className="mt-1 text-[14px] text-kd-body">
                {x.n} {x.n === 1 ? "model" : "models"} · {x.tons}
                {x.inv ? ` · ${x.inv} inverter` : ""}
              </p>
              <p className="mt-3 font-semibold tabular-nums text-kd-ink">{x.lo === x.hi ? inr(x.lo) : `${inr(x.lo)} – ${inr(x.hi)}`}</p>
              <p className="mt-2 text-[13px] font-semibold text-kd-blue">See {x.b} models →</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── FAQ ─────────────────────────────────────────────────────────────────── */

const Faq = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow tone="blue">FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Split AC questions, answered</h2>
      </div>
      <div className="border-t-2 border-kd-ink">
        {SPLIT_FAQS.map((f) => (
          <details key={f.q} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-display text-lg font-bold text-kd-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="mt-1 h-5 w-5 flex-none text-kd-blue transition-transform group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-kd-body md:text-base">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* ── Page ─────────────────────────────────────────────────────────────────── */

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const SplitAC = () => {
  const { data, isLoading, isError } = useSplitAcs();
  const acs = useMemo(() => data ?? [], [data]);
  const jsonLd = useMemo(() => (acs.length ? jsonLdString(buildSplitAcJsonLd(acs)) : null), [acs]);
  const url = abs(SPLIT_PATH);

  const [room, setRoom] = useState<Room>({ area: 150, ceiling: 10, topFloor: false, sunny: false, people: 2 });
  const [filters, setFilters] = useState<Filters>({ tech: "all", ton: null, brand: null, star: null, sort: "price" });
  const [compare, setCompare] = useState<string[]>([]);
  const [costTon, setCostTon] = useState<number | null>(null);
  const [orderSlug, setOrderSlug] = useState<string | null>(null);

  // Start the order panel on the cheapest model at the sized tonnage.
  useEffect(() => {
    if (orderSlug || !acs.length) return;
    const t = pickTon(roomTons(room), commonTons(acs));
    setOrderSlug(acs.filter((a) => a.ton === t).sort((a, b) => a.price - b.price)[0]?.slug ?? acs[0].slug);
  }, [acs, orderSlug, room]);

  const toggleCompare = (slug: string) =>
    setCompare((c) => (c.includes(slug) ? c.filter((s) => s !== slug) : [...c, slug].slice(-3)));

  return (
    <>
      <Helmet>
        <title>{SPLIT_META.title}</title>
        <meta name="description" content={SPLIT_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={SPLIT_META.title} />
        <meta property="og:description" content={SPLIT_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(SPLIT_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SPLIT_META.title} />
        <meta name="twitter:description" content={SPLIT_META.description} />
        {jsonLd && <script type="application/ld+json">{jsonLd}</script>}
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero
            acs={acs}
            room={room}
            setRoom={setRoom}
            onShow={(ton) => {
              setFilters({ ...filters, ton });
              setCostTon(ton);
              scrollTo("models");
            }}
          />
          <Catalogue
            acs={acs}
            loading={isLoading}
            failed={isError}
            filters={filters}
            setFilters={setFilters}
            compare={compare}
            toggleCompare={toggleCompare}
            onOrder={(slug) => {
              setOrderSlug(slug);
              scrollTo("order");
            }}
          />
          <Compare acs={acs} compare={compare} toggleCompare={toggleCompare} />
          {acs.length > 0 && <RunningCost acs={acs} ton={costTon} setTon={setCostTon} />}
          <MitsubishiLink text="See the full wall split price list, 12% below MRP." />
          <InverterVsFixed />
          {acs.length > 0 && <Order acs={acs} slug={orderSlug} setSlug={setOrderSlug} />}
          <Brands
            acs={acs}
            onPick={(brand) => {
              setFilters({ ...filters, brand });
              scrollTo("models");
            }}
          />
          <Faq />

          <section className="pb-12 md:pb-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Not sure which one?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Tell us the room, we'll pick three</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    Send the room size, the floor, and roughly how many hours a day you'll run it. We'll reply with a model from each price band and the installed price.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={whatsappLink("Hi, I need help choosing a split AC.")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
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
        <CompareBar count={compare.length} clear={() => setCompare([])} />
      </div>
    </>
  );
};

export default SplitAC;
