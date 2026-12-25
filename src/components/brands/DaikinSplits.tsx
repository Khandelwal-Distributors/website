import { Fragment, useState } from "react";
import { ChevronDown } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { SectionHeading } from "@/components/kd";
import {
  BEE_HOURS, DAIKIN_COST_SIZES, DAIKIN_SIZES, DAIKIN_SPLITS, DAIKIN_SPLIT_GROUPS, DK_IMG, daikinCostModels, daikinSpecs, isFixedSpeed, type DaikinSplit,
} from "@/data/daikin-split";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const askFor = (m: DaikinSplit) =>
  whatsappLink(m.price ? `Hi, I'd like the Daikin ${m.model} (${m.ton} ton) at ${inr(m.price)}. Is it in stock?` : `Hi, what is your price for the Daikin ${m.model} (${m.ton} ton)?`);
const chip = (on: boolean) =>
  cn("rounded-full border px-3.5 py-1.5 text-[14px] font-semibold tabular-nums transition-colors", on ? "border-kd-navy bg-kd-navy text-white" : "border-kd-ink/20 bg-white text-kd-ink hover:border-kd-ink/50");

/* ── Range and prices ─────────────────────────────────────────────────────── */

const Specs = ({ m }: { m: DaikinSplit }) => (
  <div className={cn("grid gap-6", m.label && "sm:grid-cols-[130px_1fr]")}>
    {m.label && <img src={`${DK_IMG}/label-${m.label}.webp`} alt={`BEE star label 2026-27 for the ${m.storeModel ?? m.model}: ${m.star} star, ISEER ${m.iseer}`} loading="lazy" className="w-[130px] self-start rounded-[8px]" />}
    <div>
      <dl className="grid gap-x-8 md:grid-cols-2">
        {daikinSpecs(m).map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-b border-kd-ink/10 py-2 text-[14px]">
            <dt className="text-kd-ink/60">{k}</dt>
            <dd className="text-right text-kd-ink">{v}</dd>
          </div>
        ))}
      </dl>
      {m.storeModel && <p className="mt-3 text-[13px] text-kd-ink/60">Specifications are for the {m.storeModel}, the version of this model on Daikin's store.</p>}
      {!m.watts && <p className="mt-3 text-[13px] text-kd-ink/60">Ask us for the full specifications of this model.</p>}
    </div>
  </div>
);

