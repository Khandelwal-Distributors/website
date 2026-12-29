// SEO for /products/water-cooler. The page itself is rendered to HTML at build time by src/prerender.tsx.
import { WC_FAQS, WC_GROUPS, WC_IMG } from "@/data/water-coolers";
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode, abs } from "@/lib/product-jsonld";
import { rangeNode } from "@/lib/range";

const path = "/products/water-cooler";

export const WC_META = {
  path,
  title: "Water Coolers & Dispensers in Bareilly | Birla, Usha",
  description: "Water cooler prices in Bareilly with GST: Birla Aircon and Beeco from 20 to 200 L/h, plus Usha, Elanpro and Atlantis dispensers. Find your size.",
  image: `${WC_IMG}/birla-double.webp`,
  ogImage: "/og/water-cooler.jpg",
};

export const buildWaterCoolersJsonLd = () =>
  graph([
    webPageNode({ path, name: WC_META.title, description: WC_META.description, image: WC_META.image, mainEntity: `${abs(path)}#storage` }),
    breadcrumbNode(path, [{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: "Water Coolers & Dispensers", path }]),
    serviceNode({ path, name: "Water cooler and dispenser supply", serviceType: "Water cooler supply and installation", description: "Sizing, supply and installation of storage water coolers, water dispensers, filters and stabilizers in Bareilly and West UP." }),
    ...WC_GROUPS.map((g) => rangeNode(g, path)),
    faqNode(path, WC_FAQS),
  ]);
