// Shared shop helpers: AC types, derived fields and the honest policy lines the shop shows.
// Policies come from the site itself: free shipping across UP (shop), 5-day returns (/refund-policy),
// split AC installation ₹1,500 (user, 2026-12-17). Prices in the products table include GST.
import type { Product } from "@/hooks/useProducts";
import { INSTALL_PRICE, toSplitAc, type SplitAc, type SplitRow } from "@/data/split-ac";

export type AcType = "split" | "cassette" | "ductable" | "tower" | "window" | "portable";

export const AC_TYPES: { id: AcType; label: string; plural: string; page: string; blurb: string }[] = [
  { id: "split", label: "Split AC", plural: "Split ACs", page: "/products/split-ac", blurb: "Wall-mounted, one per room" },
  { id: "cassette", label: "Cassette AC", plural: "Cassette ACs", page: "/products/cassette-ac", blurb: "In the ceiling, air four ways" },
  { id: "ductable", label: "Ductable AC", plural: "Ductable ACs", page: "/products/ductable-ac", blurb: "Hidden above the ceiling, ducted" },
  { id: "tower", label: "Floor standing AC", plural: "Floor standing ACs", page: "/products/floor-standing-ac", blurb: "Tower units for halls and shops" },
  { id: "window", label: "Window AC", plural: "Window ACs", page: "/products/window-ac", blurb: "One box, in the window" },
  { id: "portable", label: "Portable AC", plural: "Portable ACs", page: "/products/portable-ac", blurb: "On wheels, no installation" },
];
export const typeInfo = (t: string | null | undefined) => AC_TYPES.find((x) => x.id === t);

/** Derived, display-ready fields (technology, ISEER, capacity, BEE stars, image). */
export const derive = (p: Product): SplitAc => toSplitAc(p as unknown as SplitRow);

export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
export const tonText = (t: number | null | undefined) => (t ? `${Number(t) % 1 === 0 ? Number(t).toFixed(1) : t} ton` : "");
export const techText = (t: SplitAc["tech"]) => (t === "inverter" ? "Inverter" : t === "fixed" ? "Non-inverter" : null);

/** Installation line for a product: a price for splits, otherwise ask. */
export const installText = (type: string | null | undefined) =>
  type === "split" ? `${inr(INSTALL_PRICE)} standard installation` : type === "portable" ? "No installation needed" : "Installation priced for your site";
export const installPrice = (type: string | null | undefined) => (type === "split" ? INSTALL_PRICE : null);

/** Spec keys that are internal or price-list notes, never shown as specs. */
export const HIDDEN_SPEC = /^(__|type$|brand$|model$|series$|ac type$)|MRP|Price|Reference/i;
export const specEntries = (spec: Record<string, unknown> | null | undefined) =>
  Object.entries(spec ?? {}).filter(
    ([k, v]) => !HIDDEN_SPEC.test(k) && (typeof v === "string" || typeof v === "number") && String(v).trim() !== "",
  ) as [string, string | number][];

export const cleanFeatures = (f: string[] | null | undefined) => (f ?? []).filter((x) => x && !/^https?:/i.test(x));

export const SHOP_POLICIES = [
  { t: "Prices include GST", d: "The price you see is the price you pay for the unit." },
  { t: "Free shipping across UP", d: "Delivered to your door anywhere in Uttar Pradesh." },
  { t: "5-day returns", d: "Unused, in the original packaging.", href: "/refund-policy" },
  { t: `Split AC installation ${inr(INSTALL_PRICE)}`, d: "Other types are priced for your site." },
];
