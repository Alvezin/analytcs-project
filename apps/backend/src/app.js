import Fastify from "fastify";
import { createElasticsearchClient } from "./elasticsearch/client.js";
import { createShipmentRepository } from "./elasticsearch/shipment.repository.js";
import { registerAnalyticsRoutes } from "./modules/analytics/analytics.routes.js";

/**
 * Creates the Fastify application.
 *
 * Dependencies are injected so HTTP tests do not need a running Elasticsearch.
 *
 * @param {Object} [options]
 * @param {Object} [options.repository] Repository override for tests.
 * @param {boolean} [options.logger=false]
 * @returns {import('fastify').FastifyInstance}
 */
export function buildApp({ repository, logger = false } = {}) {
  const app = Fastify({ logger });
  const client = createElasticsearchClient();
  const analyticsRepository = repository ?? createShipmentRepository(client);

  app.register(registerAnalyticsRoutes, { repository: analyticsRepository });

  return app;
}
