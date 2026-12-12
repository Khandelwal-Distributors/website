// Google reviews shown on the homepage. Filled by scripts/import-google-reviews.mjs from the
// listing owner's export (Google Takeout → Business Profile, or the Business Profile API, which
// share the same reviews.json format). Never edit reviews by hand, and never add any that a
// customer did not post.
import data from "./google-reviews.json";
import { SITE } from "@/lib/site";

export interface GoogleReview {
  /** Stable id from Google (the review's resource name). */
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** ISO date the review was posted (or last edited). */
  date: string;
  /** Which store the review is for. */
  store: "Bareilly" | "Shahjahanpur";
  /** Our reply, if any. */
  reply?: string;
}

export const GOOGLE_REVIEWS = data.reviews as GoogleReview[];

/** Overall Google rating as shown on the site (owner-confirmed, December 2026). */
export const GOOGLE_RATING = { value: 4.8, count: 892 };

/** Where "read all reviews" goes: each store's Google Maps listing. */
export const REVIEW_LINKS: Record<GoogleReview["store"], string> = {
  Bareilly: SITE.offices[0].maps,
  Shahjahanpur: SITE.offices[1].maps,
};

/**
 * The reviews worth showcasing: 5 stars, with enough text to say something (60–420 characters),
 * newest first, at most `limit`. Short "good service" reviews and long essays both read badly in a
 * moving row.
 */
export function bestReviews(limit = 14): GoogleReview[] {
  return GOOGLE_REVIEWS.filter((r) => r.rating === 5 && r.text.trim().length >= 60 && r.text.length <= 420)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}
