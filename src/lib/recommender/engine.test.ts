import { describe, expect, it } from "vitest";
import { GOLDEN_PROFILES } from "@/data/golden-profiles";
import { recommend } from "@/lib/recommender/engine";
import { getProductById } from "@/lib/catalog";

function matchesExpectation(actual: string | undefined, expected: string | string[]) {
  if (!actual) return false;
  return Array.isArray(expected) ? expected.includes(actual) : actual === expected;
}

describe("golden profiles", () => {
  it("covers at least 20 reviewed profiles", () => {
    expect(GOLDEN_PROFILES.length).toBeGreaterThanOrEqual(20);
  });

  for (const profile of GOLDEN_PROFILES) {
    it(`${profile.id}: ${profile.label}`, () => {
      const result = recommend(profile.mode, profile.answers);

      expect(result.mode).toBe(profile.mode);
      expect(result.categories.length).toBeGreaterThanOrEqual(profile.minCategories ?? 2);

      for (const block of result.categories) {
        expect(block.primary.reasons.length).toBeGreaterThanOrEqual(2);
        expect(block.primary.score).toBeGreaterThan(0);
        expect(getProductById(block.primary.toolId)).toBeTruthy();
      }

      if (profile.expectCategories) {
        const cats = result.categories.map((c) => c.category);
        for (const category of profile.expectCategories) {
          expect(cats).toContain(category);
        }
      }

      if (profile.expectPrimary) {
        for (const [category, expected] of Object.entries(profile.expectPrimary)) {
          const block = result.categories.find((c) => c.category === category);
          expect(
            matchesExpectation(block?.primary.toolId, expected),
            `${profile.id} expected ${category}=${JSON.stringify(expected)} got ${block?.primary.toolId}`,
          ).toBe(true);
        }
      }

      if (profile.rejectPrimary) {
        for (const [category, rejected] of Object.entries(profile.rejectPrimary)) {
          const block = result.categories.find((c) => c.category === category);
          if (!block) continue;
          expect(rejected).not.toContain(block.primary.toolId);
        }
      }

      // Determinism: same answers => same primary picks
      const again = recommend(profile.mode, profile.answers);
      expect(again.categories.map((c) => `${c.category}:${c.primary.toolId}`)).toEqual(
        result.categories.map((c) => `${c.category}:${c.primary.toolId}`),
      );
    });
  }
});

describe("scoring integrity", () => {
  it("never includes commission signals in reason types", () => {
    const result = recommend("developer", GOLDEN_PROFILES[0].answers);
    for (const block of result.categories) {
      for (const reason of block.primary.reasons) {
        expect(reason.type).not.toBe("commission" as typeof reason.type);
        expect(reason.text.toLowerCase()).not.toContain("commission");
      }
    }
  });
});
