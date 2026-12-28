import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { kdButton } from "@/components/kd";

// The host serves this page with a real 404 status (dist/404.html, see vercel.json).
const NotFound = () => (
  <>
    <Helmet>
      <title>Page not found | Khandelwal Distributors</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-20 md:py-32">
        <h1 className="kd-display text-[clamp(2.25rem,5vw,4rem)] text-kd-ink">This page doesn't exist</h1>
        <p className="mt-4 max-w-lg text-lg text-kd-body">It may have moved, or the link may be wrong. Try the shop or our product pages.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/shop" className={kdButton.primary}>
            Go to the shop <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/products" className={kdButton.outline}>All products</Link>
        </div>
      </main>
      <Footer />
    </div>
  </>
);

export default NotFound;
