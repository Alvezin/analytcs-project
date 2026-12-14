import { beforeEach, describe, expect, it } from "vitest";
import {
  formatChartCategory,
  formatChartSeriesName,
  formatChartValue
} from "../../../src/modules/analytics/charts/chart-formatters.js";
import { i18nService } from "../../../src/services/i18nService.js";

describe("chart-formatters", () => {
  beforeEach(() => {
    i18nService.setLocale("pt-BR");
  });

  it("formats time-series categories and semantic values", () => {
    expect(formatChartCategory("2026-11-09T12:00:00.000Z", "line")).toBe("09/11");
    expect(formatChartValue(19.06, "otif_percent")).toBe("19,06%");
    expect(formatChartValue(14.236, "average_lead_time")).toBe("14,2");
  });

  it("translates chart series names", () => {
    expect(formatChartSeriesName("shipment_count")).toBe("Remessas");
  });
});
