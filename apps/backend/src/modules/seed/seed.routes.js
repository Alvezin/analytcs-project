import { seedShipments } from "./seed.service.js";

/**
 * @param {import('fastify').FastifyInstance} app
 * @param {{ indexManager: Object, repository: Object, auth: Function }} options
 */
export async function registerSeedRoutes(app, options) {
  app.post("/api/seed", { preHandler: options.auth }, async (request, reply) => {
    try {
      const total = Number(request.body?.total ?? 5000);
      const result = await seedShipments(
        {
          indexManager: options.indexManager,
          repository: options.repository
        },
        { total }
      );

      return reply.code(201).send(result);
    } catch (error) {
      request.log.error(error);
      return reply.code(500).send({
        error: "SEED_FAILED",
        message: "Unable to seed shipments"
      });
    }
  });
}
