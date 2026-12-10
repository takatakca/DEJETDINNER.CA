/**
 * Social content model for the homepage "Fresh from Déjeuner Montréal" band.
 *
 * Today every post is `curated`/`ppp` — content written and photographed by
 * Déjeuner Montréal itself, never presented as a real Instagram/Facebook/TikTok post. The
 * `SocialFeedRepository` seam below is shaped so a real platform adapter
 * (Instagram/Facebook/TikTok) can be plugged in later without touching any
 * component. There is no network call here.
 */

const foodPizza = "";
const foodChicken = "";
const foodPoutine = "";
const foodPita = "";
const foodBurger = "";
const foodDessert = "";
const comboBurger = "";
const menuRotisserie = "";
import { NDG_LOCATION_ID } from "@/config/locations";

/** Where a post's content actually came from. */
export type SocialSource = "curated" | "instagram" | "facebook" | "tiktok";

/**
 * `ppp` = authored by Déjeuner Montréal for this site (must be labelled "From Déjeuner Montréal" and
 * never wear a platform badge). `platform` = a real post pulled from a
 * third-party platform (only valid once a live adapter is wired up).
 */
export type SocialProvenance = "ppp" | "platform";

export interface SocialPost {
  id: string;
  source: SocialSource;
  provenance: SocialProvenance;
  image: string;
  captionEn: string;
  captionFr: string;
  /** Real destination only. `null` means the card renders as non-clickable. */
  href: string | null;
  /** `null` = brand-wide post, shown for every location. */
  locationId: string | null;
  publishedAt: string;
}

/**
 * Déjeuner Montréal-authored cards. Images reuse the existing menu catalog imagery.
 * `href: null` because there is no real per-post destination to link to —
 * the cards intentionally render as non-clickable.
 */
// No published social posts yet: real photos and verified captions are pending from Matt (nothing invented).
const curatedPosts: SocialPost[] = [];

/**
 * A source of social posts. `CuratedSocialFeedRepository` is the only
 * implementation today. Future platform adapters (Instagram/Facebook/TikTok)
 * can implement the same interface — fetching real posts over the network —
 * and be swapped in without touching any component.
 */
export interface SocialFeedRepository {
  getPosts(locationId: string | null, limit?: number): SocialPost[];
}

class CuratedSocialFeedRepository implements SocialFeedRepository {
  constructor(private readonly posts: SocialPost[]) {}

  getPosts(locationId: string | null, limit = 8): SocialPost[] {
    const sorted = [...this.posts].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
    const scoped = sorted.filter((p) => p.locationId === locationId);
    const brandWide = sorted.filter((p) => p.locationId === null);
    const merged = [...scoped, ...brandWide.filter((p) => !scoped.includes(p))];
    const seen = new Set<string>();
    const deduped = merged.filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)));
    return deduped.slice(0, limit);
  }
}

/** Active repository. Swap this instance for a live one once available. */
export const socialFeedRepository: SocialFeedRepository = new CuratedSocialFeedRepository(
  curatedPosts,
);

/** Convenience wrapper kept for existing call sites. */
export function getSocialPosts(locationId: string | null, limit = 8): SocialPost[] {
  return socialFeedRepository.getPosts(locationId, limit);
}
