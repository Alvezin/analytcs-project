import { describe, expect, it } from "vitest";
import { createAnalyticsQuery } from "../src/modules/analytics/query/index.js";

describe("AnalyticsQueryBuilder", () => {
  it("builds a KPI query", () => {
    const request = createAnalyticsQuery("kpis")
      .addMetric({
        field: "freight_cost_usd",
        operation: "sum",
        alias: "total_freight_cost"
      })
      .where({ field: "status", operator: "equals", value: "delayed" })
      .build();

    expect(request).toEqual({
      type: "kpis",
      metrics: [
        {
          field: "freight_cost_usd",
          operation: "sum",
          alias: "total_freight_cost"
        }
      ],
      filters: [
        { field: "status", operator: "equals", value: "delayed" }
      ]
    });
  });

  it("builds a grouped query by modal", () => {
    const request = createAnalyticsQuery("grouped")
      .addMetric({ field: "shipment_id", operation: "count", alias: "shipment_count" })
      .groupBy("modal")
      .build();

    expect(request).toEqual({
      type: "grouped",
      metrics: [
        { field: "shipment_id", operation: "count", alias: "shipment_count" }
      ],
      dimensions: [{ field: "modal" }]
    });
  });

  it("builds a time series query", () => {
    const request = createAnalyticsQuery("timeseries")
      .addMetric({ field: "shipment_id", operation: "count", alias: "shipment_count" })
      .timeSeries("created_at", "month")
      .build();

    expect(request).toEqual({
      type: "timeseries",
      metrics: [
        { field: "shipment_id", operation: "count", alias: "shipment_count" }
      ],
      timeSeries: { field: "created_at", interval: "month" }
    });
  });

  it("builds a paginated shipment listing", () => {
    const request = createAnalyticsQuery("shipments")
      .where({ field: "modal", operator: "equals", value: "maritime" })
      .paginate(2, 25)
      .orderBy("created_at", "desc")
      .build();

    expect(request).toEqual({
      type: "shipments",
      filters: [
        { field: "modal", operator: "equals", value: "maritime" }
      ],
      pagination: { page: 2, pageSize: 25 },
      sort: { field: "created_at", direction: "desc" }
    });
  });

  it("rejects an unsupported query type", () => {
    expect(() => createAnalyticsQuery("raw-elasticsearch")).toThrow(
      "Query type is not supported"
    );
  });

  it("rejects a method that does not belong to the query type", () => {
    expect(() => createAnalyticsQuery("kpis").groupBy("modal")).toThrow(
      "groupBy is not available for kpis queries"
    );
  });

  it("rejects an invalid field when build is called", () => {
    expect(() => createAnalyticsQuery("grouped")
      .addMetric({ field: "unknown_field", operation: "sum" })
      .build()).toThrow("metrics[0].field is not a valid analytics field");
  });

  it("returns an independent object from build", () => {
    const builder = createAnalyticsQuery("grouped")
      .addMetric({ field: "shipment_id", operation: "count" })
      .groupBy("modal");

    const firstRequest = builder.build();
    firstRequest.dimensions.push({ field: "status" });

    expect(builder.build().dimensions).toEqual([{ field: "modal" }]);
  });
});
