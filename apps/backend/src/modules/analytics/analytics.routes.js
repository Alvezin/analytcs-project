import {
  ANALYTICS_FIELDS,
  assertValidAnalyticsRequest
} from "@supply-chain/contracts";
import { executeAnalytics } from "./analytics.service.js";
import { executeDashboard } from "../dashboard/dashboard.service.js";

/**
 * @param {import('fastify').FastifyInstance} app
 * @param {{ repository?: Object }} options
 */
export async function registerAnalyticsRoutes(app, options) {
  app.get("/api/analytics/schema", async () => ({
    fields: Object.values(ANALYTICS_FIELDS)
  }));

  app.post("/api/analytics/dashboard", async (request, reply) => {
    try {
      return await executeDashboard(request.body ?? {}, { repository: options.repository });
    } catch (error) {
      request.log.error(error);
      if (error.message.includes("request") || error.message.includes("filters")) {
        return reply.code(400).send({ error: "INVALID_DASHBOARD_REQUEST", message: error.message });
      }
      return reply.code(500).send({ error: "DASHBOARD_QUERY_FAILED", message: "Unable to execute dashboard query" });
    }
  });

  app.post("/api/analytics/query", async (request, reply) => {
    try {
      assertValidAnalyticsRequest(request.body);
    } catch (error) {
      return reply.code(400).send({
        error: "INVALID_ANALYTICS_REQUEST",
        message: error.message
      });
    }

    try {
      return await executeAnalytics(request.body, {
        repository: options.repository
      });
    } catch (error) {
      request.log.error(error);
      return reply.code(500).send({
        error: "ANALYTICS_QUERY_FAILED",
        message: "Unable to execute analytics query"
      });
    }
  });
}
