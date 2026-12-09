import { createElasticsearchClient } from "./elasticsearch/client.js";
import { createIndexManager } from "./elasticsearch/index-manager.js";
import { createShipmentRepository } from "./elasticsearch/shipment.repository.js";
import { seedShipments } from "./modules/seed/seed.service.js";

const client = createElasticsearchClient();
const indexManager = createIndexManager(client);
const repository = createShipmentRepository(client);
const total = Number(process.env.SEED_TOTAL ?? 5000);

try {
  const result = await seedShipments({ indexManager, repository }, { total });
  console.log(`Seed completed: ${result.inserted} shipments inserted into ${result.index}.`);
} catch (error) {
  console.error("Seed failed:", error.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
