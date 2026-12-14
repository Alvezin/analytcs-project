import BaseService from "../BaseService.js";

export class DashboardService extends BaseService {
  constructor(options = {}) {
    super({
      ...options,
      routes: {
        collection: "/api/analytics/dashboard",
        ...options.routes
      }
    });
  }
}

export const dashboardService = new DashboardService();

export default dashboardService;
