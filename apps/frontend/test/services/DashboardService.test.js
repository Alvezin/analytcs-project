import { describe, expect, it, vi } from "vitest";
import { DashboardService } from "../../src/services/dashboard/DashboardService.js";

describe("DashboardService", () => {
  it("registers the dashboard route and uses the inherited post operation", async () => {
    const client = { request: vi.fn().mockResolvedValue({ data: { kpis: [], charts: [] } }) };
    const service = new DashboardService({ client });

    const result = await service.post({ filters: [] });

    expect(result).toEqual({ kpis: [], charts: [] });
    expect(client.request).toHaveBeenCalledWith(expect.objectContaining({
      method: "post",
      url: "/api/analytics/dashboard",
      data: { filters: [] }
    }));
  });
});
