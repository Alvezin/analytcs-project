import { beforeEach, describe, expect, it } from "vitest";
import { buildChartConfig } from "../../../src/modules/analytics/charts/chart-options-builder.js";
import { i18nService } from "../../../src/services/i18nService.js";

describe("buildChartConfig", () => {
  beforeEach(() => {
    i18nService.setLocale("pt-BR");
  });

  it("builds a categorical chart and preserves custom options", () => {
    const config = buildChartConfig({
      kind: "bar",
      categories: ["road", "air"],
      series: [{ id: "shipment_count", values: [10, 5] }],
      options: { plotOptions: { bar: { horizontal: true } } }
    });

    expect(config.series).toEqual([{ name: "Remessas", data: [10, 5] }]);
    expect(config.options.xaxis.categories).toEqual(["road", "air"]);
    expect(config.options.plotOptions.bar.horizontal).toBe(true);
    expect(config.options.chart.foreColor).toBe("var(--color-chart-text)");
    expect(config.options.grid.borderColor).toBe("var(--color-chart-grid)");
    expect(config.options.xaxis.labels.style.colors).toBe("var(--color-chart-text)");
  });

  it("normalizes donut series to ApexCharts numeric data", () => {
    const config = buildChartConfig({
      kind: "donut",
      categories: ["road", "air"],
      series: [{ id: "shipment_count", values: [10, 5] }]
    });

    expect(config.series).toEqual([10, 5]);
    expect(config.options.labels).toEqual(["road", "air"]);
    expect(config.options.xaxis).toBeUndefined();
  });
});
