import { getAnalyticsField, supportsCapability } from "./fields.js";
import { assertValidFilter } from "./filters.js";
import { assertValidMetric } from "./metrics.js";

/** @typedef {'kpis'|'grouped'|'timeseries'|'shipments'} AnalyticsRequestType */
/** @typedef {'asc'|'desc'} SortDirection */

/**
 * @typedef {Object} Dimension
 * @property {string} field
 * @property {string} [alias]
 */

/**
 * @typedef {Object} TimeSeries
 * @property {string} field
 * @property {'day'|'week'|'month'} interval
 */

/**
 * @typedef {Object} Pagination
 * @property {number} page
 * @property {number} pageSize
 */

/**
 * @typedef {Object} Sort
 * @property {string} field
 * @property {SortDirection} direction
 */

/**
 * @typedef {Object} AnalyticsRequest
 * @property {AnalyticsRequestType} type
 * @property {import('./metrics.js').Metric[]} [metrics]
 * @property {Dimension[]} [dimensions]
 * @property {import('./filters.js').Filter[]} [filters]
 * @property {TimeSeries} [timeSeries]
 * @property {Pagination} [pagination]
 * @property {Sort} [sort]
 */

export const REQUEST_TYPES = Object.freeze(["kpis", "grouped", "timeseries", "shipments"]);
export const TIME_SERIES_INTERVALS = Object.freeze(["day", "week", "month"]);

/**
 * Validates the public analytics request used by the MVP.
 * This validates the shared contract; the backend remains responsible for
 * authorization, query cost limits and Elasticsearch compilation.
 *
 * @param {AnalyticsRequest} request
 * @returns {AnalyticsRequest}
 */
export function assertValidAnalyticsRequest(request) {
  if (!request || typeof request !== "object") {
    throw new Error("Analytics request must be an object");
  }

  if (!REQUEST_TYPES.includes(request.type)) {
    throw new Error(`type is not supported: ${request.type}`);
  }

  if (request.metrics !== undefined) {
    if (!Array.isArray(request.metrics)) throw new Error("metrics must be an array");
    if (request.metrics.length === 0 && request.type !== "shipments") {
      throw new Error("metrics must contain at least one metric");
    }
    request.metrics.forEach((value, index) => assertValidMetric(value, `metrics[${index}]`));
  } else if (request.type !== "shipments") {
    throw new Error("metrics are required for analytical requests");
  }

  if (request.dimensions !== undefined) {
    if (!Array.isArray(request.dimensions)) throw new Error("dimensions must be an array");
    request.dimensions.forEach((dimension, index) => assertValidDimension(dimension, `dimensions[${index}]`));
  }

  if (request.type === "grouped" && (!request.dimensions || request.dimensions.length === 0)) {
    throw new Error("grouped requests require at least one dimension");
  }

  if (request.type === "timeseries" && !request.timeSeries) {
    throw new Error("timeseries requests require a timeSeries definition");
  }

  if (request.timeSeries) assertValidTimeSeries(request.timeSeries);

  if (request.filters !== undefined) {
    if (!Array.isArray(request.filters)) throw new Error("filters must be an array");
    request.filters.forEach((value, index) => assertValidFilter(value, `filters[${index}]`));
  }

  if (request.pagination) assertValidPagination(request.pagination);
  if (request.sort) assertValidSort(request.sort);

  return request;
}

/** @param {Dimension} dimension @param {string} path */
function assertValidDimension(dimension, path) {
  if (!dimension || typeof dimension !== "object") throw new Error(`${path} must be an object`);
  if (!getAnalyticsField(dimension.field)) throw new Error(`${path}.field is not a valid analytics field: ${dimension.field}`);
  if (!supportsCapability(dimension.field, "dimension")) throw new Error(`${path}.field cannot be a dimension: ${dimension.field}`);
}

/** @param {TimeSeries} timeSeries */
function assertValidTimeSeries(timeSeries) {
  if (!getAnalyticsField(timeSeries.field)) throw new Error(`timeSeries.field is not a valid analytics field: ${timeSeries.field}`);
  if (getAnalyticsField(timeSeries.field)?.type !== "date") throw new Error("timeSeries.field must be a date field");
  if (!TIME_SERIES_INTERVALS.includes(timeSeries.interval)) throw new Error(`timeSeries.interval is not supported: ${timeSeries.interval}`);
}

/** @param {Pagination} pagination */
function assertValidPagination(pagination) {
  if (!Number.isInteger(pagination.page) || pagination.page < 1) throw new Error("pagination.page must be an integer greater than zero");
  if (!Number.isInteger(pagination.pageSize) || pagination.pageSize < 1 || pagination.pageSize > 100) {
    throw new Error("pagination.pageSize must be an integer between 1 and 100");
  }
}

/** @param {Sort} sort */
function assertValidSort(sort) {
  if (!getAnalyticsField(sort.field)) throw new Error(`sort.field is not a valid analytics field: ${sort.field}`);
  if (!supportsCapability(sort.field, "sort")) throw new Error(`sort.field cannot be sorted: ${sort.field}`);
  if (!(["asc", "desc"].includes(sort.direction))) throw new Error(`sort.direction is not supported: ${sort.direction}`);
}
