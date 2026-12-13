import { describe, expect, it } from "vitest";
import { mapDashboardResponse } from "../src/modules/dashboard/dashboard.response-mapper.js";

describe("mapDashboardResponse", () => {
  it("maps KPI aggregations and chart series without Elasticsearch structures", () => {
    const response = mapDashboardResponse({
      took: 7,
      aggregations: {
        total_shipments: { value: 100 },
        on_time: { doc_count: 92 },
        active_shipments: { doc_count: 40 },
        predicted_delays: { doc_count: 8 },
        critical_delays: { doc_count: 2 },
        total_freight_brl: { value: 5100 },
        total_distance_km: { value: 1000 },
        by_modal: { buckets: [{ key: "road", doc_count: 60 }] },
        by_carrier: { buckets: [{ key: "DHL Aviation", doc_count: 40 }] },
        by_distribution_center: { buckets: [{ key: "CD Cajamar (SP)", average_lead_time: { value: 3.5 } }] },
        otif_by_week: { buckets: [{ key: 1, key_as_string: "2026-01-01", total: { value: 10 }, on_time: { doc_count: 9 } }] }
      }
    });

    expect(response.kpis).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: "otif", value: 92 }),
      expect.objectContaining({ id: "average_cost_per_km", value: 5.1 })
    ]));
    expect(response.charts).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: "volume_by_modal", categories: ["road"] }),
      expect.objectContaining({ id: "otif_by_week" })
    ]));
    expect(response.meta).toEqual({ took_ms: 7 });
  });
});
