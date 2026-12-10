import { describe, expect, it, vi } from "vitest";
import { isCallWarningPage } from "@/components/security/call-warning-pages";
import { locationJsonLd, openLocations } from "@/config/locations";

describe("public restaurant pages", () => {
  it("loads support content and order tracking when no marketplace is configured", async () => {
    vi.doMock("@/config/external-presence", async (original) => ({
      ...(await original<typeof import("@/config/external-presence")>()),
      orderingChannels: [],
    }));
    try {
      const { faqEntries } = await import("@/data/support");
      expect(faqEntries.some((entry) => entry.id === "direct-order-support")).toBe(true);
      const { Route } = await import("@/routes/track");
      expect(Route.options.component).toBeDefined();
    } finally {
      vi.doUnmock("@/config/external-presence");
    }
  });

  it("uses the two public locations and their recorded hours for structured data", () => {
    expect(openLocations.map((loc) => loc.slug)).toEqual(["ndg", "saint-leonard"]);
    for (const loc of openLocations) {
      const schema = locationJsonLd(loc);
      expect(schema.address.streetAddress).toBe(loc.address);
      expect(schema.openingHoursSpecification).toHaveLength(7);
      expect(
        schema.openingHoursSpecification?.every(
          (day) => day.opens === "11:00" && day.closes === "23:00",
        ),
      ).toBe(true);
    }
  });

  it("shows the call warning on account entry, checkout and individual receipts", () => {
    for (const path of [
      "/account/sign-in",
      "/account/sign-up",
      "/account/forgot-password",
      "/checkout/",
      "/orders/DJM-1",
    ]) {
      expect(isCallWarningPage(path)).toBe(true);
    }
    for (const path of ["/", "/menu", "/account", "/orders/", "/orders/history/detail"]) {
      expect(isCallWarningPage(path)).toBe(false);
    }
  });
});
