import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowRight, Check, Phone, ShoppingCart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeVideos from "@/components/YouTubeVideos";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Eyebrow, kdButton } from "@/components/kd";
import { ShopCard, ShopImage } from "@/components/shop/ShopCard";
import { useProduct, useShopProducts, type Product } from "@/hooks/useProducts";
import { buildShopProductJsonLd, formatUpdated } from "@/seo/shop-product";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { cleanFeatures, derive, inr, installPrice, installText, specEntries, techText, tonText, typeInfo } from "@/lib/shop";
import { yearlyUnits } from "@/data/split-ac";
import { OUR_PRICES } from "@/data/stabilizers";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const Skeleton = () => (
  <div className="container mx-auto grid animate-pulse gap-8 px-4 py-10 lg:grid-cols-2">
    <div className="aspect-square rounded-[16px] bg-kd-soft" />
    <div className="space-y-4">
      <div className="h-5 w-1/3 rounded bg-kd-soft" />
      <div className="h-12 w-3/4 rounded bg-kd-soft" />
      <div className="h-24 rounded bg-kd-soft" />
      <div className="h-40 rounded bg-kd-soft" />
    </div>
  </div>
);

/* ── Running cost for models with a published ISEER ──────────────────────── */

const RunningCost = ({ product }: { product: Product }) => {
  const d = derive(product);
  const [hours, setHours] = useState(8);
  const [tariff, setTariff] = useState(7);
  const days = 180;
  const units = yearlyUnits(d, hours, days);
  if (!units) return null;
  return (
    <div className="rounded-[16px] border border-kd-ink/10 p-5 md:p-6">
      <p className="kd-mono text-[11px] text-kd-ink/55">Running cost estimate · ISEER {d.iseer}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {[
          { l: "Hours a day", v: hours, set: setHours, min: 2, max: 20, step: 1, unit: "h" },
          { l: "Rate per unit (your bill)", v: tariff, set: setTariff, min: 4, max: 12, step: 0.5, unit: "₹" },
        ].map((s) => (
          <label key={s.l} className="block">
            <span className="flex items-baseline justify-between">
              <span className="kd-mono text-[10px] text-kd-ink/45">{s.l}</span>
              <span className="font-display text-lg font-extrabold tabular-nums text-kd-ink">
                {s.v}
                <span className="ml-1 text-[12px] font-semibold text-kd-body">{s.unit}</span>
              </span>
            </span>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.v} onChange={(e) => s.set(Number(e.target.value))} className="mt-1 w-full accent-[hsl(var(--kd-blue))]" />
          </label>
        ))}
      </div>
      <p className="mt-4 font-display text-3xl font-extrabold tabular-nums text-kd-ink">
        {inr(units * tariff)} <span className="text-base font-semibold text-kd-body">a season</span>
      </p>
      <p className="mt-1 text-[12px] text-kd-body">
        About {Math.round(units).toLocaleString("en-IN")} units over {days} days: rated cooling × hours ÷ ISEER. Real use depends on the room and the weather.
      </p>
    </div>
  );
};

/* ── Page ─────────────────────────────────────────────────────────────────── */

