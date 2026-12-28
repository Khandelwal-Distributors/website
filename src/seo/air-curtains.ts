// SEO for /products/air-curtains. The page itself is rendered to HTML at build time by src/prerender.tsx.
import { AC_IMG, CURTAIN_FAQS, CURTAIN_GROUPS } from "@/data/air-curtains";
import { abs, breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/product-jsonld";
import { rangeNode } from "@/lib/range";

const path = "/products/air-curtains";

export const CURTAIN_META = {
  path,
  title: "Air Curtains in Bareilly, 2 to 7 ft | Birla & Mitzvah",
  description: "Air curtains for shop, hospital, restaurant and cold room doors in Bareilly and West UP. Birla Aircon and Mitzvah, 2 to 7 ft, for doors up to 10 ft high.",
  image: `${AC_IMG}/mitzvah-rss.webp`,
  ogImage: "/og/air-curtains.jpg",
};

export const buildCurtainsJsonLd = () =>
  graph([
    webPageNode({ path, name: CURTAIN_META.title, description: CURTAIN_META.description, image: CURTAIN_META.image, mainEntity: `${abs(path)}#birla` }),
    breadcrumbNode(path, [{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: "Air Curtains", path }]),
    serviceNode({ path, name: "Air curtain supply and installation", serviceType: "Air curtain installation", description: "Selection, supply and installation of air curtains for shops, hospitals, restaurants, factories and cold rooms in Bareilly and West UP." }),
    ...CURTAIN_GROUPS.map((g) => rangeNode(g, path)),
    faqNode(path, CURTAIN_FAQS),
  ]);
