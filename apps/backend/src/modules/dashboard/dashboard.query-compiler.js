import { getElasticField } from "../analytics/analytics-field-catalog.js";

const ACTIVE_STATUSES = ["in-transit", "delayed", "critical"];
const DELAYED_STATUSES = ["delayed", "critical"];

export function compileDashboardQuery(request = {}) {
  const filters = request.filters ?? [];
  const baseQuery = { bool: { filter: filters.map(compileFilter) } };
  const count = { value_count: { field: getElasticField("shipment_id") } };

  return {
    size: 0,
    query: baseQuery,
    aggs: {
      total_shipments: count,
      on_time: filterAggregation({ term: { [getElasticField("status")]: "on-time" } }, count),
      active_shipments: filterAggregation({ terms: { [getElasticField("status")]: ACTIVE_STATUSES } }, count),
      predicted_delays: filterAggregation({ terms: { [getElasticField("status")]: DELAYED_STATUSES } }, count),
      critical_delays: filterAggregation({ term: { [getElasticField("status")]: "critical" } }, count),
      total_freight_brl: { sum: { field: getElasticField("freight_cost_brl") } },
      total_distance_km: { sum: { field: getElasticField("distance_km") } },
       by_modal: termsAggregation("modal", { shipment_count: count }),
       by_carrier: termsAggregation("carrier", { shipment_count: count }),
      by_distribution_center: termsAggregation("distribution_center", {
        average_lead_time: { avg: { field: getElasticField("actual_days") } }
      }),
      otif_by_week: {
        date_histogram: { field: getElasticField("created_at"), calendar_interval: "week" },
        aggs: {
          total: count,
          on_time: filterAggregation({ term: { [getElasticField("status")]: "on-time" } }, count)
        }
      }
    }
  };
}

function termsAggregation(field, aggregation) {
  return {
    terms: { field: getElasticField(field), size: 100 },
    aggs: aggregation
  };
}

function filterAggregation(filter, aggregation) {
  return { filter, aggs: { shipment_count: aggregation } };
}

function compileFilter(filter) {
  const field = getElasticField(filter.field);
  if (filter.operator === "equals") return { term: { [field]: filter.value } };
  if (filter.operator === "in") return { terms: { [field]: filter.value } };
  const [from, to] = filter.value;
  return { range: { [field]: { gte: from, lte: to } } };
}

export { ACTIVE_STATUSES, DELAYED_STATUSES };
