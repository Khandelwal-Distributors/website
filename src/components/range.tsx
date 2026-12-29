// Small pieces shared by the product-range pages (water coolers, air curtains, fans, freezers).
import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Phone, Plus } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, kdButton } from "@/components/kd";
import { AREAS, areaPath } from "@/data/areas";
import { BULK_ONLY, RATES } from "@/data/rates";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  image: string;
  ogImage: string;
}

export const PageHead = ({ meta, jsonLd }: { meta: PageMeta; jsonLd: unknown }) => (
  <Helmet>
    <title>{meta.title}</title>
    <meta name="description" content={meta.description} />
    <link rel="canonical" href={abs(meta.path)} />
    <meta property="og:type" content="website" />
    <meta property="og:title" content={meta.title} />
    <meta property="og:description" content={meta.description} />
    <meta property="og:url" content={abs(meta.path)} />
    <meta property="og:image" content={abs(meta.ogImage)} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={meta.title} />
    <meta name="twitter:description" content={meta.description} />
    <script type="application/ld+json">{jsonLdString(jsonLd)}</script>
  </Helmet>
);

export const Crumbs = ({ name, onDark }: { name: string; onDark?: boolean }) => (
  <nav aria-label="Breadcrumb" className={cn("kd-mono mb-5 text-[11px]", onDark ? "text-kd-on-navy-muted" : "text-kd-ink/55")}>
    <Link to="/" className="hover:underline">Home</Link>
    <span className="mx-2">/</span>
    <Link to="/products" className="hover:underline">Products</Link>
    <span className="mx-2">/</span>
    <span className={onDark ? "text-white" : "text-kd-blue"}>{name}</span>
  </nav>
);

/** Our price when there is one in src/data/rates.ts, otherwise a WhatsApp enquiry for that model. */
export const Price = ({ id, name, className }: { id: string; name: string; className?: string }) => (
  <a href={whatsappLink(`Hi, I'd like ${RATES[id] ? "to order" : "a price for"} the ${name}.`)} target="_blank" rel="noopener noreferrer" className={cn("whitespace-nowrap text-[13px] font-semibold text-kd-blue hover:underline", className)}>
    {RATES[id] ? (
      <>
        ₹{RATES[id].toLocaleString("en-IN")} <span className="font-normal text-kd-body">incl. GST{BULK_ONLY.has(id) && ", bulk orders"}</span>
      </>
    ) : (
      <>
        Get a price<span className="sr-only"> for the {name}</span>
      </>
    )}
  </a>
);

export interface SpecRow {
  id: string;
  /** Name used in the price enquiry. */
  name: string;
  /** First cell, shown as the row heading. */
  head: ReactNode;
  cells: ReactNode[];
}

/** Specification table: the model column stays in view while the rest scrolls on a phone. */
export const SpecTable = ({ caption, columns, rows, price = true, className }: { caption: string; columns: string[]; rows: SpecRow[]; price?: boolean; className?: string }) => (
  <div className={cn("relative min-w-0 overflow-x-auto", className)}>
    <table className="w-full text-left text-[14px] tabular-nums text-kd-body">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b-2 border-kd-ink text-[12px] text-kd-ink/60">
          {columns.map((c, i) => (
            <th key={c} scope="col" className={cn("whitespace-nowrap py-2.5 pr-5 align-bottom font-normal", i === 0 && "sticky left-0 bg-white")}>
              {c}
            </th>
          ))}
          {price && <th scope="col" className="hidden py-2.5 text-right align-bottom font-normal sm:table-cell">Price</th>}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id} className="border-b border-kd-ink/10">
            <th scope="row" className="sticky left-0 whitespace-nowrap bg-white py-2.5 pr-5 font-display font-bold text-kd-ink">
              {r.head}
              {price && <Price id={r.id} name={r.name} className="mt-0.5 block font-sans sm:hidden" />}
            </th>
            {r.cells.map((c, i) => (
              <td key={i} className="whitespace-nowrap py-2.5 pr-5">{c}</td>
            ))}
            {price && (
              <td className="hidden py-2.5 text-right sm:table-cell">
                <Price id={r.id} name={r.name} />
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const FaqSection = ({ title, faqs, children }: { title: string; faqs: { q: string; a: string }[]; children?: ReactNode }) => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">{title}</h2>
        {children}
      </div>
      <div className="border-t-2 border-kd-ink">
        {faqs.map((f) => (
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

/** Closing call to action, with the cities we deliver to. */
export const EnquirePanel = ({ title, text, message }: { title: string; text: string; message: string }) => (
  <section className="py-12 md:py-20">
    <div className="container mx-auto px-4">
      <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
        <div>
          <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">{title}</h2>
          <p className="mt-3 max-w-xl text-kd-on-navy-muted">{text}</p>
          <p className="mt-5 max-w-xl text-[14px] text-kd-on-navy-muted">
            We supply Bareilly and the cities around it:{" "}
            {AREAS.map((a, i) => (
              <span key={a.slug}>
                <Link to={areaPath(a)} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">{a.name}</Link>
                {i < AREAS.length - 2 ? ", " : i === AREAS.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp us
          </a>
          <a href={`tel:${SITE.phone.tel}`} className={kdButton.ghost}>
            <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phone.display}
          </a>
        </div>
      </BlueprintPanel>
    </div>
  </section>
);

/** Range slider with its value beside the label. */
export const Slider = ({ label, value, display, min, max, step = 1, onChange }: { label: string; value: number; display: string; min: number; max: number; step?: number; onChange: (n: number) => void }) => (
  <label className="block">
    <span className="flex items-baseline justify-between gap-3">
      <span className="text-[14px]">{label}</span>
      <span className="font-display text-lg font-extrabold tabular-nums">{display}</span>
    </span>
    <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={display} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 w-full accent-[hsl(var(--kd-sky))]" />
  </label>
);

export const Pill = ({ on, onClick, children, onDark }: { on: boolean; onClick: () => void; children: ReactNode; onDark?: boolean }) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={onClick}
    className={cn(
      "rounded-full border px-3.5 py-1.5 text-[14px] font-semibold transition-colors",
      onDark
        ? on ? "border-white bg-white text-kd-navy" : "border-white/25 text-white hover:border-white/60"
        : on ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40",
    )}
  >
    {children}
  </button>
);
