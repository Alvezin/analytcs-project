/**
 * Renderer-neutral dashboard response. ApexCharts mapping belongs to the frontend.
 * @param {Object} response
 * @returns {Object}
 */
export function createDashboardResponse(response) {
  return {
    kpis: Array.isArray(response.kpis) ? response.kpis : [],
    charts: Array.isArray(response.charts) ? response.charts : [],
    meta: response.meta ?? {}
  };
}
