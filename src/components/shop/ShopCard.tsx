import { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "@/hooks/useProducts";
import { derive, inr, installText, techText, tonText, typeInfo } from "@/lib/shop";
import { cn } from "@/lib/utils";

/** Product photo on white, contained, with the model name if the image fails to load. */
export const ShopImage = ({ src, alt, label, className }: { src: string | null; alt: string; label: string; className?: string }) => {
  const [broken, setBroken] = useState(false);
  return (
    <div className={cn("flex items-center justify-center overflow-hidden bg-white", className)}>
      {src && !broken ? (
        <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} className="h-full w-full object-contain" />
      ) : (
        <span className="kd-mono px-4 text-center text-[11px] text-kd-ink/35">{label}</span>
      )}
    </div>
  );
};

export const ShopCard = ({ product, compact }: { product: Product; compact?: boolean }) => {
  const d = derive(product);
  const type = typeInfo(product.ac_type);
  const facts = [tonText(product.tonnage), d.star ? `${d.star}-star BEE` : null, techText(d.tech), d.heatCool ? "hot & cold" : null].filter(Boolean);
  const href = `/product/${product.slug}`;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white transition-colors hover:border-kd-ink/30">
      <ShopImage src={d.image} alt={`${product.brand} ${product.model}`} label={`${product.brand} ${product.model}`} className={cn("p-4", compact ? "h-36" : "h-44")} />
      <div className="flex flex-1 flex-col border-t border-kd-ink/10 p-5">
        <p className="kd-mono text-[11px] text-kd-blue">
          {product.brand}
          {type ? ` · ${type.label}` : ""}
        </p>
        <h3 className="mt-1 font-display text-[17px] font-extrabold leading-snug text-kd-ink">
          <Link to={href} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className="kd-mono mt-1 text-[10px] text-kd-ink/45">{d.model}</p>
        {facts.length > 0 && <p className="mt-2 text-[13px] text-kd-body">{facts.join(" · ")}</p>}
        <div className="mt-auto pt-4">
          <p className="font-display text-2xl font-extrabold tabular-nums text-kd-ink">{inr(product.price)}</p>
          <p className="text-[12px] text-kd-body">
            incl. GST{compact ? "" : ` · ${installText(product.ac_type).replace(/^₹/, "+ ₹")}`}
            {product.in_stock === false ? " · ask for stock" : ""}
          </p>
        </div>
      </div>
    </article>
  );
};
