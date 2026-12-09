import Fastify from "fastify";
import { createElasticsearchClient } from "./elasticsearch/client.js";
import { createIndexManager } from "./elasticsearch/index-manager.js";
import { createShipmentRepository } from "./elasticsearch/shipment.repository.js";
import { createBearerAuth } from "./auth/bearer-auth.js";
import { registerAnalyticsRoutes } from "./modules/analytics/analytics.routes.js";
import { registerSeedRoutes } from "./modules/seed/seed.routes.js";

/**
 * Creates the Fastify application.
 *
 * Dependencies are injected so HTTP tests do not need a running Elasticsearch.
 *
 * @param {Object} [options]
 * @param {Object} [options.repository] Repository override for tests.
 * @param {Object} [options.indexManager] Index manager override for tests.
 * @param {string} [options.apiToken]
 * @param {string} [options.seedToken]
 * @param {boolean} [options.logger=false]
 * @returns {import('fastify').FastifyInstance}
 */
export function buildApp({ repository, indexManager, logger = false } = {}) {
  const app = Fastify({ logger });
  const client = createElasticsearchClient();
  const analyticsRepository = repository ?? createShipmentRepository(client);
  const analyticsIndexManager = indexManager ?? createIndexManager(client);
  const apiToken = process.env.API_TOKEN ?? "local-development-token";
  const seedToken = process.env.SEED_TOKEN ?? "local-seed-token";

  app.register(registerAnalyticsRoutes, {
    repository: analyticsRepository,
    auth: createBearerAuth({ token: apiToken })
  });
  app.register(registerSeedRoutes, {
    repository: analyticsRepository,
    indexManager: analyticsIndexManager,
    auth: createBearerAuth({ token: seedToken, role: "admin" })
  });

  return app;
}
