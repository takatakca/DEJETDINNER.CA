import { pppBusiness } from "@/config/business";
import { externalPresence } from "@/config/external-presence";
import { generatedCategories, generatedItems } from "@/data/catalog.generated";
import { mostOrderedItemIds } from "@/data/collections.generated";
import { withClover } from "@/data/clover/overlay";
import type { ModifierChoice, ModifierGroup } from "@/data/catalog-types";

export type { ModifierChoice, ModifierGroup };

export type { Lang } from "@/i18n/types";
export type OrderMode = "pickup" | "delivery";

export interface MenuCategory {
  id: string;
  slug: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  /** CAD. null when pricing is configured per location and not confirmed here. */
  price: number | null;
  /** Struck-through reference price when a configured promo is active. */
  compareAtPrice?: number | null;
  isAvailable: boolean;
  badges: Array<"popular" | "new" | "deal">;
  locationIds: string[];
  /** Clover's option groups for this item (min / max and option prices from Clover). */
  modifierGroups?: ModifierGroup[];
  /**
   * The Clover inventory item behind this site slot (`src/config/clover-item-map.ts`); null when the slot has
   * none, and then the item cannot be ordered online.
   */
  cloverItemId?: string | null;
}

export interface Offer {
  id: string;
  titleEn: string;
  titleFr: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  image: string;
  price: number | null;
  compareAtPrice?: number | null;
  locationIds: string[];
  modes: OrderMode[];
  startsAt: string | null;
  endsAt: string | null;
}

export interface Location {
  id: string;
  slug: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: string | null;
  /** null when hours are not confirmed for this location. */
  hours: string | null;
  services: string[];
  channels: Array<{ id: string; label: string; kind: "direct" | "marketplace" | "surplus" }>;
  status: "open" | "coming-soon";
  /**
   * Customer handoff destinations. Every value is per-location and configurable;
   * `null` means "not configured yet" and the UI hides the shortcut.
   */
  links: {
    directPickupUrl: string | null;
    directDeliveryUrl: string | null;
    uberEatsUrl: string | null;
    doorDashUrl: string | null;
    skipUrl: string | null;
    tooGoodToGoUrl: string | null;
    phoneOrderNumber: string | null;
  };
}

const NDG = "loc-ndg-somerled";

export const categories: MenuCategory[] = generatedCategories.map((c) => ({ ...c }));

/**
 * 175 published NDG items across 17 categories, generated from the restaurant's
 * live ordering menu. Facts (names, prices, promos, option groups) are real;
 * customer-facing wording is Déjeuner Montréal's own.
 */
const popularSet = new Set(mostOrderedItemIds);

/**
 * Menu master v3: the COMBO supplement (+7 $) is for main dishes only. Fries are a side, so their Clover
 * "Combo — petite poutine + breuvage" group is not offered (the TRIO upgrade stays).
 */
export const isSideDish = (itemId: string): boolean => itemId.startsWith("frites-");

/**
 * Every site item carries its Clover item's real price, options, photo and availability (`withClover`); the
 * names, categories and placement stay the site's own.
 */
export const menuItems: MenuItem[] = generatedItems.map((generated) => {
  const withOptions = withClover(generated);
  const i = isSideDish(withOptions.id)
    ? {
        ...withOptions,
        modifierGroups: (withOptions.modifierGroups ?? []).filter(
          (g) => !/^combo\b/i.test(g.labelFr),
        ),
      }
    : withOptions;
  return {
    ...i,
    badges: [
      ...(popularSet.has(i.id) ? (["popular"] as const) : []),
      ...(i.compareAtPrice ? (["deal"] as const) : []),
    ] as MenuItem["badges"],
    locationIds: [NDG],
  };
});

/** Offer cards show the real Clover price and photo of the item they promote. */
function fromItem(itemId: string, fallbackImage: string) {
  const item = menuItems.find((i) => i.id === itemId);
  return { price: item?.price ?? null, image: item?.image ?? fallbackImage };
}

export const offers: Offer[] = [
  {
    id: "off-trio-3",
    titleEn: "Trio #3: double cheeseburger",
    titleFr: "Trio #3 : cheeseburger double",
    descriptionEn: "Double cheeseburger with onion rings, fries and a breuvage.",
    descriptionFr: "Cheeseburger double avec rondelles d’oignon, frites et breuvage.",
    ...fromItem("trio-3-cheeseburger-double-rondelles-d-oignon-boisso", ""),
    compareAtPrice: null,
    locationIds: [NDG],
    modes: ["pickup", "delivery"],
    startsAt: null,
    endsAt: null,
  },
  {
    id: "off-trio-8",
    titleEn: "Trio #8: 2 Michigan hot dogs",
    titleFr: "Trio #8 : 2 hot-dogs Michigan",
    descriptionEn: "Two Michigan hot dogs, fries and a breuvage.",
    descriptionFr: "Deux hot-dogs Michigan, frites et breuvage.",
    ...fromItem("trio-8-2-hot-dogs-michigan-frites-breuvage", ""),
    compareAtPrice: null,
    locationIds: [NDG],
    modes: ["pickup", "delivery"],
    startsAt: null,
    endsAt: null,
  },
  {
    id: "off-poutine",
    titleEn: "All-dressed poutine",
    titleFr: "Poutine toute garnie",
    descriptionEn: "Our all-dressed poutine.",
    descriptionFr: "Notre poutine toute garnie.",
    ...fromItem("poutine-toute-garnie", ""),
    compareAtPrice: null,
    locationIds: [NDG],
    modes: ["pickup", "delivery"],
    startsAt: null,
    endsAt: null,
  },
];

export const locations: Location[] = [
  {
    id: NDG,
    slug: "notre-dame-de-grace",
    name: `Déjeuner Montréal ${pppBusiness.shortLocationName}`,
    address: pppBusiness.address.line1,
    city: pppBusiness.address.city,
    province: pppBusiness.address.province,
    postalCode: pppBusiness.address.postalCode,
    phone: pppBusiness.phone.display,
    hours: null,
    services: ["Pickup", "Delivery"],
    channels: [{ id: "direct", label: "Déjeuner Montréal Direct", kind: "direct" }],
    status: "open",
    links: {
      directPickupUrl: null,
      directDeliveryUrl: null,
      uberEatsUrl: externalPresence.ordering.uberEats,
      doorDashUrl: externalPresence.ordering.doorDash,
      skipUrl: externalPresence.ordering.skip,
      /** No confirmed NDG Too Good To Go listing — the MTL-Nord one is legacy. */
      tooGoodToGoUrl: null,
      phoneOrderNumber: pppBusiness.phone.e164,
    },
  },
];

export function categoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function itemsInCategory(categoryId: string) {
  return menuItems.filter((i) => i.categoryId === categoryId);
}
