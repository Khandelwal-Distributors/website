// SEO for /products/deep-freezers. The page itself is rendered to HTML at build time by src/prerender.tsx.
import { FZ_FAQS, FZ_GROUPS, FZ_IMG } from "@/data/freezers";
import { abs, breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/product-jsonld";
import { rangeNode } from "@/lib/range";

const path = "/products/deep-freezers";

export const FZ_META = {
  path,
  title: "Deep Freezers & Visi Coolers in Bareilly | Elanpro",
  description: "Deep freezers, glycol freezers, visi coolers and ice cream displays in Bareilly from Elanpro and Birla Aircon. See Elanpro prices with GST and running cost.",
  image: `${FZ_IMG}/elanpro-ekg-505-ag.webp`,
  ogImage: "/og/deep-freezer.jpg",
};

export const buildFreezersJsonLd = () =>
  graph([
    webPageNode({ path, name: FZ_META.title, description: FZ_META.description, image: FZ_META.image, mainEntity: `${abs(path)}#visi` }),
    breadcrumbNode(path, [{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: "Deep Freezers & Visi Coolers", path }]),
    serviceNode({ path, name: "Commercial freezer and visi cooler supply", serviceType: "Commercial refrigeration supply", description: "Selection, supply and installation of deep freezers, visi coolers, glycol freezers and ice cream displays in Bareilly and West UP." }),
    ...FZ_GROUPS.map((g) => rangeNode(g, path)),
    faqNode(path, FZ_FAQS),
  ]);
