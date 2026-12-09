import { describe, expect, it, vi } from "vitest";
import { createShipmentRepository } from "../src/elasticsearch/shipment.repository.js";

describe("shipment repository", () => {
  it("searches the configured index", async () => {
    const client = { search: vi.fn().mockResolvedValue({ hits: { hits: [] } }) };
    const repository = createShipmentRepository(client, { index: "test-shipments" });

    await repository.search({ size: 0, query: { match_all: {} } });

    expect(client.search).toHaveBeenCalledWith({
      index: "test-shipments",
      size: 0,
      query: { match_all: {} }
    });
  });

  it("inserts shipments using the bulk API", async () => {
    const client = { bulk: vi.fn().mockResolvedValue({ errors: false }) };
    const repository = createShipmentRepository(client, { index: "test-shipments" });
    const shipments = [{ shipment_id: "SHP-1", modal: "air" }];

    await expect(repository.bulkInsert(shipments)).resolves.toEqual({ inserted: 1 });
    expect(client.bulk).toHaveBeenCalledWith({
      operations: [
        { index: { _index: "test-shipments", _id: "SHP-1" } },
        shipments[0]
      ],
      refresh: true
    });
  });
});
