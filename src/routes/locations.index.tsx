import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import { canOrder, comingSoonLocations, openLocations, pastLocations } from "@/config/locations";
import { confirmedCentres, pendingCentresCount } from "@/config/locations-72";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/locations/")({
  head: () => ({
    meta: [
      { title: "Déjeuner Montréal Locations | Montréal & Area" },
      {
        name: "description",
        content:
          "Find Déjeuner Montréal in Notre-Dame-de-Grâce and Saint-Léonard. Get addresses, phone numbers and directions for both kitchens.",
      },
      { property: "og:title", content: "Déjeuner Montréal Locations" },
      {
        property: "og:description",
        content: "Addresses and directions for Déjeuner Montréal in NDG and Saint-Léonard.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/locations") },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/locations") }],
  }),
  component: LocationsPage,
});

function LocationsPage() {
  const { t } = usePPP();

  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-[110rem] px-3 pt-24 sm:px-6 lg:pt-28">
        <h1 className="font-display text-5xl uppercase leading-[0.85] sm:text-7xl">
          {t("Our locations", "Nos emplacements")}
        </h1>
        <Section
          title={t("Our kitchens", "Nos cuisines", "Nuestras cocinas")}
          locations={openLocations}
          badgeClass="border-primary text-accent"
        />
        <Section
          title={t("Coming soon", "Bientôt ouvert")}
          locations={comingSoonLocations}
          badgeClass="border-accent text-accent"
        />
        <Section
          title={t("Past locations", "Anciens emplacements")}
          locations={pastLocations}
          badgeClass="border-border text-muted-foreground"
        />
        <section className="mt-10" aria-labelledby="shopping-centres">
          <h2 id="shopping-centres" className="font-display text-2xl uppercase leading-none">
            {t("Shopping centres", "Centres commerciaux", "Centros comerciales")}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {confirmedCentres.map((centre) => (
              <li key={centre.id} className="border border-border bg-card p-4">
                <h3 className="font-display text-xl uppercase leading-tight">{centre.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {centre.address}, {centre.city} ({centre.province}) {centre.postalCode}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{centre.region}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            {t(
              `${pendingCentresCount} more locations to be confirmed.`,
              `${pendingCentresCount} autres emplacements à confirmer.`,
              `${pendingCentresCount} ubicaciones más por confirmar.`,
            )}
          </p>
        </section>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}

function Section({
  title,
  locations,
  badgeClass,
}: {
  title: string;
  locations: typeof openLocations;
  badgeClass: string;
}) {
  const { t } = usePPP();
  if (locations.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl uppercase leading-none">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((l) => (
          <li key={l.id} className="border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="font-display text-xl uppercase leading-tight">{l.neighborhood}</p>
              <span
                className={`shrink-0 border px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-widest ${badgeClass}`}
              >
                {l.lifecycleStatus === "open"
                  ? t("Open", "Ouvert")
                  : l.lifecycleStatus === "coming_soon"
                    ? t("Coming soon", "Bientôt")
                    : t("Closed", "Fermé")}
              </span>
            </div>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {l.address}, {l.city} ({l.province})
              </span>
            </p>
            <Link
              to="/locations/$slug"
              params={{ slug: l.slug }}
              className="mt-3 inline-block border border-border px-4 py-2 text-xs font-bold uppercase tracking-widest focus-ppp hover:border-primary"
            >
              {canOrder(l)
                ? t("Order / details", "Commander / détails")
                : t("View details", "Voir les détails")}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
