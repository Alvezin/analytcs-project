import { assertValidDashboardRequest } from "@supply-chain/contracts";
import { compileDashboardQuery } from "./dashboard.query-compiler.js";
import { mapDashboardResponse } from "./dashboard.response-mapper.js";

export async function executeDashboard(request, { repository }) {
  assertValidDashboardRequest(request);
  if (!repository?.search) throw new Error("Dashboard repository is required");
  const response = await repository.search(compileDashboardQuery(request));
  return mapDashboardResponse(response);
}
