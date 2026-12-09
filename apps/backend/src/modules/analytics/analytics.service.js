import { compileAnalyticsQuery } from "./elasticsearch-query-compiler.js";
import { mapAnalyticsResponse } from "./analytics.response-mapper.js";

/**
 * Executes an analytics request through the injected repository.
 *
 * @param {import('@supply-chain/contracts').AnalyticsRequest} request
 * @param {{ repository: { search: (query: Object) => Promise<Object> } }} dependencies
 * @returns {Promise<import('@supply-chain/contracts').AnalyticsResponse>}
 */
export async function executeAnalytics(request, { repository }) {
  if (!repository || typeof repository.search !== "function") {
    throw new Error("Analytics repository is required");
  }

  const query = compileAnalyticsQuery(request);
  const response = await repository.search(query);

  return mapAnalyticsResponse(request, response);
}
