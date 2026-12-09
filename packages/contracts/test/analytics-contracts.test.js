import { describe, expect, it } from "vitest";
import {
  assertValidAnalyticsRequest,
  assertValidFilter,
  assertValidMetric,
  createAnalyticsResponse,
  filter,
  metric
} from "../src/index.js";

describe("RotaFlow analytics contracts", () => {
  it("accepts a grouped request by modal", () => {
    expect(() => assertValidAnalyticsRequest({
      type: "grouped",
      metrics: [metric("freight_cost_usd", "sum", "total_freight_cost")],
      dimensions: [{ field: "modal" }],
      filters: [filter("status", "equals", "delayed")]
    })).not.toThrow();
  });

  it("accepts a time series request by creation date", () => {
    expect(() => assertValidAnalyticsRequest({
      type: "timeseries",
      metrics: [metric("shipment_id", "count", "shipment_count")],
      timeSeries: { field: "created_at", interval: "month" }
    })).not.toThrow();
  });

  it("accepts a paginated shipment listing", () => {
    expect(() => assertValidAnalyticsRequest({
      type: "shipments",
      pagination: { page: 1, pageSize: 25 },
      sort: { field: "created_at", direction: "desc" }
    })).not.toThrow();
  });

  it("rejects an unknown metric field", () => {
    expect(() => assertValidMetric(metric("unknown_field", "sum")))
      .toThrow("metrics.field is not a valid analytics field");
  });

  it("rejects a dimension that is not groupable", () => {
    expect(() => assertValidAnalyticsRequest({
      type: "grouped",
      metrics: [metric("shipment_id", "count")],
      dimensions: [{ field: "freight_cost_usd" }]
    })).toThrow("dimensions[0].field cannot be a dimension");
  });

  it("rejects a metric operation incompatible with the field", () => {
    expect(() => assertValidMetric(metric("modal", "sum")))
      .toThrow("cannot be used with metric operations");
  });

  it("rejects an unknown filter field", () => {
    expect(() => assertValidFilter(filter("not_a_field", "equals", "value")))
      .toThrow("filters.field is not a valid analytics field");
  });

  it("rejects an invalid time series field", () => {
    expect(() => assertValidAnalyticsRequest({
      type: "timeseries",
      metrics: [metric("shipment_id", "count")],
      timeSeries: { field: "modal", interval: "day" }
    })).toThrow("timeSeries.field must be a date field");
  });

  it("rejects a page size above the contract limit", () => {
    expect(() => assertValidAnalyticsRequest({
      type: "shipments",
      pagination: { page: 1, pageSize: 101 }
    })).toThrow("pagination.pageSize must be an integer between 1 and 100");
  });

  it("creates a transport-independent response", () => {
    expect(createAnalyticsResponse([
      {
        dimensions: { modal: "maritime" },
        metrics: { shipment_count: 10 }
      }
    ], { total: 1 })).toEqual({
      data: [{
        dimensions: { modal: "maritime" },
        metrics: { shipment_count: 10 }
      }],
      meta: { total: 1 }
    });
  });
});
