import { describe, expect, it, vi } from "vitest";
import { buildApp } from "../src/app.js";

describe("analytics routes", () => {
  it("returns the public analytics schema", async () => {
    const app = buildApp();

    const response = await app.inject({
      method: "GET",
      url: "/api/analytics/schema"
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().fields).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: "modal", type: "keyword" }),
      expect.objectContaining({ name: "created_at", type: "date" })
    ]));

    await app.close();
  });

  it("executes a grouped analytics request", async () => {
    const repository = {
      search: vi.fn().mockResolvedValue({
        took: 4,
        aggregations: {
          by_modal: {
            buckets: [
              {
                key: "maritime",
                doc_count: 10,
                shipment_count: { value: 10 }
              }
            ]
          }
        }
      })
    };
    const app = buildApp({ repository });

    const response = await app.inject({
      method: "POST",
      url: "/api/analytics/query",
      payload: {
        type: "grouped",
        metrics: [
          { field: "shipment_id", operation: "count", alias: "shipment_count" }
        ],
        dimensions: [{ field: "modal" }]
      }
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      data: [{
        dimensions: { modal: "maritime" },
        metrics: { shipment_count: 10 }
      }],
      meta: { tookMs: 4 }
    });
    expect(repository.search).toHaveBeenCalledWith(expect.objectContaining({
      aggs: expect.objectContaining({ by_modal: expect.any(Object) })
    }));

    await app.close();
  });

  it("returns the dashboard response using frontend filters", async () => {
    const repository = {
      search: vi.fn().mockResolvedValue({
        took: 3,
        aggregations: {
          total_shipments: { value: 1 },
          on_time: { doc_count: 1 },
          active_shipments: { doc_count: 0 },
          predicted_delays: { doc_count: 0 },
          critical_delays: { doc_count: 0 },
          total_freight_brl: { value: 100 },
          total_distance_km: { value: 10 }
        }
      })
    };
    const app = buildApp({ repository });

    const response = await app.inject({
      method: "POST",
      url: "/api/analytics/dashboard",
      payload: { filters: [{ field: "status", operator: "equals", value: "on-time" }] }
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().kpis).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: "otif", value: 100 })
    ]));
    expect(repository.search).toHaveBeenCalledWith(expect.objectContaining({
      query: expect.objectContaining({ bool: expect.any(Object) })
    }));

    await app.close();
  });

  it("returns 400 for an invalid analytics request", async () => {
    const app = buildApp({ repository: { search: vi.fn() } });

    const response = await app.inject({
      method: "POST",
      url: "/api/analytics/query",
      payload: {
        type: "grouped",
        metrics: [{ field: "unknown", operation: "sum", alias: "total" }],
        dimensions: [{ field: "modal" }]
      }
    });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toMatchObject({
      error: "INVALID_ANALYTICS_REQUEST"
    });

    await app.close();
  });

  it("returns 500 without exposing repository errors", async () => {
    const app = buildApp({
      repository: {
        search: vi.fn().mockRejectedValue(new Error("Elasticsearch credentials leaked"))
      }
    });

    const response = await app.inject({
      method: "POST",
      url: "/api/analytics/query",
      payload: {
        type: "kpis",
        metrics: [{ field: "shipment_id", operation: "count", alias: "shipment_count" }]
      }
    });

    expect(response.statusCode).toBe(500);
    expect(response.json()).toEqual({
      error: "ANALYTICS_QUERY_FAILED",
      message: "Unable to execute analytics query"
    });

    await app.close();
  });

});
