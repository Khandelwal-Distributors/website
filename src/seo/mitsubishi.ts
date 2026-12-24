// SEO for /brands/mitsubishi-heavy: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
// Offers carry our price (MRP less 12%, GST included). "Coming soon" models get no Offer. No ratings.
import {
  KXZ, MHI_FAQS, MHI_GROUPS, MHI_KINDS, MHI_LOWEST, MHI_MODELS, MHI_ON_SALE, MHI_WARRANTY, mhiGroup, mhiName, mhiPrice, type MhiModel,
} from "@/data/mitsubishi";
import { abs, breadcrumbNode, faqNode, graph, offerNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const MHI_PATH = "/brands/mitsubishi-heavy";
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const MHI_META = {
  path: MHI_PATH,
  title: "Mitsubishi Heavy AC Dealer in Bareilly | 2026 Price List",
  description: `Authorised Mitsubishi Heavy partner in Bareilly. ${MHI_ON_SALE.length} split, cassette and ductable ACs at 12% below MRP, from ${inr(MHI_LOWEST)} with GST, plus KXZ VRF systems.`,
  ogImage: "/og/mitsubishi-heavy.jpg",
};

export const mhiHref = (x: MhiModel) => (x.slug ? `/product/${x.slug}` : `${MHI_PATH}#${x.id}`);

export const buildMhiJsonLd = () => {
  const url = abs(MHI_PATH);
  const products = MHI_ON_SALE.map((x) => {
    const g = mhiGroup(x);
    return {
      "@type": "Product",
      "@id": `${url}#${x.id}`,
      name: mhiName(x),
      description: `${g.name}, ${x.ton} ton, ${x.refrigerant}. ${g.note}${x.odu ? ` Outdoor unit ${x.odu}.` : ""}`,
      brand: { "@type": "Brand", name: "Mitsubishi Heavy Industries" },
      mpn: x.model,
      sku: x.id,
      size: `${x.ton} ton`,
      image: abs(x.image),
      url: abs(mhiHref(x)),
      additionalProperty: [
        prop("Compressor", g.inverter ? "Inverter" : "Fixed speed"),
        prop("Mode", g.heat ? "Cooling and heating" : "Cooling only"),
        prop("Refrigerant", x.refrigerant),
        ...(x.range ? [prop("Capacity range", x.range, undefined, "ton")] : []),
        ...(x.watts ? [prop("Rated cooling capacity", x.watts, "WTT", "W")] : []),
        ...(x.iseer ? [prop("ISEER", x.iseer)] : []),
        ...(x.star && x.starYear === 2026 ? [prop("BEE star rating (2026)", x.star)] : []),
        ...(x.reach ? [prop("Air throw, up to", x.reach, "MTR", "m")] : []),
        ...(x.indoor ? [prop("Indoor unit size (H × W × D)", `${x.indoor} mm`)] : []),
      ],
      offers: offerNode(mhiPrice(x), abs(mhiHref(x))),
    };
  });
  return graph([
    webPageNode({ path: MHI_PATH, name: MHI_META.title, description: MHI_META.description, image: MHI_META.ogImage, mainEntity: `${url}#service` }),
    breadcrumbNode(MHI_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Mitsubishi Heavy", path: MHI_PATH },
    ]),
    serviceNode({
      path: MHI_PATH,
      name: "Mitsubishi Heavy AC supply and installation",
      serviceType: "Air conditioner supply, installation and service",
      description: "Supply, installation and service of Mitsubishi Heavy Industries split, cassette, ductable and ceiling suspended ACs and KXZ VRF systems.",
    }),
    ...products,
    faqNode(MHI_PATH, MHI_FAQS),
  ]);
};

const esc = (s: string | number) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const renderMhiHtml = () => {
  const tables = MHI_KINDS.map((k) =>
    `<h3>${k.label}</h3>` +
    MHI_GROUPS.filter((g) => g.kind === k.id).map((g) => {
      const rows = MHI_MODELS.filter((x) => x.group === g.id)
        .map((x) => `<tr><td>${esc(x.model)}</td><td>${x.ton} ton</td><td>${x.iseer ?? ""}</td><td>${inr(x.mrp)}</td><td>${x.soon ? "Coming soon" : inr(mhiPrice(x))}</td></tr>`)
        .join("");
      return `<h4>${esc(g.name)}</h4><p>${esc(g.note)} Price list of ${g.list}.</p><table><thead><tr><th>Model</th><th>Size</th><th>ISEER</th><th>MRP</th><th>Our price</th></tr></thead><tbody>${rows}</tbody></table>`;
    }).join(""),
  ).join("");
  const warranty = MHI_WARRANTY.map((w) => `<li>${esc(w.type)}: ${w.unit} year on the unit, ${w.compressor} more on the compressor${w.pcb ? `, ${w.pcb} more on the PCB` : ""}</li>`).join("");
  return `<main data-prerender>
<h1>Mitsubishi Heavy ACs in Bareilly, 12% below MRP</h1>
<p>${esc(MHI_META.description)}</p>
<h2>Price list</h2><p>MRP and our price both include 18% GST. Installation is extra.</p>${tables}
<h2>KXZ VRF systems</h2><ul>${KXZ.map((k) => `<li><strong>${k.name}</strong>, ${k.hp} (${k.kw}): ${esc(k.text)}</li>`).join("")}</ul>
<h2>Warranty</h2><ul>${warranty}</ul>
<h2>Questions</h2>${MHI_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}
</main>`;
};
