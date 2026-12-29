// Renders whole pages to HTML at build time, for pages without their own summary in src/seo.
// scripts/generate-meta-html.mjs builds this file for Node; it is never shipped to the browser.
import type { ComponentType } from "react";
import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes } from "react-router-dom";
import { StaticRouter } from "react-router-dom/server";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import type { Product, ProductFilters } from "@/hooks/useProducts";
import { blogs } from "@/hooks/useBlogs";
import { AREAS, areaPath } from "@/data/areas";
import Footer from "@/components/Footer";
import Products from "@/pages/Products";
import Blogs from "@/pages/Blogs";
import BlogDetail from "@/pages/BlogDetail";
import Areas from "@/pages/Areas";
import AreaDetail from "@/pages/AreaDetail";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import RefundPolicy from "@/pages/RefundPolicy";
import TermsAndConditions from "@/pages/TermsAndConditions";
import WindowAC from "@/pages/products/WindowAC";
import PortableAC from "@/pages/products/PortableAC";
import WaterCooler from "@/pages/products/WaterCooler";
import IndustrialCooling from "@/pages/products/IndustrialCooling";
import KitchenRefrigeration from "@/pages/products/KitchenRefrigeration";
import AirCurtains from "@/pages/products/AirCurtains";
import ExhaustFans from "@/pages/products/ExhaustFans";
import AlkalineRO from "@/pages/products/AlkalineRO";
import AirPurifier from "@/pages/products/AirPurifier";
import DeepFreezers from "@/pages/products/DeepFreezers";
import Carrier from "@/pages/brands/Carrier";
import Voltas from "@/pages/brands/Voltas";
import Midea from "@/pages/brands/Midea";
import Amstrad from "@/pages/brands/Amstrad";
import Cruise from "@/pages/brands/Cruise";

const PAGES: [path: string, page: ComponentType, image: string][] = [
  ["/products", Products, "/og/products-hero-bg.jpg"],
  ["/blogs", Blogs, "/og/vrv-system.jpg"],
  ["/areas", Areas, "/og/vrv-system.jpg"],
  ["/products/window-ac", WindowAC, "/og/window-ac.jpg"],
  ["/products/portable-ac", PortableAC, "/og/portable-ac.jpg"],
  ["/products/water-cooler", WaterCooler, "/og/water-cooler.jpg"],
  ["/products/industrial-cooling", IndustrialCooling, "/og/industrial-cooling.jpg"],
  ["/products/commercial-kitchen-refrigeration", KitchenRefrigeration, "/og/commercial-kitchen-refrigeration.jpg"],
  ["/products/air-curtains", AirCurtains, "/og/air-curtains.jpg"],
  ["/products/exhaust-fans", ExhaustFans, "/og/exhaust-fans.jpg"],
  ["/products/alkaline-ro", AlkalineRO, "/og/alkaline-ro.jpg"],
  ["/products/air-purifier", AirPurifier, "/og/air-purifier.jpg"],
  ["/products/deep-freezers", DeepFreezers, "/og/deep-freezer.jpg"],
  ["/brands/carrier", Carrier, "/og/inverter-split-ac.jpg"],
  ["/brands/voltas", Voltas, "/og/inverter-split-ac.jpg"],
  ["/brands/midea", Midea, "/og/inverter-split-ac.jpg"],
  ["/brands/amstrad", Amstrad, "/og/inverter-split-ac.jpg"],
  ["/brands/cruise", Cruise, "/og/inverter-split-ac.jpg"],
  ["/privacy-policy", PrivacyPolicy, "/og/vrv-system.jpg"],
  ["/refund-policy", RefundPolicy, "/og/vrv-system.jpg"],
  ["/terms-and-conditions", TermsAndConditions, "/og/vrv-system.jpg"],
];

/** Every post, for the sitemap's dates. */
export const BLOG_DATES: Record<string, string> = Object.fromEntries(blogs.map((b) => [`/blogs/${b.slug}`, b.date]));

/** Paths this file renders, with the social image for each. */
export const paths: { path: string; image: string }[] = [
  ...PAGES.map(([path, , image]) => ({ path, image })),
  ...blogs.map((b) => ({ path: `/blogs/${b.slug}`, image: b.image })),
  ...AREAS.map((a) => ({ path: areaPath(a), image: "/og/vrv-system.jpg" })),
];

const matches = (p: Product, f: ProductFilters) =>
  (!f.brand || p.brand === f.brand) && (!f.acType?.length || f.acType.includes(p.ac_type)) && (!f.tonnage?.length || f.tonnage.includes(p.tonnage));

const renderAt = (path: string, client: QueryClient) => {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <QueryClientProvider client={client}>
      <AuthProvider>
        <TooltipProvider>
          <HelmetProvider context={context}>
            <StaticRouter location={path}>
              <Routes>
                {PAGES.map(([p, Page]) => (
                  <Route key={p} path={p} element={<Page />} />
                ))}
                <Route path="/blogs/:slug" element={<BlogDetail />} />
                <Route path="/areas/:slug" element={<AreaDetail />} />
              </Routes>
            </StaticRouter>
          </HelmetProvider>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>,
  );
  return { html, helmet: context.helmet! };
};

const unescape = (s: string) =>
  s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/** Renders once to learn which product lists the page asks for, fills them, then renders again. */
export const render = (path: string, products: Product[]) => {
  const client = new QueryClient();
  renderAt(path, client);
  for (const q of client.getQueryCache().getAll()) {
    if (q.queryKey[0] === "products") client.setQueryData(q.queryKey, products.filter((p) => matches(p, q.queryKey[1] as ProductFilters)));
  }
  const { html, helmet } = renderAt(path, client);
  const title = helmet.title.toString().match(/>([^<]*)</)?.[1] ?? "";
  const description = helmet.meta.toString().match(/name="description" content="([^"]*)"/)?.[1] ?? "";
  const jsonLd = [...helmet.script.toString().matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  return { html, title: unescape(title), description: unescape(description), jsonLd };
};

export const renderFooter = () =>
  renderToString(
    <StaticRouter location="/">
      <Footer />
    </StaticRouter>,
  );
