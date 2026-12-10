import { describe, expect, it } from "vitest";
import { BRANDS, DEFAULT_BRAND_ID } from "@/config/brands";
import { cloverItemMap } from "@/config/clover-item-map";
import { isSideDish, menuItems } from "@/data/menu";

/**
 * Menu master v3 (Matt): DUO +2,50 $ (breuvage only), TRIO +5 $, COMBO +7 $. These supplements come from the
 * Clover modifier groups of each dish; this test pins them for every dish of this restaurant, so a Clover re-sync
 * that changes a supplement fails here instead of silently changing what customers pay.
 */
const brand = BRANDS.find((b) => b.id === DEFAULT_BRAND_ID)!;
const cloverIds = new Set(brand.menu.flatMap((r) => r.items));
const siteIds = new Set(cloverItemMap.filter((m) => cloverIds.has(m.clover)).map((m) => m.site));
const ownItems = menuItems.filter((i) => siteIds.has(i.id));

const DRINKS = /pepsi|7up|crush|cream soda|root beer|ginger ale|coca|coke|eau/i;
const groupsLike = (re: RegExp) =>
  ownItems.flatMap((i) =>
    (i.modifierGroups ?? [])
      .filter((g) => re.test(g.labelFr))
      .map((g) => ({ item: i.id, group: g })),
  );

describe("DUO / TRIO / COMBO supplements (master v3)", () => {
  it("covers this restaurant's dishes", () => {
    expect(ownItems.length).toBeGreaterThanOrEqual(10);
  });

  it("DUO adds exactly 2,50 $ and only offers a breuvage", () => {
    const duos = groupsLike(/^duo\b/i);
    expect(duos.length).toBeGreaterThan(0);
    for (const { group } of duos) {
      for (const c of group.choices) {
        expect(c.priceDelta).toBe(2.5);
        expect(c.labelFr).toMatch(DRINKS);
      }
    }
  });

  it("TRIO adds exactly 5 $", () => {
    const trios = groupsLike(/^trio\b/i).filter(({ group }) =>
      group.choices.some((c) => (c.priceDelta ?? 0) > 0),
    );
    expect(trios.length).toBeGreaterThan(0);
    for (const { group } of trios) for (const c of group.choices) expect(c.priceDelta).toBe(5);
  });

  it("COMBO adds exactly 7 $", () => {
    const combos = groupsLike(/^combo\b/i);
    expect(combos.length).toBeGreaterThan(0);
    for (const { group } of combos) for (const c of group.choices) expect(c.priceDelta).toBe(7);
  });

  it("COMBO is offered on main dishes only, never on fries (a side)", () => {
    const sides = ownItems.filter((i) => isSideDish(i.id));
    expect(sides.length).toBeGreaterThan(0);
    for (const i of sides) {
      expect((i.modifierGroups ?? []).some((g) => /^combo\b/i.test(g.labelFr))).toBe(false);
    }
    const mainsWithCombo = ownItems.filter(
      (i) => !isSideDish(i.id) && (i.modifierGroups ?? []).some((g) => /^combo\b/i.test(g.labelFr)),
    );
    expect(mainsWithCombo.length).toBeGreaterThan(0);
  });

  it("never shows a supplement without a price", () => {
    for (const { group } of [...groupsLike(/^duo\b/i), ...groupsLike(/^combo\b/i)]) {
      for (const c of group.choices) expect(c.priceDelta).not.toBeNull();
    }
  });
});
