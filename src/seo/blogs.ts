// Structured data for /blogs/:slug. Used by the page (Helmet) and baked in at build time by blog-html.ts.
import type { Blog } from "@/data/blog-posts";
import { BUSINESS_ID, SITE_URL, abs, breadcrumbNode, faqNode, graph } from "@/lib/product-jsonld";

export const blogPath = (b: Pick<Blog, "slug">) => `/blogs/${b.slug}`;

export const blogAuthorNode = (b: Blog) =>
  b.person
    ? {
        "@type": "Person",
        name: b.person.name,
        url: b.person.profiles[0].url,
        sameAs: b.person.profiles.map((p) => p.url),
        worksFor: { "@id": BUSINESS_ID },
      }
    : { "@type": "Organization", name: b.author, url: SITE_URL };

export const buildBlogJsonLd = (b: Blog) => {
  const path = blogPath(b);
  return graph([
    {
      "@type": "BlogPosting",
      "@id": `${abs(path)}#article`,
      headline: b.title,
      description: b.excerpt,
      image: abs(b.image),
      datePublished: b.date,
      dateModified: b.date,
      inLanguage: "en-IN",
      author: blogAuthorNode(b),
      publisher: {
        "@type": "Organization",
        "@id": BUSINESS_ID,
        name: "Khandelwal Distributors",
        logo: { "@type": "ImageObject", url: abs("/lovable-uploads/253ff299-0035-4525-90a9-5b15b36d4e69.png") },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": abs(path) },
      articleSection: b.category,
      keywords: b.tags.join(", "),
    },
    breadcrumbNode(path, [
      { name: "Home", path: "/" },
      { name: "Blogs", path: "/blogs" },
      { name: b.title, path },
    ]),
    ...(b.faqs ? [faqNode(path, b.faqs)] : []),
  ]);
};
