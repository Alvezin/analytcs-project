import { describe, expect, it } from "vitest";
import { compileAnalyticsQuery } from "../src/modules/analytics/elasticsearch-query-compiler.js";

describe("compileAnalyticsQuery", () => {
  it("compiles KPI aggregations", () => {
    const query = compileAnalyticsQuery({
      type: "kpis",
      metrics: [
        { field: "freight_cost_usd", operation: "sum", alias: "total_freight_cost" },
        { field: "shipment_id", operation: "count", alias: "shipment_count" }
      ],
      filters: [
        { field: "status", operator: "equals", value: "delayed" }
      ]
    });

    expect(query).toEqual({
      size: 0,
      query: {
        bool: {
          filter: [
            { term: { status: "delayed" } }
          ]
        }
      },
      aggs: {
        total_freight_cost: { sum: { field: "freight_cost_usd" } },
        shipment_count: { value_count: { field: "shipment_id" } }
      }
    });
  });

  it("compiles grouping by dimension", () => {
    const query = compileAnalyticsQuery({
      type: "grouped",
      metrics: [
        { field: "shipment_id", operation: "count", alias: "shipment_count" }
      ],
      dimensions: [{ field: "modal" }]
    });

    expect(query).toEqual({
      size: 0,
      query: { bool: { filter: [] } },
      aggs: {
        by_modal: {
          terms: { field: "modal", size: 100 },
          aggs: {
            shipment_count: { value_count: { field: "shipment_id" } }
          }
        }
      }
    });
  });

  it("compiles a time series by month", () => {
    const query = compileAnalyticsQuery({
      type: "timeseries",
      metrics: [
        { field: "freight_cost_usd", operation: "avg", alias: "average_freight_cost" }
      ],
      timeSeries: { field: "created_at", interval: "month" }
    });

    expect(query).toEqual({
      size: 0,
      query: { bool: { filter: [] } },
      aggs: {
        by_created_at: {
          date_histogram: {
            field: "created_at",
            calendar_interval: "month"
          },
          aggs: {
            average_freight_cost: { avg: { field: "freight_cost_usd" } }
          }
        }
      }
    });
  });

  it("compiles a paginated shipment listing", () => {
    const query = compileAnalyticsQuery({
      type: "shipments",
      filters: [
        { field: "modal", operator: "equals", value: "maritime" }
      ],
      pagination: { page: 2, pageSize: 25 },
      sort: { field: "created_at", direction: "desc" }
    });

    expect(query).toEqual({
      from: 25,
      size: 25,
      query: {
        bool: {
          filter: [
            { term: { modal: "maritime" } }
          ]
        }
      },
      sort: [{ created_at: { order: "desc" } }]
    });
  });

  it("compiles an in filter and a numeric range", () => {
    const query = compileAnalyticsQuery({
      type: "shipments",
      filters: [
        { field: "status", operator: "in", value: ["delayed", "critical"] },
        { field: "freight_cost_usd", operator: "between", value: [1000, 5000] }
      ]
    });

    expect(query.query.bool.filter).toEqual([
      { terms: { status: ["delayed", "critical"] } },
      { range: { freight_cost_usd: { gte: 1000, lte: 5000 } } }
    ]);
  });

  it("rejects an invalid request before compiling", () => {
    expect(() => compileAnalyticsQuery({
      type: "grouped",
      metrics: [{ field: "unknown", operation: "sum", alias: "total" }],
      dimensions: [{ field: "modal" }]
    })).toThrow("metrics[0].field is not a valid analytics field");
  });
});
