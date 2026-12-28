import { useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BRANDS, DISCIPLINES, IconTile, kdButton } from "@/components/kd";
import { EnquirePanel, PageHead } from "@/components/range";
import { CATEGORY_INFO } from "@/data/categories";
import { BUSINESS_ID, abs, breadcrumbNode, graph } from "@/lib/product-jsonld";

const META = {
  path: "/products",
  title: "AC, HVAC & Cooling Products in Bareilly | All Categories",
  description: "Every system we supply in Bareilly and West UP: ACs, VRV, chillers, heat pumps, ventilation, exhaust fans, air curtains, freezers, water coolers and pumps.",
  image: "/og/products-hero-bg.jpg",
  ogImage: "/og/products-hero-bg.jpg",
};

const CATEGORIES = DISCIPLINES.flatMap((d) => d.categories);

const buildJsonLd = () => {
  const list = `${abs(META.path)}#categories`;
  return graph([
    { "@type": "CollectionPage", "@id": `${abs(META.path)}#webpage`, url: abs(META.path), name: META.title, description: META.description, inLanguage: "en-IN", about: { "@id": BUSINESS_ID }, breadcrumb: { "@id": `${abs(META.path)}#breadcrumb` }, mainEntity: { "@id": list } },
    breadcrumbNode(META.path, [{ name: "Home", path: "/" }, { name: "Products", path: META.path }]),
    { "@type": "ItemList", "@id": list, name: "Product categories", numberOfItems: CATEGORIES.length, itemListElement: CATEGORIES.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: abs(c.path) })) },
  ]);
};

const Products = () => {
  const jsonLd = useMemo(buildJsonLd, []);
  return (
    <>
      <PageHead meta={META} jsonLd={jsonLd} />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <section className="border-b border-kd-ink/10 bg-kd-soft">
            <div className="container mx-auto px-4 pb-10 pt-10 md:pb-14 md:pt-16">
              <h1 className="kd-display max-w-4xl text-[clamp(2.4rem,6vw,4.75rem)] text-kd-ink">AC, HVAC and cooling products in Bareilly</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-kd-body md:text-lg">
                {CATEGORIES.length} categories, from a window AC to a hospital chiller plant. We size, supply, install and service them across Bareilly, Rohilkhand and West UP.
              </p>
              <nav aria-label="Product groups" className="mt-7 flex flex-wrap gap-3">
                {DISCIPLINES.map((d) => (
                  <a key={d.id} href={`#${d.id}`} className={kdButton.outline + " bg-white"}>{d.name}</a>
                ))}
                <Link to="/shop" className={kdButton.dark}>Shop ACs online</Link>
              </nav>
            </div>
          </section>

          {DISCIPLINES.map((d) => (
            <section key={d.id} id={d.id} className="scroll-mt-20 border-b border-kd-ink/10 py-12 md:py-20">
              <div className="container mx-auto px-4">
                <h2 className="mb-6 flex items-center gap-4 font-display text-3xl font-extrabold text-kd-ink md:mb-10 md:text-4xl">
                  <IconTile icon={d.icon} tone={d.tone} /> {d.name}
                </h2>
                <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {d.categories.map((c) => {
                    const info = CATEGORY_INFO[c.path];
                    const photo = info.img.startsWith("/og/");
                    return (
                      <li key={c.path}>
                        <Link to={c.path} className="group grid h-full grid-cols-[104px_1fr] items-center gap-4 sm:grid-cols-[120px_1fr] sm:gap-5">
                          <span className="relative block aspect-square overflow-hidden rounded-[14px] border border-kd-ink/10 bg-white">
                            <img src={info.img} alt="" loading="lazy" className={photo ? "absolute inset-0 h-full w-full object-cover" : "absolute inset-0 h-full w-full object-contain p-2.5"} />
                          </span>
                          <span>
                            <span className="block font-display text-lg font-extrabold leading-tight text-kd-ink group-hover:text-kd-blue md:text-xl">{c.name}</span>
                            <span className="mt-1.5 block text-[15px] leading-snug text-kd-body">{info.text}</span>
                            <span className="mt-1.5 block text-[13px] text-kd-ink/60">{info.brands}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          ))}

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <h2 className="font-display text-3xl font-extrabold text-kd-ink md:text-4xl">AC brands</h2>
              <ul className="mt-6 flex flex-wrap gap-3">
                {BRANDS.map((b) => (
                  <li key={b.path}><Link to={b.path} className={kdButton.outline}>{b.name}</Link></li>
                ))}
              </ul>
            </div>
          </section>

          <EnquirePanel title="Not sure what you need?" text="Tell us about the building and what isn't working. We visit, measure and suggest a system, with no charge for the visit." message="Hi, I need help choosing a system for: " />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Products;
