import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/** One-line pointer from a product page to the Mitsubishi Heavy models of the same kind. */
const MitsubishiLink = ({ text, hash = "prices" }: { text: string; hash?: "prices" | "vrf" }) => (
  <aside className="border-y border-kd-ink/10 bg-kd-soft">
    <Link to={`/brands/mitsubishi-heavy#${hash}`} className="group container mx-auto flex items-center justify-between gap-6 px-4 py-6">
      <span className="text-[16px] text-kd-body">
        <strong className="font-display font-extrabold text-kd-ink">Prefer Mitsubishi Heavy?</strong> {text}
      </span>
      <ArrowRight className="h-5 w-5 flex-none text-kd-blue transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  </aside>
);

export default MitsubishiLink;
