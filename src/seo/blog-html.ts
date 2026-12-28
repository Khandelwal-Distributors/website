// Plain-HTML version of the new blog posts for the build script (never shipped to the browser).
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server.browser";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { NEW_POSTS, type Blog, type BlogChart } from "@/data/blog-posts";
import { jsonLdString } from "@/lib/product-jsonld";
import { blogPath, buildBlogJsonLd } from "./blogs";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Charts become tables, so crawlers read the numbers. */
const chartsToTables = (md: string) =>
  md.replace(/```chart\n([\s\S]*?)\n```/g, (_, json: string) => {
    const c = JSON.parse(json) as BlogChart;
    const row = (cells: (string | number)[]) => `| ${cells.join(" | ")} |`;
    return [`**${c.title} (${c.unit})**`, "", row(["", ...c.series]), row(["---", ...c.series.map(() => "---")]), ...c.rows.map((r) => row([r.label, ...r.values])), "", c.source].join("\n");
  });

const renderBlogHtml = (b: Blog) => `<main data-prerender><nav><a href="/">Home</a> / <a href="/blogs">Blogs</a></nav>
<article><h1>${esc(b.title)}</h1>
<p>By ${esc(b.author)}${(b.person?.profiles ?? []).map((p) => ` · <a href="${p.url}" rel="author">${p.label}</a>`).join("")} · <time datetime="${b.date}">${b.date}</time></p>
<img src="${b.image}" alt="${esc(b.imageAlt ?? b.title)}" width="1200" height="630">
${renderToStaticMarkup(createElement(ReactMarkdown, { remarkPlugins: [remarkGfm] }, chartsToTables(b.content)))}
${b.faqs ? `<h2>Common questions</h2>${b.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}` : ""}
</article></main>`;

export const BLOG_PAGES = NEW_POSTS.map((b) => ({
  path: blogPath(b),
  title: b.seoTitle ?? b.title,
  description: b.excerpt,
  ogImage: b.image,
  jsonLd: () => jsonLdString(buildBlogJsonLd(b)),
  html: () => renderBlogHtml(b),
}));
