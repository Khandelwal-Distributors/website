// Structured data for product ranges described in src/data: one ProductGroup per family, with every
// size as a variant. An Offer appears only when src/data/rates.ts has a price for that model and it sells singly.
import { BULK_ONLY, RATES } from "@/data/rates";
import { abs, offerNode, prop } from "@/lib/product-jsonld";

export interface RangeItem {
  /** Unique across the site; also the key in src/data/rates.ts. */
  id: string;
  brand: string;
  model: string;
  /** Full product name, e.g. "Birla Aircon 40/80 water cooler". */
  name: string;
  /** Site-relative photo. */
  img?: string;
  /** What differs between the sizes, e.g. "40 L/h, 80 L tank". */
  size: string;
  /** Width × depth × height, mm. */
  dims?: [number, number, number];
  kg?: number;
  /** Further figures as printed by the maker. */
  specs: [name: string, value: string | number][];
}

export interface RangeGroup {
  id: string;
  name: string;
  description: string;
  category: string;
  items: RangeItem[];
}

const mm = (value: number) => ({ "@type": "QuantitativeValue", value, unitCode: "MMT" });

const itemNode = (p: RangeItem, g: RangeGroup, path: string) => {
  const url = `${abs(path)}#${g.id}`;
  return {
    "@type": "Product",
    "@id": `${abs(path)}#${p.id}`,
    name: p.name,
    description: `${p.name}: ${p.size}. ${p.specs.map(([k, v]) => `${k} ${v}`).join(", ")}.`,
    brand: { "@type": "Brand", name: p.brand },
    mpn: p.model,
    sku: p.id,
    category: g.category,
    size: p.size,
    url,
    ...(p.img ? { image: abs(p.img) } : {}),
    ...(p.dims ? { width: mm(p.dims[0]), depth: mm(p.dims[1]), height: mm(p.dims[2]) } : {}),
    ...(p.kg ? { weight: { "@type": "QuantitativeValue", value: p.kg, unitCode: "KGM" } } : {}),
    additionalProperty: p.specs.map(([k, v]) => prop(k, v)),
    ...(RATES[p.id] && !BULK_ONLY.has(p.id) ? { offers: offerNode(RATES[p.id], url, true, false) } : {}),
  };
};

export const rangeNode = (g: RangeGroup, path: string) => {
  const brands = [...new Set(g.items.map((i) => i.brand))];
  const first = g.items.find((i) => i.img);
  return {
    "@type": "ProductGroup",
    "@id": `${abs(path)}#${g.id}`,
    name: g.name,
    description: g.description,
    category: g.category,
    productGroupID: g.id,
    variesBy: "https://schema.org/size",
    url: `${abs(path)}#${g.id}`,
    ...(brands.length === 1 ? { brand: { "@type": "Brand", name: brands[0] } } : {}),
    ...(first ? { image: abs(first.img!) } : {}),
    hasVariant: g.items.map((i) => itemNode(i, g, path)),
  };
};
