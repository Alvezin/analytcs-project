import { createAnalyticsResponse } from "@supply-chain/contracts";

/**
 * Converts Elasticsearch responses into the transport-independent API format.
 *
 * @param {import('@supply-chain/contracts').AnalyticsRequest} request
 * @param {Object} response
 * @returns {import('@supply-chain/contracts').AnalyticsResponse}
 */
export function mapAnalyticsResponse(request, response) {
  if (request.type === "shipments") {
    return createAnalyticsResponse(
      (response.hits?.hits ?? []).map((hit) => hit._source ?? hit),
      {
        total: totalHits(response.hits?.total),
        page: request.pagination?.page ?? 1,
        pageSize: request.pagination?.pageSize ?? 25,
        tookMs: response.took
      }
    );
  }

  if (request.type === "kpis") {
    return createAnalyticsResponse([
      { metrics: mapMetricAggregations(response.aggregations ?? {}) }
    ], { tookMs: response.took });
  }

  if (request.type === "timeseries") {
    const aggregation = firstAggregation(response.aggregations);
    const data = (aggregation?.buckets ?? []).map((bucket) => ({
      timestamp: bucket.key_as_string ?? String(bucket.key),
      metrics: mapMetricAggregations(bucket)
    }));

    return createAnalyticsResponse(data, { tookMs: response.took });
  }

  return createAnalyticsResponse(
    flattenDimensionBuckets(
      firstAggregation(response.aggregations),
      request.dimensions.map((dimension) => dimension.alias ?? dimension.field)
    ),
    { tookMs: response.took }
  );
}

/** @param {Object} aggregations */
function firstAggregation(aggregations) {
  return Object.values(aggregations)[0];
}

/** @param {Object} aggregation */
function mapMetricAggregations(aggregation) {
  return Object.fromEntries(
    Object.entries(aggregation)
      .filter(([, value]) => value && typeof value === "object" && "value" in value)
      .map(([name, value]) => [name, value.value])
  );
}

/**
 * @param {Object|undefined} aggregation
 * @param {string[]} dimensionNames
 * @param {number} [dimensionIndex]
 * @param {Record<string, unknown>} [dimensions]
 */
function flattenDimensionBuckets(aggregation, dimensionNames, dimensionIndex = 0, dimensions = {}) {
  if (!aggregation?.buckets) return [];

  return aggregation.buckets.flatMap((bucket) => {
    const currentDimensions = {
      ...dimensions,
      [dimensionNames[dimensionIndex]]: bucket.key
    };
    const nestedAggregation = Object.values(bucket)
      .find((value) => value && typeof value === "object" && Array.isArray(value.buckets));

    if (nestedAggregation) {
      return flattenDimensionBuckets(
        nestedAggregation,
        dimensionNames,
        dimensionIndex + 1,
        currentDimensions
      );
    }

    return [{
      dimensions: currentDimensions,
      metrics: mapMetricAggregations(bucket)
    }];
  });
}

/** @param {number|{value:number}|undefined} total */
function totalHits(total) {
  return typeof total === "number" ? total : total?.value ?? 0;
}
