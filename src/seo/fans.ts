// SEO for /products/exhaust-fans. The page itself is rendered to HTML at build time by src/prerender.tsx.
import { FAN_FAQS, FAN_GROUPS, FAN_IMG } from "@/data/fans";
import { abs, breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/product-jsonld";
import { rangeNode } from "@/lib/range";

const path = "/products/exhaust-fans";

export const FANS_META = {
  path,
  title: "Exhaust & Inline Fans in Bareilly | Astberg, 85 m³/h Up",
  description: "Bathroom, ceiling, inline duct, kitchen and industrial exhaust fans in Bareilly and West UP. Astberg range from 85 to 72,000 m³/h, with a fan size calculator.",
  image: `${FAN_IMG}/af.webp`,
  ogImage: "/og/exhaust-fans.jpg",
};

export const buildFansJsonLd = () =>
  graph([
    webPageNode({ path, name: FANS_META.title, description: FANS_META.description, image: FANS_META.image, mainEntity: `${abs(path)}#fans` }),
    breadcrumbNode(path, [{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: "Exhaust & Inline Fans", path }]),
    serviceNode({ path, name: "Exhaust fan and duct ventilation supply and installation", serviceType: "Exhaust ventilation installation", description: "Airflow calculation, supply and installation of exhaust, inline, kitchen and industrial fans with ducting in Bareilly and West UP." }),
    { "@type": "ItemList", "@id": `${abs(path)}#fans`, name: "Astberg exhaust and inline fans", numberOfItems: FAN_GROUPS.length, itemListElement: FAN_GROUPS.map((g, i) => ({ "@type": "ListItem", position: i + 1, item: rangeNode(g, path) })) },
    faqNode(path, FAN_FAQS),
  ]);
