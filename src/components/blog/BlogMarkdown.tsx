// Renders a blog post's markdown. On top of plain markdown it draws ```chart blocks
// (JSON, see BlogChart in src/data/blog-posts.ts) and shows an image's title as a caption.
import { isValidElement, type ReactNode } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { BlogChart } from "@/data/blog-posts";
import { cn } from "@/lib/utils";

const BAR = ["bg-kd-blue", "bg-kd-orange"];

/** Horizontal bars with every value printed, so it needs no hover and works on a phone. */
const Chart = ({ data }: { data: BlogChart }) => {
  const max = Math.max(...data.rows.flatMap((r) => r.values));
  return (
    <figure className="my-8 rounded-[14px] border border-border bg-white p-5 md:p-6">
      <figcaption>
        <span className="block font-display text-lg font-bold text-kd-ink">{data.title}</span>
        <span className="block text-sm text-kd-body">{data.unit}</span>
      </figcaption>
      {data.series.length > 1 && (
        <ul className="mt-3 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-sm text-kd-body">
          {data.series.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span className={cn("h-3 w-3 rounded-[3px]", BAR[i])} aria-hidden="true" /> {s}
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-5 space-y-3">
        {data.rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[6.5rem_1fr] items-center gap-3 md:grid-cols-[9rem_1fr]">
            <dt className="text-sm font-medium text-kd-ink">{r.label}</dt>
            <dd className="m-0 space-y-0.5">
              {r.values.map((v, i) => (
                <span key={data.series[i]} className="flex items-center gap-2">
                  <span className="sr-only">{data.series[i]}: </span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block h-4 rounded-r-[4px]", BAR[i])} style={{ width: `${Math.max(1, (v / max) * 100)}%` }} aria-hidden="true" />
                  </span>
                  <span className="w-14 flex-none text-right text-sm font-semibold tabular-nums text-kd-ink">{v.toLocaleString("en-IN")}</span>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-[13px] text-kd-body">{data.source}</p>
    </figure>
  );
};

const parseChart = (children: ReactNode): BlogChart | null => {
  const code = Array.isArray(children) ? children[0] : children;
  if (!isValidElement<{ className?: string; children?: ReactNode }>(code) || code.props.className !== "language-chart") return null;
  return JSON.parse(String(code.props.children)) as BlogChart;
};

export default function BlogMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ node, ...props }) => <h1 className="text-3xl font-bold mt-8 mb-4" {...props} />,
        h2: ({ node, ...props }) => <h2 className="text-2xl font-bold mt-10 mb-4" {...props} />,
        h3: ({ node, ...props }) => <h3 className="text-xl font-bold mt-6 mb-3" {...props} />,
        h4: ({ node, ...props }) => <h4 className="text-lg font-bold mt-6 mb-3" {...props} />,
        p: ({ node, ...props }) => {
          // A lone image becomes a <figure>, which isn't allowed inside a <p>.
          const only = node?.children.length === 1 ? node.children[0] : undefined;
          if (only?.type === "element" && only.tagName === "img") return <>{props.children}</>;
          return <p className="mb-4 text-foreground leading-relaxed" {...props} />;
        },
        img: ({ node, title, alt, src }) => (
          <figure className="my-8">
            <img src={src} alt={alt ?? ""} loading="lazy" className="mx-auto max-h-[460px] w-auto max-w-full rounded-[14px]" />
            {title && <figcaption className="mt-3 text-center text-sm text-kd-body">{title}</figcaption>}
          </figure>
        ),
        pre: ({ node, children, ...props }) => {
          const data = parseChart(children);
          return data ? <Chart data={data} /> : <pre {...props}>{children}</pre>;
        },
        ul: ({ node, ...props }) => <ul className="list-disc pl-6 mb-4 space-y-2" {...props} />,
        ol: ({ node, ...props }) => <ol className="list-decimal pl-6 mb-4 space-y-2" {...props} />,
        li: ({ node, ...props }) => <li className="text-foreground" {...props} />,
        strong: ({ node, ...props }) => <strong className="font-bold text-primary" {...props} />,
        a: ({ node, href = "", ...props }) =>
          href.startsWith("/") ? (
            <Link to={href} className="text-primary underline underline-offset-2" {...props} />
          ) : (
            <a href={href} className="text-primary underline underline-offset-2" {...props} />
          ),
        blockquote: ({ node, ...props }) => (
          <blockquote className="border-l-4 border-primary pl-4 italic my-4 text-muted-foreground" {...props} />
        ),
        code: ({ node, ...props }) => <code className="bg-muted px-1.5 py-0.5 rounded text-sm" {...props} />,
        table: ({ node, ...props }) => (
          <div className="relative overflow-x-auto my-6">
            <table className="min-w-full border-collapse border border-border" {...props} />
          </div>
        ),
        thead: ({ node, ...props }) => <thead className="bg-muted" {...props} />,
        tbody: ({ node, ...props }) => <tbody className="divide-y divide-border" {...props} />,
        tr: ({ node, ...props }) => <tr className="border-b border-border" {...props} />,
        th: ({ node, ...props }) => (
          <th className="px-4 py-3 text-left text-sm font-semibold text-foreground border border-border" {...props} />
        ),
        td: ({ node, ...props }) => <td className="px-4 py-3 text-sm text-foreground border border-border" {...props} />,
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
