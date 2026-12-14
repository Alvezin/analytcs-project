/**
 * @typedef {'keyword'|'number'|'date'} FieldType
 * @typedef {'dimension'|'metric'|'filter'|'sort'} FieldCapability
 *
 * @typedef {Object} AnalyticsField
 * @property {string} name
 * @property {FieldType} type
 * @property {FieldCapability[]} capabilities
 */

/**
 * Public field catalog for the RotaFlow analytics contract.
 * Elasticsearch mappings and index-specific field names remain a backend concern.
 *
 * @type {Readonly<Record<string, AnalyticsField>>}
 */
export const ANALYTICS_FIELDS = Object.freeze({
  shipment_id: Object.freeze({
    name: "shipment_id",
    type: "keyword",
    capabilities: Object.freeze(["filter", "sort"])
  }),
  carrier: Object.freeze({
    name: "carrier",
    type: "keyword",
    capabilities: Object.freeze(["dimension", "filter", "sort"])
  }),
  modal: Object.freeze({
    name: "modal",
    type: "keyword",
    capabilities: Object.freeze(["dimension", "filter", "sort"])
  }),
  status: Object.freeze({
    name: "status",
    type: "keyword",
    capabilities: Object.freeze(["dimension", "filter", "sort"])
  }),
  origin_country: Object.freeze({
    name: "origin_country",
    type: "keyword",
    capabilities: Object.freeze(["dimension", "filter", "sort"])
  }),
  destination_country: Object.freeze({
    name: "destination_country",
    type: "keyword",
    capabilities: Object.freeze(["dimension", "filter", "sort"])
  }),
  cargo_category: Object.freeze({
    name: "cargo_category",
    type: "keyword",
    capabilities: Object.freeze(["dimension", "filter", "sort"])
  }),
  distribution_center: Object.freeze({
    name: "distribution_center",
    type: "keyword",
    capabilities: Object.freeze(["dimension", "filter", "sort"])
  }),
  weight_kg: Object.freeze({
    name: "weight_kg",
    type: "number",
    capabilities: Object.freeze(["metric", "filter", "sort"])
  }),
  freight_cost_usd: Object.freeze({
    name: "freight_cost_usd",
    type: "number",
    capabilities: Object.freeze(["metric", "filter", "sort"])
  }),
  freight_cost_brl: Object.freeze({
    name: "freight_cost_brl",
    type: "number",
    capabilities: Object.freeze(["metric", "filter", "sort"])
  }),
  distance_km: Object.freeze({
    name: "distance_km",
    type: "number",
    capabilities: Object.freeze(["metric", "filter", "sort"])
  }),
  delay_hours: Object.freeze({
    name: "delay_hours",
    type: "number",
    capabilities: Object.freeze(["metric", "filter", "sort"])
  }),
  estimated_days: Object.freeze({
    name: "estimated_days",
    type: "number",
    capabilities: Object.freeze(["metric", "filter", "sort"])
  }),
  actual_days: Object.freeze({
    name: "actual_days",
    type: "number",
    capabilities: Object.freeze(["metric", "filter", "sort"])
  }),
  created_at: Object.freeze({
    name: "created_at",
    type: "date",
    capabilities: Object.freeze(["filter", "sort"])
  })
});

/** @type {ReadonlySet<string>} */
export const DIMENSION_FIELDS = new Set(
  Object.values(ANALYTICS_FIELDS)
    .filter((field) => field.capabilities.includes("dimension"))
    .map((field) => field.name)
);

/** @type {ReadonlySet<string>} */
export const METRIC_FIELDS = new Set(
  Object.values(ANALYTICS_FIELDS)
    .filter((field) => field.capabilities.includes("metric"))
    .map((field) => field.name)
);

/**
 * @param {string} fieldName
 * @returns {AnalyticsField|undefined}
 */
export function getAnalyticsField(fieldName) {
  return ANALYTICS_FIELDS[fieldName];
}

/**
 * @param {string} fieldName
 * @param {FieldCapability} capability
 * @returns {boolean}
 */
export function supportsCapability(fieldName, capability) {
  return ANALYTICS_FIELDS[fieldName]?.capabilities.includes(capability) ?? false;
}
