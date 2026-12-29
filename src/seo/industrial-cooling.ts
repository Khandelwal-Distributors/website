// SEO for /products/industrial-cooling. The page itself is rendered to HTML at build time by src/prerender.tsx.
import { COOLER_FAQS, IC_IMG } from "@/data/industrial-cooling";
import { abs, breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/product-jsonld";

const path = "/products/industrial-cooling";

export const COOLER_META = {
  path,
  title: "Industrial Cooling for Factories in Bareilly | Symphony",
  description: "Industrial cooling for plants and factories in Bareilly and West UP: ducted evaporative and spot cooling with Symphony systems, designed and installed.",
  image: `${IC_IMG}/vc25u.webp`,
  ogImage: "/og/industrial-cooling.jpg",
};

export const buildCoolersJsonLd = () =>
  graph([
    webPageNode({ path, name: COOLER_META.title, description: COOLER_META.description, image: COOLER_META.image, mainEntity: `${abs(path)}#service` }),
    breadcrumbNode(path, [{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: "Industrial Cooling", path }]),
    serviceNode({ path, name: "Industrial cooling design and installation", serviceType: "Industrial evaporative cooling", description: "Survey, design, ducting, exhaust and installation of ducted venti-cooling, spot cooling and direct cooling with Symphony systems for factories, plants and warehouses in Bareilly and West UP." }),
    faqNode(path, COOLER_FAQS),
  ]);
