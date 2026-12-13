import { assertValidFilter } from "./filters.js";

/** @typedef {{ field: string, operator: string, value: unknown }} DashboardFilter */
/** @typedef {{ filters?: DashboardFilter[] }} DashboardRequest */

export function assertValidDashboardRequest(request = {}) {
  if (!request || typeof request !== "object" || Array.isArray(request)) {
    throw new Error("dashboard request must be an object");
  }
  if (request.filters !== undefined && !Array.isArray(request.filters)) {
    throw new Error("filters must be an array");
  }
  (request.filters ?? []).forEach((filter, index) => assertValidFilter(filter, `filters[${index}]`));
  return request;
}