export default function ProductDetail() {
  const { slug = "" } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useProduct(slug);
  const { data: all = [] } = useShopProducts();
  const [img, setImg] = useState(0);

  const related = useMemo(() => {
    if (!product) return { sizes: [] as Product[], alts: [] as Product[] };
    const same = all.filter((p) => p.id !== product.id && p.ac_type === product.ac_type);
    const sizes = product.series ? same.filter((p) => p.brand === product.brand && p.series === product.series).sort((a, b) => a.tonnage - b.tonnage) : [];
    const alts = same
      .filter((p) => !sizes.includes(p) && Math.abs(Number(p.tonnage) - Number(product.tonnage)) <= 0.2)
      .sort((a, b) => Math.abs(a.price - product.price) - Math.abs(b.price - product.price))
      .slice(0, 4);
    return { sizes, alts };
  }, [all, product]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <Skeleton />
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-20 text-center">
          <Eyebrow tone="blue" className="justify-center">Not found</Eyebrow>
          <h1 className="kd-display text-[clamp(2rem,4vw,3rem)]">This product isn't in the shop any more</h1>
          <p className="mx-auto mt-4 max-w-md text-kd-body">It may have been replaced by a newer model. Browse the shop, or ask us for it on WhatsApp.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/shop" className={kdButton.dark}>
              Go to the shop <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={whatsappLink(`Hi, I'm looking for ${slug.replace(/-/g, " ")}.`)} target="_blank" rel="noopener noreferrer" className={kdButton.outline}>
              Ask on WhatsApp
            </a>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const d = derive(product);
  const type = typeInfo(product.ac_type);
  const images = (product.image_urls ?? []).filter(Boolean);
  const specs = specEntries(product.specifications);
  const features = cleanFeatures(product.features);
  const reference = Object.entries(product.specifications ?? {}).find(([k]) => /reference/i.test(k))?.[1] as string | undefined;
  const install = installPrice(product.ac_type);
  const kva = product.ac_type === "split" ? (product.tonnage <= 1.5 ? 4 : product.tonnage <= 2 ? 5 : null) : null;
  const stabs = kva ? OUR_PRICES.filter((p) => p.kva === kva) : [];
  const url = abs(`/product/${product.slug}`);
  const title = product.seo_title || `${product.name} (${product.model})`;
  const description =
    product.seo_description || `${product.name}, model ${product.model}, at ${inr(product.price)} incl. GST. Free shipping across UP.`;
  const buy = () => navigate("/checkout", { state: { product } });
  const waText = `Hi, I'd like to order the ${product.brand} ${product.model} (${product.name}) at ${inr(product.price)}.`;

  const keyFacts = [
    { l: "Capacity", v: tonText(product.tonnage) || null },
    { l: "BEE rating", v: d.star ? `${d.star} star` : null },
    { l: "Compressor", v: techText(d.tech) },
    { l: "ISEER", v: d.iseer ? String(d.iseer) : null },
    { l: "Cooling", v: d.capacityW ? `${(d.capacityW / 1000).toFixed(2)} kW` : null },
    { l: "Refrigerant", v: d.refrigerant },
    { l: "Mode", v: d.heatCool ? "Hot & cold" : null },
    { l: "Warranty", v: product.warranty_years > 0 ? `${product.warranty_years} years` : null },
  ].filter((x) => x.v);

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        {images[0] && <meta property="og:image" content={images[0]} />}
        <meta property="product:price:amount" content={String(product.price)} />
        <meta property="product:price:currency" content="INR" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script type="application/ld+json">{jsonLdString(buildShopProductJsonLd(product))}</script>
      </Helmet>

      <div className="min-h-screen bg-background pb-20 lg:pb-0">
        <Header />
        <main>
          <section className="border-b border-kd-ink/10">
            <div className="container mx-auto px-4 pb-10 pt-6 md:pb-14 md:pt-10">
              <nav aria-label="Breadcrumb" className="kd-mono mb-6 text-[11px] text-kd-ink/50">
                <Link to="/" className="hover:text-kd-ink">Home</Link>
                <span className="mx-2">/</span>
                <Link to="/shop" className="hover:text-kd-ink">Shop</Link>
                {type && (
                  <>
                    <span className="mx-2">/</span>
                    <Link to={`/shop?type=${type.id}`} className="hover:text-kd-ink">{type.plural}</Link>
                  </>
                )}
                <span className="mx-2">/</span>
                <span className="text-kd-blue">{d.model}</span>
              </nav>

              <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
                {/* Gallery */}
                <div>
                  <ShopImage
                    src={images[img] ?? null}
                    alt={`${product.brand} ${product.model}`}
                    label={`${product.brand} ${product.model}`}
                    className="aspect-[4/3] rounded-[20px] border border-kd-ink/10 p-6 md:p-10"
                  />
                  {images.length > 1 && (
                    <div className="mt-3 flex gap-2 overflow-x-auto">
                      {images.map((u, i) => (
                        <button
                          key={u}
                          type="button"
                          onClick={() => setImg(i)}
                          aria-label={`Photo ${i + 1}`}
                          aria-pressed={i === img}
                          className={cn("h-20 w-24 flex-none overflow-hidden rounded-[10px] border-2 bg-white p-1.5", i === img ? "border-kd-blue" : "border-kd-ink/10")}
                        >
                          <img src={u} alt="" referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-contain" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Buy box */}
                <div>
                  <p className="kd-mono text-[11px] text-kd-blue">
                    {product.brand}
                    {d.series ? ` · ${d.series}` : ""}
                    {type ? ` · ${type.label}` : ""}
                  </p>
                  <h1 className="kd-display mt-2 text-[clamp(1.75rem,3.6vw,2.75rem)]">{product.name}</h1>
                  <p className="kd-mono mt-2 text-[12px] text-kd-ink/55">Model {d.model}</p>

                  {keyFacts.length > 0 && (
                    <dl className="mt-6 grid grid-cols-2 overflow-hidden rounded-[14px] border border-kd-ink/10 bg-white sm:grid-cols-4">
                      {keyFacts.slice(0, 8).map((x) => (
                        <div key={x.l} className="-mb-px -mr-px border-b border-r border-kd-ink/10 p-3">
                          <dt className="kd-mono text-[10px] text-kd-ink/45">{x.l}</dt>
                          <dd className="mt-0.5 text-[15px] font-bold text-kd-ink">{x.v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <div className="mt-6 rounded-[16px] bg-kd-soft p-5 md:p-6">
                    <p className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-none tabular-nums text-kd-ink">{inr(product.price)}</p>
                    <p className="mt-1 text-[13px] text-kd-body">Inclusive of GST</p>
                    <ul className="mt-4 grid gap-1.5 text-[14px] text-kd-ink">
                      <li className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 flex-none text-kd-green" aria-hidden="true" /> Free shipping across UP
                      </li>
                      <li className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 flex-none text-kd-green" aria-hidden="true" />
                        <span>
                          Returns within 5 days of delivery ·{" "}
                          <Link to="/refund-policy" className="font-semibold text-kd-blue hover:underline">
                            policy
                          </Link>
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 flex-none text-kd-green" aria-hidden="true" /> {installText(product.ac_type)}
                      </li>
                    </ul>
                    {install && (
                      <p className="mt-3 border-t border-kd-ink/10 pt-3 text-[14px] text-kd-body">
                        Installed: <span className="font-bold tabular-nums text-kd-ink">{inr(product.price + install)}</span>
                      </p>
                    )}
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {product.in_stock === false ? (
                        <a href={whatsappLink(`Hi, when will the ${product.brand} ${product.model} be in stock?`)} target="_blank" rel="noopener noreferrer" className={cn(kdButton.dark, "justify-center sm:col-span-2")}>
                          Out of stock: ask when
                        </a>
                      ) : (
                        <button type="button" onClick={buy} className={cn(kdButton.primary, "justify-center sm:col-span-2")}>
                          <ShoppingCart className="h-4 w-4" aria-hidden="true" /> Buy now
                        </button>
                      )}
                      <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className={cn(kdButton.outline, "justify-center bg-white")}>
                        <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Order on WhatsApp
                      </a>
                      <a href={`tel:${SITE.phone.tel}`} className={cn(kdButton.outline, "justify-center bg-white")}>
                        <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phone.display}
                      </a>
                    </div>
                    {product.updated_at && (
                      <p className="mt-4 text-[12px] text-kd-body">
                        Price last updated <time dateTime={product.updated_at}>{formatUpdated(product.updated_at)}</time>
                      </p>
                    )}
                  </div>

                  {related.sizes.length > 0 && (
                    <div className="mt-6">
                      <p className="kd-mono text-[10px] text-kd-ink/45">Other sizes in this series</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="rounded-full border border-kd-ink bg-kd-ink px-3 py-1.5 text-[13px] font-semibold text-white">{tonText(product.tonnage)}</span>
                        {related.sizes.map((p) => (
                          <Link key={p.id} to={`/product/${p.slug}`} className="rounded-full border border-kd-ink/15 px-3 py-1.5 text-[13px] font-semibold text-kd-ink hover:border-kd-ink/40">
                            {tonText(p.tonnage)} · {inr(p.price)}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Details */}
          <section className="py-12 md:py-20">
            <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
              <div>
                {product.description && (
                  <>
                    <Eyebrow tone="blue">About this model</Eyebrow>
                    <p className="max-w-2xl text-[16px] leading-relaxed text-kd-body">{product.description}</p>
                  </>
                )}
                {features.length > 0 && (
                  <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {features.map((f) => (
                      <li key={f} className="flex gap-2 text-[15px] text-kd-ink">
                        <Check className="mt-1 h-4 w-4 flex-none text-kd-blue" aria-hidden="true" /> {f}
                      </li>
                    ))}
                  </ul>
                )}

                {specs.length > 0 && (
                  <div className="mt-10">
                    <h2 className="font-display text-2xl font-extrabold text-kd-ink">Specifications</h2>
                    <dl className="mt-4 border-t-2 border-kd-ink">
                      {specs.map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4 border-b border-border py-3 text-[14px]">
                          <dt className="text-kd-body">{k.replace(/_/g, " ")}</dt>
                          <dd className="font-semibold text-kd-ink">{String(v)}</dd>
                        </div>
                      ))}
                    </dl>
                    {reference && <p className="mt-3 text-[12px] text-kd-body">Note: {reference}.</p>}
                  </div>
                )}
              </div>

              <div className="grid content-start gap-4">
                <RunningCost product={product} />
                {stabs.length > 0 && (
                  <div className="rounded-[16px] border border-kd-ink/10 p-5 md:p-6">
                    <p className="kd-mono text-[11px] text-kd-ink/55">Low voltage at home?</p>
                    <p className="mt-2 text-[15px] text-kd-body">
                      A {kva} kVA stabilizer that works from 130 V suits this AC. Our prices, GST included:
                    </p>
                    <ul className="mt-3 grid gap-2">
                      {stabs.map((s) => (
                        <li key={s.brand} className="flex items-center justify-between rounded-[10px] bg-kd-soft px-4 py-2.5 text-[14px]">
                          <span className="font-semibold text-kd-ink">{s.brand}</span>
                          <span className="font-bold tabular-nums text-kd-ink">{inr(s.price)}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/products/stabilizers" className="mt-3 inline-block text-[13px] font-semibold text-kd-blue hover:underline">
                      Do I need one? →
                    </Link>
                  </div>
                )}
                {type && (
                  <Link to={type.page} className="group flex items-center justify-between gap-4 rounded-[16px] border border-kd-ink/10 p-5 transition-colors hover:border-kd-ink/40 md:p-6">
                    <span>
                      <span className="kd-mono block text-[11px] text-kd-ink/55">Guide</span>
                      <span className="mt-1 block font-display text-lg font-extrabold text-kd-ink">
                        {product.ac_type === "split" ? "Room sizer, running cost and every split side by side" : `How to choose a ${type.label.toLowerCase()}`}
                      </span>
                    </span>
                    <ArrowRight className="h-5 w-5 flex-none text-kd-blue transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </section>

          {related.alts.length > 0 && (
            <section className="bg-kd-soft py-12 md:py-20">
              <div className="container mx-auto px-4">
                <Eyebrow tone="blue">Similar size</Eyebrow>
                <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Other options around {tonText(product.tonnage)}</h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {related.alts.map((p) => (
                    <ShopCard key={p.id} product={p} compact />
                  ))}
                </div>
              </div>
            </section>
          )}

          <YouTubeVideos category="products" title="Product videos" description="Demonstrations and installation." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Questions before you buy?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Ask us about the {d.model}</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">Tell us the room or the site, and we'll confirm it's the right unit before you pay.</p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={whatsappLink(`Hi, I have a question about the ${product.brand} ${product.model}.`)} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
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

        {/* Mobile buy bar */}
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-kd-ink/10 bg-white px-4 py-3 lg:hidden">
          <span>
            <span className="block font-display text-xl font-extrabold tabular-nums text-kd-ink">{inr(product.price)}</span>
            <span className="text-[11px] text-kd-body">incl. GST</span>
          </span>
          {product.in_stock === false ? (
            <a href={whatsappLink(`Hi, when will the ${product.brand} ${product.model} be in stock?`)} target="_blank" rel="noopener noreferrer" className={kdButton.dark}>
              Ask when
            </a>
          ) : (
            <button type="button" onClick={buy} className={kdButton.primary}>
              <ShoppingCart className="h-4 w-4" aria-hidden="true" /> Buy now
            </button>
          )}
        </div>
      </div>
    </>
  );
}
