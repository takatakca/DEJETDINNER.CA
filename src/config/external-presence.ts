/**
 * Single customer-facing registry of every external Déjeuner Montréal destination.
 *
 * Canonical business truth (address / phone / brand) lives in `src/config/business.ts`. Nothing here may override
 * it: marketplaces and directories are links, never authority.
 *
 * No delivery-app store page and no social profile of Déjeuner Montréal is recorded yet, so every list below is
 * empty and every link is null. Add a URL only when Matt confirms it; never reuse another restaurant's page.
 */

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

export const orderingChannels: OrderingChannelConfig[] = [];

export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: null as string | null,
    doorDash: null as string | null,
    skip: null as string | null,
  },
  social: {
    facebook: null as string | null,
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    x: null as string | null,
  },
  discovery: {
    google: null as string | null,
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
  },
  legacy: {
    yelpMontrealNord: null as string | null,
    trustindexMontrealNord: null as string | null,
    tripadvisorLegacy: null as string | null,
    tooGoodToGoMontrealNord: null as string | null,
    orderOnlineHochelaga: null as string | null,
    setmoreMontrealNord: null as string | null,
  },
} as const;

/** Brand social profiles safe to publish in structured data (none recorded yet). */
export const currentBrandSameAs: string[] = [];
