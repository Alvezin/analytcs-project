import {
  assertValidAnalyticsRequest,
  filter,
  metric
} from "@supply-chain/contracts";

const QUERY_TYPES = new Set(["kpis", "grouped", "timeseries", "shipments"]);

/**
 * Builds a domain analytics request for the RotaFlow API.
 *
 * This builder never creates Elasticsearch DSL. It only creates the public
 * AnalyticsRequest shared by the frontend and backend.
 */
export class AnalyticsQueryBuilder {
  /**
   * @param {'kpis'|'grouped'|'timeseries'|'shipments'} type
   */
  constructor(type) {
    if (!QUERY_TYPES.has(type)) {
      throw new Error(`Query type is not supported: ${type}`);
    }

    this.request = { type };
  }

  /**
   * Add an aggregation metric to a KPI, grouped or time series query.
   *
   * @param {Object} definition
   * @param {string} definition.field
   * @param {'sum'|'avg'|'min'|'max'|'count'} definition.operation
   * @param {string} [definition.alias]
   * @returns {AnalyticsQueryBuilder}
   */
  addMetric({ field, operation, alias }) {
    this.ensureTypeIs("kpis", "grouped", "timeseries", "addMetric");

    this.request.metrics ??= [];
    this.request.metrics.push(metric(field, operation, alias));
    return this;
  }

  /**
   * Add a grouping dimension.
   *
   * @param {string} field
   * @param {string} [alias]
   * @returns {AnalyticsQueryBuilder}
   */
  groupBy(field, alias) {
    this.ensureTypeIs("grouped", "groupBy");

    this.request.dimensions ??= [];
    this.request.dimensions.push(alias ? { field, alias } : { field });
    return this;
  }

  /**
   * Add a filter to any query type.
   *
   * @param {Object} definition
   * @param {string} definition.field
   * @param {'equals'|'in'|'between'} definition.operator
   * @param {string|number|string[]|number[]} definition.value
   * @returns {AnalyticsQueryBuilder}
   */
  where({ field, operator, value }) {
    this.request.filters ??= [];
    this.request.filters.push(filter(field, operator, value));
    return this;
  }

  /**
   * Define the date bucket for a time series query.
   *
   * @param {string} field
   * @param {'day'|'week'|'month'} interval
   * @returns {AnalyticsQueryBuilder}
   */
  timeSeries(field, interval) {
    this.ensureTypeIs("timeseries", "timeSeries");
    this.request.timeSeries = { field, interval };
    return this;
  }

  /**
   * Add pagination to a shipment listing.
   *
   * @param {number} page
   * @param {number} pageSize
   * @returns {AnalyticsQueryBuilder}
   */
  paginate(page, pageSize) {
    this.ensureTypeIs("shipments", "paginate");
    this.request.pagination = { page, pageSize };
    return this;
  }

  /**
   * Define the sort for a shipment listing.
   *
   * @param {string} field
   * @param {'asc'|'desc'} direction
   * @returns {AnalyticsQueryBuilder}
   */
  orderBy(field, direction = "asc") {
    this.ensureTypeIs("shipments", "orderBy");
    this.request.sort = { field, direction };
    return this;
  }

  /**
   * Validate and return an independent request object.
   *
   * @returns {import('@supply-chain/contracts').AnalyticsRequest}
   */
  build() {
    const request = clone(this.request);
    assertValidAnalyticsRequest(request);
    return request;
  }

  /**
   * @param {string} method
   * @param {...string} allowedTypes
   */
  ensureTypeIs(...allowedTypes) {
    const method = allowedTypes.pop();
    if (!allowedTypes.includes(this.request.type)) {
      throw new Error(`${method} is not available for ${this.request.type} queries`);
    }
  }
}

/**
 * Start a new analytics query.
 *
 * @param {'kpis'|'grouped'|'timeseries'|'shipments'} type
 * @returns {AnalyticsQueryBuilder}
 */
export function createAnalyticsQuery(type) {
  return new AnalyticsQueryBuilder(type);
}

/** @param {Object} value */
function clone(value) {
  return JSON.parse(JSON.stringify(value));
}
