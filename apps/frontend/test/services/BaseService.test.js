import { describe, expect, it, vi } from "vitest";
import BaseService from "../../src/services/BaseService.js";
import { ServiceError } from "../../src/services/ServiceError.js";

describe("BaseService", () => {
  it("provides inherited CRUD operations and custom Axios options", async () => {
    const client = { request: vi.fn().mockResolvedValue({ data: { ok: true } }) };
    const service = new BaseService({
      client,
      routes: { collection: "/api/items" }
    });

    await service.list({ params: { page: 1 } });
    await service.getById("item-1", { config: { timeout: 1000 } });
    await service.post({ name: "Item" });

    expect(client.request).toHaveBeenNthCalledWith(1, expect.objectContaining({
      method: "get",
      url: "/api/items",
      params: { page: 1 }
    }));
    expect(client.request).toHaveBeenNthCalledWith(2, expect.objectContaining({
      method: "get",
      url: "/api/items/item-1",
      timeout: 1000
    }));
    expect(client.request).toHaveBeenNthCalledWith(3, expect.objectContaining({
      method: "post",
      url: "/api/items",
      data: { name: "Item" }
    }));
  });

  it("normalizes HTTP errors into ServiceError", async () => {
    const client = {
      request: vi.fn().mockRejectedValue({
        response: {
          status: 422,
          data: { error: "INVALID_REQUEST", message: "Invalid filters" }
        }
      })
    };
    const service = new BaseService({ client, routes: { collection: "/api/items" } });

    await expect(service.get()).rejects.toMatchObject({
      name: "ServiceError",
      code: "INVALID_REQUEST",
      status: 422,
      message: "Invalid filters"
    });
  });
});
