"use client";

import { useMemo, useState } from "react";
import { getProductById } from "@/lib/catalog";
import type { RecommendationResult } from "@/lib/types";

export function BudgetCalculator({ result }: { result: RecommendationResult }) {
  const defaults = useMemo(() => {
    const map: Record<string, number> = {};
    for (const block of result.categories) {
      map[block.category] = block.primary.estimatedMonthly ?? 0;
    }
    return map;
  }, [result.categories]);

  const [values, setValues] = useState(defaults);
  const [seats, setSeats] = useState(result.mode === "business" ? 3 : 1);

  const total = Object.values(values).reduce((sum, n) => sum + (Number.isFinite(n) ? n : 0), 0);
  const seatSensitive = result.mode === "business" ? Math.round(total * Math.max(seats / 3, 0.5)) : total;

  return (
    <section className="sp-panel rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-ink">Budget calculator</h2>
      <p className="mt-1 text-sm text-ink-soft">
        Adjust starting assumptions. These edits are local to this page and do not change the saved recommendation
        snapshot.
      </p>

      {result.mode === "business" ? (
        <label className="mt-4 flex items-center justify-between gap-3 text-sm">
          <span>Assumed seats / users</span>
          <input
            type="number"
            min={1}
            max={100}
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value) || 1)}
            className="w-24 rounded-md border border-line bg-paper-elevated px-2 py-1"
          />
        </label>
      ) : null}

      <div className="mt-4 space-y-3">
        {result.categories.map((block) => {
          const product = getProductById(block.primary.toolId);
          return (
            <label key={block.category} className="flex items-center justify-between gap-3 text-sm">
              <span className="text-ink-soft">
                {block.label}
                {product ? ` · ${product.name}` : ""}
                {block.optional ? " (optional)" : ""}
              </span>
              <div className="flex items-center gap-1">
                <span className="text-ink-soft">$</span>
                <input
                  type="number"
                  min={0}
                  value={values[block.category] ?? 0}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      [block.category]: Number(e.target.value) || 0,
                    }))
                  }
                  className="w-24 rounded-md border border-line bg-paper-elevated px-2 py-1 font-mono"
                />
              </div>
            </label>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-line pt-4">
        <p className="text-sm text-ink-soft">Live estimated monthly total</p>
        <p className="font-mono text-2xl text-teal">${seatSensitive}</p>
      </div>
    </section>
  );
}
