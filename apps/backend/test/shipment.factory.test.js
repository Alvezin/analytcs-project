import { describe, expect, it } from "vitest";
import {
  createSeededRandom,
  createShipmentFactory
} from "../src/modules/seed/shipment.factory.js";

describe("shipment factory", () => {
  it("generates deterministic and realistic shipments", () => {
    const factory = createShipmentFactory(createSeededRandom(42));
    const shipment = factory.create(0);

    expect(shipment).toMatchObject({
      shipment_id: "SHP-2026-00001",
      origin_country: expect.any(String),
      destination_country: expect.any(String),
      modal: expect.stringMatching(/maritime|air|road/),
      status: expect.any(String),
      freight_cost_usd: expect.any(Number),
      origin_lat: expect.any(Number),
      destination_lng: expect.any(Number)
    });
    expect(shipment.origin_country).not.toBe(shipment.destination_country);
    expect(shipment.actual_days).toBeGreaterThanOrEqual(shipment.estimated_days);
  });

  it("generates the same document sequence for the same seed", () => {
    const first = createShipmentFactory(createSeededRandom(2026));
    const second = createShipmentFactory(createSeededRandom(2026));

    expect(first.create(10)).toEqual(second.create(10));
  });
});
