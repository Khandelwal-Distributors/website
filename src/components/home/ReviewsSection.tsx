import { ArrowUpRight, Star } from "lucide-react";
import { SectionHeading } from "@/components/kd";
import { cn } from "@/lib/utils";
import { GOOGLE_RATING, REVIEW_LINKS, bestReviews, type GoogleReview } from "@/data/google-reviews";

const Stars = ({ value, className }: { value: number; className?: string }) => (
  <span className={cn("flex gap-0.5", className)} aria-label={`${value} out of 5 stars`} role="img">
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={cn("h-4 w-4", i < Math.round(value) ? "fill-amber-400 text-amber-400" : "text-border")} aria-hidden="true" />
    ))}
  </span>
);

const monthYear = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { month: "short", year: "numeric" });
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

const ReviewCard = ({ review, hidden }: { review: GoogleReview; hidden?: boolean }) => (
  <li className="w-[290px] flex-none pr-4 md:w-[360px] md:pr-5" aria-hidden={hidden || undefined}>
    <a
      href={REVIEW_LINKS[review.store]}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      className="flex h-full flex-col rounded-[16px] border border-border bg-card p-5 shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5 md:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <Stars value={review.rating} />
        <span className="kd-mono text-[10px] text-muted-foreground">Google review</span>
      </div>
      <blockquote className="mt-3 line-clamp-6 flex-1 text-[15px] leading-relaxed text-kd-ink">“{review.text}”</blockquote>
      <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
        <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-kd-soft font-display text-sm font-bold text-kd-blue" aria-hidden="true">
          {initials(review.author)}
        </span>
        <span className="min-w-0 flex-1">
          <b className="block truncate text-sm font-semibold text-kd-ink">{review.author}</b>
          <span className="text-xs text-muted-foreground">
            {review.store} store · {monthYear(review.date)}
          </span>
        </span>
        <ArrowUpRight className="h-4 w-4 flex-none text-muted-foreground" aria-hidden="true" />
      </div>
    </a>
  </li>
);

/** Moving row of the best Google reviews. Renders nothing until reviews have been imported. */
const ReviewsSection = () => {
  const reviews = bestReviews();
  if (reviews.length < 3) return null;

  return (
    <section className="py-10 md:py-24" id="reviews" aria-labelledby="reviews-heading">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Google reviews"
          title={<span id="reviews-heading">What Our Customers Say</span>}
          aside={
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div>
                <div className="flex items-baseline gap-2">
                  <b className="font-display text-4xl font-extrabold tracking-[-0.03em] text-kd-ink">{GOOGLE_RATING.value}</b>
                  <Stars value={GOOGLE_RATING.value} />
                </div>
                <span className="text-sm text-muted-foreground">{GOOGLE_RATING.count.toLocaleString("en-IN")} reviews on Google</span>
              </div>
              <div className="flex flex-col gap-1 text-sm font-semibold">
                {(Object.keys(REVIEW_LINKS) as GoogleReview["store"][]).map((store) => (
                  <a key={store} href={REVIEW_LINKS[store]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-kd-blue hover:underline">
                    {store} reviews <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          }
        />
      </div>

      {/* Two copies of the list make the loop seamless; the second is hidden from screen readers.
          The row pauses on hover or keyboard focus, and becomes a swipeable list for reduced motion. */}
      <div className="relative mt-2 overflow-hidden motion-reduce:overflow-x-auto md:mt-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-background to-transparent md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-background to-transparent md:w-24" />
        <ul
          className="flex w-max animate-scroll px-4 py-2 focus-within:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ animationDuration: `${reviews.length * 7}s` }}
        >
          {reviews.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
          {reviews.map((r) => (
            <ReviewCard key={`${r.id}-copy`} review={r} hidden />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ReviewsSection;
