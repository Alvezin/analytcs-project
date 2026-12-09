import {
  ANALYTICS_FIELDS,
  assertValidAnalyticsRequest
} from "@supply-chain/contracts";
import { executeAnalytics } from "./analytics.service.js";

/**
 * @param {import('fastify').FastifyInstance} app
 * @param {{ repository?: Object, auth: Function }} options
 */
export async function registerAnalyticsRoutes(app, options) {
  app.get("/api/analytics/schema", async () => ({
    fields: Object.values(ANALYTICS_FIELDS)
  }));

  app.post("/api/analytics/query", { preHandler: options.auth }, async (request, reply) => {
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
