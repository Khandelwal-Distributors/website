import { AREAS, areaFaqs, areaPath, type Area } from "@/data/areas";
import { ALL_PROJECTS } from "@/data/projects";
import { abs, breadcrumbNode, faqNode, graph, projectsNode, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const AREAS_META = {
  path: "/areas",
  title: "Areas We Serve: West UP & Kumaon | Khandelwal Distributors",
  description: "HVAC projects, AC sales and service from Bareilly across Shahjahanpur, Moradabad, Rampur, Rudrapur, Pilibhit, Badaun and Haldwani. See the work in each city.",
};

export const buildAreaJsonLd = (a: Area) => {
  const path = areaPath(a);
  const projects = ALL_PROJECTS.filter((p) => p.city === a.name);
  return graph([
    webPageNode({ path, name: a.title, description: a.description, mainEntity: `${abs(path)}#service` }),
    breadcrumbNode(path, [{ name: "Home", path: "/" }, { name: "Areas", path: "/areas" }, { name: a.name, path }]),
    {
      ...serviceNode({ path, name: `HVAC contracting and AC sales in ${a.name}`, serviceType: "HVAC contractor", description: a.description }),
      areaServed: { "@type": "City", name: a.name, containedInPlace: { "@type": "State", name: a.state } },
    },
    ...(projects.length ? [projectsNode(path, `Projects in ${a.name}`, projects)] : []),
    faqNode(path, areaFaqs(a)),
  ]);
};

export const buildAreasJsonLd = () =>
  graph([
    webPageNode({ path: AREAS_META.path, name: AREAS_META.title, description: AREAS_META.description }),
    breadcrumbNode(AREAS_META.path, [{ name: "Home", path: "/" }, { name: "Areas", path: "/areas" }]),
    { "@type": "ItemList", itemListElement: AREAS.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: abs(areaPath(a)) })) },
  ]);
