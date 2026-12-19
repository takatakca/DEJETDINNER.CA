import { describe, expect, it } from "vitest";
import { BRANDS, DEFAULT_BRAND_ID } from "@/config/brands";
import { cloverItemMap } from "@/config/clover-item-map";
import { menuRepository } from "@/lib/menu-repository";

/**
 * Customer-facing menu scope: only this restaurant's dishes (the two rails of the home brand, 12 Clover ids)
 * appear in lists, categories, search and collections. Sister-brand dishes stay resolvable by id for existing
 * orders only (getItem); that wider access is an open owner decision, so it is deliberately not asserted here.
 */
const brand = BRANDS.find((b) => b.id === DEFAULT_BRAND_ID)!;
const cloverIds = [...new Set(brand.menu.flatMap((r) => r.items))];
const siteIds = cloverIds.map((c) => cloverItemMap.find((m) => m.clover === c)?.site);

describe("menu scope of the home brand", () => {
  it("defines 12 distinct Clover dishes, every one mapped to a site item", () => {
    expect(cloverIds).toHaveLength(12);
    expect(siteIds.every(Boolean)).toBe(true);
    for (const id of siteIds) expect(menuRepository.getItem(id as string)).not.toBeNull();
  });

  it("lists exactly those 12 dishes to customers", () => {
    const listed = menuRepository
      .getItems(null)
      .map((i) => i.id)
      .sort();
    expect(listed).toEqual([...(siteIds as string[])].sort());
  });

  it("keeps categories, search and collections inside the same 12 dishes", () => {
    const allowed = new Set(siteIds as string[]);
    for (const c of menuRepository.getCategories(null)) {
      for (const i of menuRepository.getItemsInCategory(c.id, null))
        expect(allowed.has(i.id)).toBe(true);
    }
    for (const col of menuRepository.getCollections()) {
      for (const id of col.itemIds) expect(allowed.has(id)).toBe(true);
    }
    for (const q of ["poutine", "pizza", "shawarma", "poulet"]) {
      for (const i of menuRepository.findMenuItems({ query: q } as never))
        expect(allowed.has(i.id)).toBe(true);
    }
  });
});
