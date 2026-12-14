import { getAnalyticsField } from "@supply-chain/contracts";

/**
 * Backend-owned mapping between public contract fields and Elasticsearch.
 * The public field name is stable; the physical field may change with the index mapping.
 */
export const ANALYTICS_FIELD_CATALOG = Object.freeze({
  shipment_id: field("shipment_id"),
  carrier: field("carrier", "carrier.keyword"),
  modal: field("modal"),
  status: field("status"),
  origin_country: field("origin_country"),
  destination_country: field("destination_country"),
  cargo_category: field("cargo_category"),
  distribution_center: field("distribution_center"),
  weight_kg: field("weight_kg"),
  freight_cost_usd: field("freight_cost_usd"),
  freight_cost_brl: field("freight_cost_brl"),
  distance_km: field("distance_km"),
  delay_hours: field("delay_hours"),
  estimated_days: field("estimated_days"),
  actual_days: field("actual_days"),
  created_at: field("created_at")
});

/**
 * @param {string} publicName
 * @param {string} [elasticName]
 */
function field(publicName, elasticName = publicName) {
  return Object.freeze({
    ...getAnalyticsField(publicName),
    publicName,
    elasticName
  });
}

/**
 * @param {string} publicName
 * @returns {string}
 */
export function getElasticField(publicName) {
  const definition = ANALYTICS_FIELD_CATALOG[publicName];
  if (!definition) throw new Error(`Backend field is not configured: ${publicName}`);
  return definition.elasticName;
}
