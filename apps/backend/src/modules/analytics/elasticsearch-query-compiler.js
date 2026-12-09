import {
  assertValidAnalyticsRequest,
} from "@supply-chain/contracts";
import { getElasticField } from "./analytics-field-catalog.js";

const DEFAULT_BUCKET_SIZE = 100;
const DATE_INTERVALS = Object.freeze({
  day: "day",
  week: "week",
  month: "month"
});

/**
 * Compiles a validated RotaFlow request into Elasticsearch DSL.
 *
 * The compiler is the only place that knows how public analytics fields map
 * to Elasticsearch fields and aggregations.
 *
 * @param {import('@supply-chain/contracts').AnalyticsRequest} request
 * @returns {Record<string, unknown>}
 */
export function compileAnalyticsQuery(request) {
  assertValidAnalyticsRequest(request);

  switch (request.type) {
    case "kpis":
      return compileKpis(request);
    case "grouped":
      return compileGrouped(request);
    case "timeseries":
      return compileTimeSeries(request);
    case "shipments":
      return compileShipments(request);
    default:
      throw new Error(`Query type is not supported: ${request.type}`);
  }
}

/** @param {import('@supply-chain/contracts').AnalyticsRequest} request */
function compileKpis(request) {
  return {
    size: 0,
    query: compileQuery(request.filters),
    aggs: compileMetrics(request.metrics)
  };
}

/** @param {import('@supply-chain/contracts').AnalyticsRequest} request */
function compileGrouped(request) {
  return {
    size: 0,
    query: compileQuery(request.filters),
    aggs: compileDimensions(request.dimensions, request.metrics)
  };
}

/** @param {import('@supply-chain/contracts').AnalyticsRequest} request */
function compileTimeSeries(request) {
  const { field, interval } = request.timeSeries;
  const seriesAggregation = {
    date_histogram: {
      field: elasticField(field),
      calendar_interval: DATE_INTERVALS[interval]
    },
      aggs: compileMetrics(request.metrics)
  };

  return {
    size: 0,
    query: compileQuery(request.filters),
    aggs: {
      [`by_${field}`]: seriesAggregation
    }
  };
}

/** @param {import('@supply-chain/contracts').AnalyticsRequest} request */
function compileShipments(request) {
  const pagination = request.pagination ?? { page: 1, pageSize: 25 };
  const sort = request.sort
    ? [{ [elasticField(request.sort.field)]: { order: request.sort.direction } }]
    : [{ created_at: { order: "desc" } }];

  return {
    from: (pagination.page - 1) * pagination.pageSize,
    size: pagination.pageSize,
    query: compileQuery(request.filters),
    sort
  };
}

/**
 * Compile nested dimensions from the outside dimension to the innermost
 * metric aggregations.
 *
 * @param {import('@supply-chain/contracts').Dimension[]} dimensions
 * @param {import('@supply-chain/contracts').Metric[]} metrics
 */
function compileDimensions(dimensions, metrics) {
  const [dimension, ...remaining] = dimensions;
  const aggregationName = `by_${dimension.alias ?? dimension.field}`;
  const aggregation = {
    terms: {
      field: elasticField(dimension.field),
      size: DEFAULT_BUCKET_SIZE
    }
  };

  aggregation.aggs = remaining.length > 0
    ? compileDimensions(remaining, metrics)
    : compileMetrics(metrics);

  return { [aggregationName]: aggregation };
}

/** @param {import('@supply-chain/contracts').Metric[]} metrics */
function compileMetrics(metrics) {
  return Object.fromEntries(metrics.map((item) => [
    item.alias,
    compileMetric(item)
  ]));
}

/** @param {import('@supply-chain/contracts').Metric} metric */
function compileMetric(metric) {
  const field = elasticField(metric.field);

  if (metric.operation === "count") {
    return { value_count: { field } };
  }

  return {
    [metric.operation]: { field }
  };
}

/** @param {import('@supply-chain/contracts').Filter[]} filters */
function compileQuery(filters = []) {
  return {
    bool: {
      filter: filters.map(compileFilter)
    }
  };
}

/** @param {import('@supply-chain/contracts').Filter} filter */
function compileFilter(filter) {
  const field = elasticField(filter.field);

  if (filter.operator === "equals") {
    return { term: { [field]: filter.value } };
  }

  if (filter.operator === "in") {
    return { terms: { [field]: filter.value } };
  }

  const [from, to] = filter.value;
  return { range: { [field]: { gte: from, lte: to } } };
}

/**
 * Keyword values are stored as text with a keyword sub-field in the initial
 * Elasticsearch mapping. Numeric and date fields are queried directly.
 *
 * @param {string} field
 * @returns {string}
 */
function elasticField(field) {
  return getElasticField(field);
}
