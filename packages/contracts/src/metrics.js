import { getAnalyticsField, supportsCapability } from "./fields.js";

/** @typedef {'sum'|'avg'|'min'|'max'|'count'} MetricOperation */

/**
 * @typedef {Object} Metric
 * @property {string} field
 * @property {MetricOperation} operation
 * @property {string} alias
 */

export const METRIC_OPERATIONS = Object.freeze(["sum", "avg", "min", "max", "count"]);

/**
 * Creates a readable metric definition.
 *
 * @param {string} field
 * @param {MetricOperation} operation
 * @param {string} [alias]
 * @returns {Metric}
 */
export function metric(field, operation, alias = `${operation}_${field}`) {
  return { field, operation, alias };
}

/**
 * @param {Metric} value
 * @param {string} [path]
 * @returns {void}
 */
export function assertValidMetric(value, path = "metrics") {
  if (!value || typeof value !== "object") {
    throw new Error(`${path} must be an object`);
  }

  if (!getAnalyticsField(value.field)) {
    throw new Error(`${path}.field is not a valid analytics field: ${value.field}`);
  }

  if (!supportsCapability(value.field, "metric") && value.operation !== "count") {
    throw new Error(`${path}.field cannot be used with metric operations: ${value.field}`);
  }

  if (!METRIC_OPERATIONS.includes(value.operation)) {
    throw new Error(`${path}.operation is not supported: ${value.operation}`);
  }

  if (value.operation !== "count" && getAnalyticsField(value.field)?.type !== "number") {
    throw new Error(`${path}.operation ${value.operation} requires a numeric field`);
  }

  if (typeof value.alias !== "string" || value.alias.trim() === "") {
    throw new Error(`${path}.alias must be a non-empty string`);
  }
}
