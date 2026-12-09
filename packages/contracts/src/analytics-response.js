/**
 * @typedef {Object} AnalyticsRow
 * @property {Record<string, string|number>} [dimensions]
 * @property {Record<string, number|null>} [metrics]
 * @property {string} [timestamp]
 * @property {Record<string, unknown>} [shipment]
 */

/**
 * @typedef {Object} AnalyticsMeta
 * @property {number} [total]
 * @property {number} [page]
 * @property {number} [pageSize]
 * @property {number} [tookMs]
 */

/**
 * Backend response consumed by charts, KPIs, maps and tables.
 * It deliberately contains no Elasticsearch-specific structures.
 *
 * @typedef {Object} AnalyticsResponse
 * @property {AnalyticsRow[]} data
 * @property {AnalyticsMeta} meta
 */

/**
 * @param {AnalyticsRow[]} data
 * @param {AnalyticsMeta} [meta]
 * @returns {AnalyticsResponse}
 */
export function createAnalyticsResponse(data, meta = {}) {
  if (!Array.isArray(data)) throw new Error("response data must be an array");
  return { data, meta };
}
