import { createSeededRandom, createShipmentFactory } from "./shipment.factory.js";

/**
 * @param {{ indexManager: Object, repository: Object }} dependencies
 * @param {{ total?: number, seed?: number }} [options]
 */
export async function seedShipments(
  { indexManager, repository },
  { total = 5000, seed = 2026 } = {}
) {
  await indexManager.ensureShipmentsIndex();

  const random = createSeededRandom(seed);
  const factory = createShipmentFactory(random);
  const shipments = Array.from({ length: total }, (_, index) => factory.create(index));
  const result = await repository.bulkInsert(shipments);

  return {
    index: process.env.ELASTICSEARCH_INDEX ?? "shipments",
    inserted: result.inserted,
    failed: 0
  };
}
