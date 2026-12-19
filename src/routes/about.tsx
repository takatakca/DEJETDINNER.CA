import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import { canonicalUrl, SITE_URL } from "@/config/site";
import { openLocations } from "@/config/locations";
import { pppBusiness } from "@/config/business";

const TITLE_EN = "About | Déjeuner Montréal";
const TITLE_FR = "À propos | Déjeuner Montréal";
const DESC_EN =
  "Déjeuner Montréal: breakfast and fast food in Montréal, open every day 11 a.m. to 11 p.m. at NDG and Saint-Léonard. Order online, pickup or delivery.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE_EN },
      { name: "description", content: DESC_EN },
      { property: "og:title", content: TITLE_EN },
      { property: "og:description", content: DESC_EN },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/about") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/about") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": canonicalUrl("/about"),
              url: canonicalUrl("/about"),
              name: TITLE_EN,
              description: DESC_EN,
              about: { "@type": "Organization", name: "Déjeuner Montréal", url: SITE_URL },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "About",
                  item: canonicalUrl("/about"),
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: AboutPage,
});

/* --------------------------------- page --------------------------------- */

function AboutPage() {
  const { t } = usePPP();
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="mx-auto max-w-[60rem] px-3 py-10 sm:px-6 sm:py-16">
          <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            {t("About", "À propos")}
          </p>
          <h1 className="mt-3 font-display text-[2.6rem] uppercase leading-[0.9] sm:text-7xl">
            Déjeuner Montréal
          </h1>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
            {t(
              "Breakfast and fast food in Montréal, open every day from 11 a.m. to 11 p.m. Order online for pickup or delivery, or call us.",
              "Déjeuner et fast food à Montréal, ouvert tous les jours de 11 h à 23 h. Commandez en ligne pour ramassage ou livraison, ou appelez-nous.",
            )}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {openLocations.map((l) => (
              <li key={l.id} className="border border-border p-4">
                <p className="flex items-center gap-2 font-display text-lg uppercase">
                  <MapPin className="h-4 w-4 text-accent" aria-hidden /> {l.neighborhood}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {l.address}, {l.city} {l.postalCode}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("Every day 11 a.m. – 11 p.m.", "Tous les jours 11 h – 23 h")}
                </p>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${pppBusiness.phone.e164}`}
            className="mt-8 inline-flex items-center gap-2 border border-border px-4 py-3 text-sm font-bold uppercase tracking-wider hover:border-primary"
          >
            <Phone className="h-4 w-4" aria-hidden /> {pppBusiness.phone.display}
          </a>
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
