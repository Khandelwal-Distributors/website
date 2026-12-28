import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AREAS, areaPath, areaProjects } from "@/data/areas";
import { AREAS_META, buildAreasJsonLd } from "@/seo/areas";
import { abs, jsonLdString } from "@/lib/product-jsonld";

const Areas = () => (
  <>
    <Helmet>
      <title>{AREAS_META.title}</title>
      <meta name="description" content={AREAS_META.description} />
      <link rel="canonical" href={abs(AREAS_META.path)} />
      <meta property="og:title" content={AREAS_META.title} />
      <meta property="og:description" content={AREAS_META.description} />
      <meta property="og:url" content={abs(AREAS_META.path)} />
      <script type="application/ld+json">{jsonLdString(buildAreasJsonLd())}</script>
    </Helmet>
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pb-20 pt-8 md:pb-28 md:pt-14">
        <nav aria-label="Breadcrumb" className="kd-mono mb-6 text-[11px] text-kd-ink/55">
          <Link to="/" className="hover:text-kd-ink">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-kd-blue">Areas</span>
        </nav>
        <h1 className="kd-display max-w-4xl text-[clamp(2.4rem,6vw,4.75rem)] text-kd-ink">Based in Bareilly, working across the region.</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-kd-body md:text-lg">
          We have showrooms in Bareilly and Shahjahanpur. Pick your city to see the work we have done there.
        </p>
        <ul className="mt-10 border-t-2 border-kd-ink md:mt-14">
          {AREAS.map((a) => {
            const names = areaProjects(a).slice(0, 3).map((p) => p.name);
            return (
              <li key={a.slug} className="border-b border-kd-ink/15">
                <Link to={areaPath(a)} className="group grid items-baseline gap-x-8 gap-y-1 py-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto] md:py-7">
                  <span className="kd-display text-[clamp(1.6rem,3.4vw,2.5rem)] text-kd-ink group-hover:text-kd-blue">{a.name}</span>
                  <span className="text-[15px] text-kd-body md:text-base">{names.length ? names.join(", ") : a.state}</span>
                  <ArrowRight className="hidden h-5 w-5 text-kd-blue transition-transform group-hover:translate-x-1 md:block" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
      <Footer />
    </div>
  </>
);

export default Areas;
