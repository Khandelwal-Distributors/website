// SEO for /products/commercial-kitchen-refrigeration. The page itself is rendered to HTML at build time by src/prerender.tsx.
import { KT_FAQS, KT_GROUPS, KT_IMG } from "@/data/kitchen";
import { abs, breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/product-jsonld";
import { rangeNode } from "@/lib/range";

const path = "/products/commercial-kitchen-refrigeration";

export const KT_META = {
  path,
  title: "Commercial Kitchen Refrigeration in Bareilly | Elanpro",
  description: "Restaurant fridges, under-counter chillers, blast chillers, ice machines, cake displays and bar coolers from Elanpro in Bareilly, with prices including GST.",
  image: `${KT_IMG}/egn-1500.webp`,
  ogImage: "/og/commercial-kitchen-refrigeration.jpg",
};

export const buildKitchenJsonLd = () =>
  graph([
    webPageNode({ path, name: KT_META.title, description: KT_META.description, image: KT_META.image, mainEntity: `${abs(path)}#reach-in` }),
    breadcrumbNode(path, [{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: "Commercial Kitchen Refrigeration", path }]),
    serviceNode({ path, name: "Commercial kitchen refrigeration supply and installation", serviceType: "Commercial refrigeration supply", description: "Selection, supply and installation of refrigeration for restaurants, hotels, bakeries, bars and supermarkets in Bareilly and West UP." }),
    ...KT_GROUPS.map((g) => rangeNode(g, path)),
    faqNode(path, KT_FAQS),
  ]);
