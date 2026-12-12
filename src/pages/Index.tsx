import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomeHero from "@/components/home/HomeHero";
import AboutSection from "@/components/home/AboutSection";
import SolutionsSection from "@/components/home/SolutionsSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import ProcessSection from "@/components/home/ProcessSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import ClientLogos from "@/components/ClientLogos";
import BlogsSection from "@/components/BlogsSection";
import YouTubeVideos from "@/components/YouTubeVideos";
import Contact from "@/components/Contact";
import { SITE } from "@/lib/site";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const Index = () => {
  // The business itself (#business) is described once, in index.html, on every page. This page only
  // adds the WebSite node and the site navigation, both pointing back to it.
  const siteNavigationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Site Navigation",
    "itemListElement": [
      {
        "@type": "SiteNavigationElement",
        "position": 1,
        "name": "Products",
        "description": "Complete catalog of HVAC and air conditioning products",
        "url": "https://www.khandelwaldistributors.com/products"
      },
      {
        "@type": "SiteNavigationElement",
        "position": 2,
        "name": "Shop",
        "description": "Buy air conditioners and HVAC equipment online",
        "url": "https://www.khandelwaldistributors.com/shop"
      },
      {
        "@type": "SiteNavigationElement",
        "position": 3,
        "name": "Projects",
        "description": "Our commercial HVAC installation portfolio",
        "url": "https://www.khandelwaldistributors.com/projects"
      },
      {
        "@type": "SiteNavigationElement",
        "position": 4,
        "name": "Blogs",
        "description": "HVAC guides, tips, and industry insights",
        "url": "https://www.khandelwaldistributors.com/blogs"
      },
      {
        "@type": "SiteNavigationElement",
        "position": 5,
        "name": "VRV System",
        "description": "Authorized dealer for premium HVAC brands",
        "url": "https://www.khandelwaldistributors.com/products/vrv-system"
      }
    ]
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.khandelwaldistributors.com/#website",
    "name": "Khandelwal Distributors",
    "alternateName": "KD HVAC Solutions",
    "url": "https://www.khandelwaldistributors.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://www.khandelwaldistributors.com/shop?search={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    "publisher": {
      "@id": "https://www.khandelwaldistributors.com/#business"
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(siteNavigationJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(websiteJsonLd)}</script>
      </Helmet>
      <Header />
      <main>
        <HomeHero />
        <AboutSection />
        <SolutionsSection />
        <ProjectsSection />
        <ProcessSection />
        <ReviewsSection />
        <ClientLogos />
        <BlogsSection />
        <YouTubeVideos />
        <div data-section="contact">
          <Contact />
        </div>
      </main>
      <Footer />
      <a
        href={SITE.whatsapp.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-kd-green text-white shadow-lg transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
};

export default Index;
