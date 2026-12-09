import { describe, expect, it, vi } from "vitest";
import { buildApp } from "../src/app.js";

describe("seed route", () => {
  it("seeds shipments with the admin token", async () => {
    const repository = {
      bulkInsert: vi.fn().mockResolvedValue({ inserted: 2 })
    };
    const indexManager = {
      ensureShipmentsIndex: vi.fn().mockResolvedValue({ created: true, index: "shipments" })
    };
    const app = buildApp({ repository, indexManager });

    const response = await app.inject({
      method: "POST",
      url: "/api/seed",
      headers: { authorization: "Bearer local-seed-token" },
      payload: { total: 2 }
    });

    expect(response.statusCode).toBe(201);
    expect(response.json()).toMatchObject({ inserted: 2, failed: 0 });
    expect(indexManager.ensureShipmentsIndex).toHaveBeenCalledOnce();
    expect(repository.bulkInsert).toHaveBeenCalledWith(expect.arrayContaining([
      expect.objectContaining({ shipment_id: "SHP-2026-00001" }),
      expect.objectContaining({ shipment_id: "SHP-2026-00002" })
    ]));
    await app.close();
  });

  it("rejects seed requests with the analytics token", async () => {
    const app = buildApp({ repository: { bulkInsert: vi.fn() } });

    const response = await app.inject({
      method: "POST",
      url: "/api/seed",
      headers: { authorization: "Bearer local-development-token" },
      payload: { total: 2 }
    });

    expect(response.statusCode).toBe(401);
    await app.close();
  });
});
