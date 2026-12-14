import { createDashboardResponse } from "@supply-chain/contracts";

export function mapDashboardResponse(response = {}) {
  const aggregations = response.aggregations ?? {};
  const total = value(aggregations.total_shipments);
  const onTime = value(aggregations.on_time?.doc_count ?? aggregations.on_time);
  const active = value(aggregations.active_shipments?.doc_count ?? aggregations.active_shipments);
  const delays = value(aggregations.predicted_delays?.doc_count ?? aggregations.predicted_delays);
  const critical = value(aggregations.critical_delays?.doc_count ?? aggregations.critical_delays);
  const freight = value(aggregations.total_freight_brl);
  const distance = value(aggregations.total_distance_km);

  return createDashboardResponse({
    kpis: [
      { id: "otif", value: percentage(onTime, total), unit: "percent", status: "on_time" },
      { id: "active_shipments", value: active, unit: "shipments", status: "in_transit" },
      { id: "predicted_delays", value: delays, unit: "shipments", critical_value: critical, status: "delayed" },
      { id: "average_cost_per_km", value: divide(freight, distance), unit: "brl_per_km", status: "delivered" }
    ],
    charts: [
      groupedChart("volume_by_modal", "bar", aggregations.by_modal, "shipment_count"),
      groupedChart("shipments_by_carrier", "donut", aggregations.by_carrier, "shipment_count"),
      groupedChart("lead_time_by_distribution_center", "bar", aggregations.by_distribution_center, "average_lead_time"),
      timeSeriesChart(aggregations.otif_by_week)
    ],
    meta: { took_ms: response.took }
  });
}

function groupedChart(id, kind, aggregation, metricName) {
  const buckets = aggregation?.buckets ?? [];
  return {
    id,
    kind,
    categories: buckets.map((bucket) => bucket.key),
    series: [{ id: metricName, values: buckets.map((bucket) => value(bucket[metricName] ?? bucket.doc_count)) }]
  };
}

function timeSeriesChart(aggregation) {
  const buckets = aggregation?.buckets ?? [];
  return {
    id: "otif_by_week",
    kind: "line",
    categories: buckets.map((bucket) => bucket.key_as_string ?? String(bucket.key)),
    series: [{ id: "otif_percent", values: buckets.map((bucket) => percentage(value(bucket.on_time?.doc_count), value(bucket.total?.value ?? bucket.doc_count))) }]
  };
}

function value(input) {
  if (typeof input === "number") return input;
  return Number(input?.value ?? input?.doc_count ?? 0);
}

function percentage(numerator, denominator) {
  if (!denominator) return 0;
  return Number(((numerator / denominator) * 100).toFixed(2));
}

function divide(numerator, denominator) {
  if (!denominator) return 0;
  return Number((numerator / denominator).toFixed(2));
}
