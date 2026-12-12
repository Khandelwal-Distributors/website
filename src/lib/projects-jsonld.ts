// Structured data for /projects. Shared by the page (runtime, via Helmet) and by
// scripts/generate-meta-html.mjs, which bakes the same JSON-LD into the built HTML
// so crawlers that don't run JavaScript still see every project.
import { FEATURED, SECTORS, formatCapacity, type PortfolioProject } from "@/data/projects";

export const SITE_URL = "https://www.khandelwaldistributors.com";

/** A project added through the admin panel (Supabase `projects` table). */
export interface DbProject {
  id: string;
  title: string;
  description?: string | null;
  project_type?: string | null;
  capacity?: string | null;
  completion_year?: number | null;
  client?: string | null;
  location?: string | null;
  image_url?: string | null;
  project_url?: string | null;
}

export const ALL_PORTFOLIO: PortfolioProject[] = [...FEATURED, ...SECTORS.flatMap((s) => s.groups.flatMap((g) => g.projects))];

// Schema.org has no "Project" type, so the portfolio maps to CollectionPage + ItemList
// of CreativeWork, each linked to the business (@id #business, defined in index.html).
export const buildProjectsJsonLd = (dbProjects: DbProject[]) => {
  const portfolio = ALL_PORTFOLIO.map((p) => ({
    "@type": "CreativeWork",
    name: p.name,
    description: `${p.blurb} ${formatCapacity(p)} HVAC installation.`,
    creator: { "@id": `${SITE_URL}/#business` },
    locationCreated: { "@type": "Place", name: p.city },
    keywords: p.tags.join(", "),
    ...(p.image ? { image: `${SITE_URL}${p.image}` } : {}),
  }));
  const recent = dbProjects.map((project) => {
    const work: Record<string, unknown> = {
      "@type": "CreativeWork",
      name: project.title,
      creator: { "@id": `${SITE_URL}/#business` },
    };
    if (project.description) work.description = project.description;
    if (project.image_url) work.image = project.image_url;
    if (project.completion_year) work.dateCreated = String(project.completion_year);
    if (project.location) work.locationCreated = { "@type": "Place", name: project.location };
    if (project.client) work.about = { "@type": "Organization", name: project.client };
    if (project.project_type) work.keywords = project.project_type;
    return work;
  });
  const items = [...portfolio, ...recent];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects#webpage`,
        url: `${SITE_URL}/projects`,
        name: "HVAC Projects Portfolio - Khandelwal Distributors",
        description:
          "500+ HVAC projects and 40,000+ HP installed across hospitals, hotels, campuses, industry and retail in Bareilly and West Uttar Pradesh.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
        mainEntity: { "@id": `${SITE_URL}/projects#itemlist` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/projects#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/projects#itemlist`,
        name: "HVAC Installation Projects",
        numberOfItems: items.length,
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
      },
    ],
  };
};
