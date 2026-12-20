import { describe, expect, it } from "vitest";
import data from "@/data/locations-72.public.json";
import { confirmedCentres, pendingCentresCount } from "@/config/locations-72";

describe("Déjeuner Montréal public centre directory", () => {
  it("keeps all confirmed addresses and counts the five pending centres", () => {
    expect(confirmedCentres).toHaveLength(67);
    expect(new Set(confirmedCentres.map(({ id }) => id)).size).toBe(67);
    expect(pendingCentresCount).toBe(5);
    for (const centre of confirmedCentres) {
      expect(centre.address).toBeTruthy();
      expect(centre.city).toBeTruthy();
      expect(centre.postalCode).toBeTruthy();
    }
  });

  it("includes only the approved public fields", () => {
    expect(Object.keys(data).sort()).toEqual(["centres", "pendingCount"]);
    for (const centre of confirmedCentres) {
      expect(Object.keys(centre).sort()).toEqual([
        "address",
        "city",
        "id",
        "name",
        "postalCode",
        "province",
        "region",
      ]);
    }
  });
});
