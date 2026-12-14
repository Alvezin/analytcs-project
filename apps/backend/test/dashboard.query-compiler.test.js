import { describe, expect, it } from "vitest";
import { compileDashboardQuery } from "../src/modules/dashboard/dashboard.query-compiler.js";

describe("compileDashboardQuery", () => {
  it("compiles dashboard aggregations and frontend filters", () => {
    const query = compileDashboardQuery({
      filters: [{ field: "distribution_center", operator: "equals", value: "CD Cajamar (SP)" }]
    });

    expect(query.query.bool.filter).toEqual([
      { term: { distribution_center: "CD Cajamar (SP)" } }
    ]);
    expect(query.aggs).toEqual(expect.objectContaining({
      total_shipments: expect.any(Object),
      on_time: expect.any(Object),
      by_modal: expect.any(Object),
      otif_by_week: expect.any(Object)
    }));
  });
});