export const DaikinSplitRange = () => {
  const [size, setSize] = useState<string | null>(null);
  const [star, setStar] = useState<number | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const match = DAIKIN_SIZES.find((s) => s.id === size);
  const shown = DAIKIN_SPLITS.filter((m) => (!match || match.has(m.ton)) && (star === null || m.star === star));
  const stars = [...new Set(DAIKIN_SPLITS.map((m) => m.star))].sort((a, b) => b - a);
  return (
    <section id="splits" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading title="Wall splits and prices" lead={`${DAIKIN_SPLITS.length} models with the 2026 star label. Prices are for the indoor and outdoor unit, with GST. Installation is extra.`} />
        <div className="mb-8 flex flex-wrap gap-x-6 gap-y-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Size">
            <button type="button" aria-pressed={size === null} onClick={() => setSize(null)} className={chip(size === null)}>All sizes</button>
            {DAIKIN_SIZES.map((s) => (
              <button key={s.id} type="button" aria-pressed={size === s.id} onClick={() => setSize(s.id)} className={chip(size === s.id)}>{s.label}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Star rating">
            <button type="button" aria-pressed={star === null} onClick={() => setStar(null)} className={chip(star === null)}>Any star</button>
            {stars.map((s) => (
              <button key={s} type="button" aria-pressed={star === s} onClick={() => setStar(s)} className={chip(star === s)}>{s} star</button>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          {DAIKIN_SPLIT_GROUPS.filter((g) => shown.some((m) => m.group === g.id)).map((g) => (
            <div key={g.id} id={`split-${g.id}`} className="grid scroll-mt-28 overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white lg:grid-cols-[320px_1fr]">
              <div className="border-b border-kd-ink/10 p-5 lg:border-b-0 lg:border-r">
                {g.image && <img src={`${DK_IMG}/${g.image}.webp`} alt={`Daikin ${g.name} indoor unit`} loading="lazy" className="mb-5 h-auto w-full max-w-[280px]" />}
                <h3 className="font-display text-lg font-extrabold leading-tight text-kd-ink">{g.name}</h3>
                <p className="mt-1.5 text-[14px] leading-snug text-kd-body">{g.note}</p>
              </div>
              <table className="w-full self-start text-left text-[15px] tabular-nums">
                <thead>
                  <tr className="border-b border-kd-ink/15 text-[13px] text-kd-ink/55">
                    <th scope="col" className="py-3 pl-5 pr-2 font-normal">Model</th>
                    <th scope="col" className="hidden px-2 py-3 font-normal sm:table-cell">Efficiency</th>
                    <th scope="col" className="hidden px-2 py-3 text-right font-normal sm:table-cell">MRP</th>
                    <th scope="col" className="px-2 py-3 text-right font-normal">Our price</th>
                    <th scope="col" className="py-3 pr-4"><span className="sr-only">Enquire</span></th>
                  </tr>
                </thead>
                <tbody>
                  {shown.filter((m) => m.group === g.id).map((m) => (
                    <Fragment key={m.id}>
                      <tr className={cn("border-kd-ink/10", open !== m.id && "border-b last:border-0")}>
                        <th scope="row" className="py-3 pl-5 pr-2 font-normal">
                          <button type="button" aria-expanded={open === m.id} onClick={() => setOpen(open === m.id ? null : m.id)} className="group text-left">
                            <span className="flex items-center gap-1 font-display font-bold text-kd-ink group-hover:text-kd-blue">
                              {m.model}
                              <ChevronDown className={cn("h-4 w-4 flex-none text-kd-blue transition-transform", open === m.id && "rotate-180")} aria-hidden="true" />
                            </span>
                            <span className="block text-[13px] text-kd-ink/60">
                              {m.ton} ton<span className="sm:hidden">, {m.star} star</span>
                              {m.quiet && <span className="hidden sm:inline">, from {m.quiet} dB</span>}
                            </span>
                          </button>
                        </th>
                        <td className="hidden px-2 py-3 text-[14px] sm:table-cell">
                          {m.star} star
                          {m.iseer && <span className="block text-[12.5px] text-kd-ink/60">ISEER {m.iseer}</span>}
                        </td>
                        <td className="hidden whitespace-nowrap px-2 py-3 text-right text-kd-ink/60 line-through sm:table-cell">{inr(m.mrp)}</td>
                        <td className="whitespace-nowrap px-2 py-3 text-right">
                          {m.price ? <span className="font-display text-[17px] font-extrabold text-kd-ink">{inr(m.price)}</span> : <span className="text-[14px] text-kd-ink/60">Ask us</span>}
                          <span className="block text-[12px] text-kd-ink/60 line-through sm:hidden">{inr(m.mrp)}</span>
                        </td>
                        <td className="py-3 pl-1 pr-4 text-right">
                          <a href={askFor(m)} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${m.model} on WhatsApp`} className="inline-grid h-10 w-10 place-items-center rounded-full bg-kd-green/10 text-kd-green transition-colors hover:bg-kd-green hover:text-white">
                            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </td>
                      </tr>
                      {open === m.id && (
                        <tr className="border-b border-kd-ink/10 last:border-0">
                          <td colSpan={5} className="px-5 pb-6 pt-1"><Specs m={m} /></td>
                        </tr>
                      )}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          {!shown.length && <p className="text-[16px] text-kd-body">Daikin has no model in this size and star rating. Try another combination.</p>}
        </div>
        <p className="mt-5 max-w-3xl text-[13px] leading-relaxed text-kd-ink/60">
          Sizes are the names Daikin uses. Many 1.5 ton models are rated at 5,000 W, which is 1.42 TR. Open a model to see its exact capacity. Photos show the series and may differ slightly from the exact model.
        </p>
      </div>
    </section>
  );
};

/* ── Cost to own: price plus electricity ──────────────────────────────────── */

const Slider = ({ id, label, value, show, min, max, step = 1, set }: { id: string; label: string; value: number; show: string; min: number; max: number; step?: number; set: (n: number) => void }) => (
  <div>
    <label htmlFor={id} className="flex items-baseline justify-between text-[15px] text-kd-body">{label} <strong className="font-display text-2xl text-kd-ink">{show}</strong></label>
    <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="mt-2 w-full accent-[hsl(var(--kd-blue))]" />
  </div>
);

export const DaikinCostToOwn = () => {
  const [ton, setTon] = useState(1.5);
  const [hours, setHours] = useState(1600);
  const [years, setYears] = useState(7);
  const [tariff, setTariff] = useState(7);
  const rows = daikinCostModels(ton)
    .map((m) => ({ m, power: ((m.units! * hours) / BEE_HOURS) * tariff * years }))
    .map((r) => ({ ...r, total: r.power + r.m.price! }))
    .sort((a, b) => a.total - b.total);
  const max = Math.max(...rows.map((r) => r.total));
  const best = rows[0];
  const cheapest = rows.reduce((a, b) => (b.m.price! < a.m.price! ? b : a));
  return (
    <section id="cost" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading title="Which one costs least to own?" lead="Our price plus the electricity it uses, over the years you plan to keep it." />
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div className="space-y-7">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Size">
              {DAIKIN_COST_SIZES.map((t) => (
                <button key={t} type="button" aria-pressed={ton === t} onClick={() => setTon(t)} className={chip(ton === t)}>{t} ton</button>
              ))}
            </div>
            <Slider id="dk-hours" label="Hours a year" value={hours} show={hours.toLocaleString("en-IN")} min={400} max={4000} step={100} set={setHours} />
            <Slider id="dk-years" label="Years of use" value={years} show={String(years)} min={1} max={12} set={setYears} />
            <Slider id="dk-rate" label="Rate per unit" value={tariff} show={`₹${tariff}`} min={4} max={12} step={0.5} set={setTariff} />
            <p className="rounded-[14px] bg-kd-soft p-5 text-[16px] leading-relaxed text-kd-ink" aria-live="polite">
              {best.m.id === cheapest.m.id ? (
                <>The <strong>{best.m.model}</strong> has the lowest price and also costs least over {years} {years === 1 ? "year" : "years"}: {inr(best.total)}.</>
              ) : (
                <>The <strong>{best.m.model}</strong> costs least over {years} {years === 1 ? "year" : "years"}: {inr(best.total)}. The {cheapest.m.model} is {inr(best.m.price! - cheapest.m.price!)} cheaper to buy but costs {inr(cheapest.total - best.total)} more in the end.</>
              )}
            </p>
          </div>
          <div>
            <div className="mb-5 flex gap-6 text-[14px] text-kd-body">
              <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-[3px] bg-kd-blue" aria-hidden="true" />Our price</span>
              <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-[3px] bg-kd-orange" aria-hidden="true" />Electricity</span>
            </div>
            <ul className="space-y-4">
              {rows.map(({ m, power, total }) => (
                <li key={m.id}>
                  <div className="flex items-baseline justify-between gap-4 text-[15px]">
                    <span className="text-kd-ink/70"><strong className="font-display text-kd-ink">{m.model}</strong> {m.star} star{isFixedSpeed(m) && ", fixed speed"}</span>
                    <span className="font-display text-lg font-extrabold tabular-nums text-kd-ink">{inr(total)}</span>
                  </div>
                  <div className="mt-1.5 flex h-4 gap-0.5" title={`Price ${inr(m.price!)}, electricity ${inr(power)}`}>
                    <div className="bg-kd-blue transition-[width] duration-300" style={{ width: `${(m.price! / max) * 100}%` }} />
                    <div className="rounded-r-[4px] bg-kd-orange transition-[width] duration-300" style={{ width: `${(power / max) * 100}%` }} />
                  </div>
                  <p className="mt-1 text-[13px] tabular-nums text-kd-ink/60">{inr(m.price!)} to buy, {inr(power)} for electricity</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-kd-ink/60">
          An estimate, scaled from Daikin's rated units at {BEE_HOURS.toLocaleString("en-IN")} hours a year. Installation, service and repairs are not included. Rated cooling differs a little between models: here it runs from {Math.min(...rows.map((r) => r.m.watts!)).toLocaleString("en-IN")} to {Math.max(...rows.map((r) => r.m.watts!)).toLocaleString("en-IN")} W.
        </p>
      </div>
    </section>
  );
};
