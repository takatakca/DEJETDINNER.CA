import { createFileRoute } from "@tanstack/react-router";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { LocationSheet } from "@/components/layout/location-sheet";
import { SearchOverlay } from "@/components/search/search-overlay";
import { Hero } from "@/components/home/hero";
import { MostOrdered } from "@/components/home/most-ordered";
import { OffersGrid } from "@/components/home/offers-grid";
import { CategoryExplorer } from "@/components/home/category-explorer";
import { CartPanel } from "@/components/order/cart-panel";
import { Rewards } from "@/components/home/rewards";
import { DealBanner } from "@/components/marketing/deal-banner";
import { StickyOrderCTA } from "@/components/layout/sticky-order-cta";
import { AccountModule } from "@/components/home/account-module";
import { AppPreview } from "@/components/home/app-preview";
import { GiftCardBlock } from "@/components/home/gift-card-block";
import { OrderYourWay } from "@/components/home/order-your-way";
import { FreshFromPPP } from "@/components/home/fresh-from-ppp";
import { NeedHelp } from "@/components/home/need-help";
import { LocationsSection } from "@/components/home/locations-section";
import { LocationStrip } from "@/components/home/location-strip";
import { PromoTicker } from "@/components/marketing/promo-ticker";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import { openLocations, locationJsonLd } from "@/config/locations";
import { canonicalUrl } from "@/config/site";
import { useBrand } from "@/context/brand";
import { currentBrand, currentOrigin } from "@/lib/brand/current";
import { brandJsonLd } from "@/lib/brand/schema";
import { itemForClover } from "@/lib/brand/facts";
import { FranchiseShell } from "@/components/franchise/franchise-shell";
import { BrandStorePage } from "@/components/franchise/brand-store";
import { brandSeo } from "@/lib/brand/facts";
import type { Brand } from "@/config/brands";

/** Home of a franchise domain: the brand's store page, its schema.org and its own canonical address. */
function franchiseHomeHead(brand: Brand) {
  const { title, description } = brandSeo(brand);
  const image = itemForClover(brand.heroItems[0] ?? "")?.image;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonicalUrl("/") },
      ...(image ? [{ property: "og:image", content: `${currentOrigin()}${image}` }] : []),
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(brandJsonLd(brand)) }],
  };
}

export const Route = createFileRoute("/")({
  head: () => {
    const brand = currentBrand();
    return brand.id === "dejeuner" ? pppHomeHead() : franchiseHomeHead(brand);
  },
  component: Index,
});

function pppHomeHead() {
  return {
    meta: [
      { title: "Déjeuner Montréal | NDG & Saint-Léonard" },
      {
        name: "description",
        content:
          "Explore our burgers, hot dogs, fries and poutines. Find the Déjeuner Montréal menu, addresses and directions for NDG and Saint-Léonard.",
      },
      { property: "og:title", content: "Déjeuner Montréal | NDG & Saint-Léonard" },
      {
        property: "og:description",
        content:
          "Burgers, hot dogs and poutines in Notre-Dame-de-Grâce and Saint-Léonard. Browse the menu and find your kitchen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: canonicalUrl("/") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": openLocations.map(locationJsonLd),
        }),
      },
    ],
  };
}

function Index() {
  const brand = useBrand();
  if (brand.id !== "dejeuner") {
    return (
      <FranchiseShell>
        <BrandStorePage brand={brand} origin={currentOrigin()} />
      </FranchiseShell>
    );
  }
  return <PPPIndex />;
}

function PPPIndex() {
  return (
    <div id="top" className="min-h-screen bg-background pb-16 lg:pb-0">
      <PromoTicker />
      <PPPHeader />
      <main>
        <Hero />
        <MostOrdered />
        <OffersGrid />
        <DealBanner />
        <CategoryExplorer />
        <OrderYourWay />
        <Rewards />
        <AccountModule />
        <AppPreview />
        <GiftCardBlock />
        <LocationsSection />
        <LocationStrip />
        <FreshFromPPP />
        <NeedHelp />
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <StickyOrderCTA />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
      <CartPanel />
    </div>
  );
}
