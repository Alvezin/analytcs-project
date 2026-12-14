import {
  formatChartCategory,
  formatChartSeriesName,
  formatChartValue
} from "./chart-formatters.js";

const COLORS = [
  "var(--color-chart-series-1)",
  "var(--color-chart-series-2)",
  "var(--color-chart-series-3)",
  "var(--color-chart-series-4)",
  "var(--color-chart-series-5)",
  "var(--color-chart-series-6)"
];

const DEFAULT_OPTIONS = {
  chart: {
    toolbar: { show: false },
    fontFamily: "Geist, sans-serif",
    animations: { enabled: true },
    foreColor: "var(--color-chart-text)"
  },
  colors: COLORS,
  dataLabels: { enabled: false },
  grid: { borderColor: "var(--color-chart-grid)" },
  legend: {
    fontFamily: "Geist, sans-serif",
    labels: { colors: "var(--color-chart-text)" }
  },
  stroke: { curve: "smooth", width: 2 },
  tooltip: { theme: "dark" },
  xaxis: {
    categories: [],
    labels: { style: { colors: "var(--color-chart-text)" } },
    axisBorder: { color: "var(--color-chart-grid)" },
    axisTicks: { color: "var(--color-chart-grid)" }
  },
  yaxis: {
    labels: { style: { colors: ["var(--color-chart-text)"] } }
  }
};

export function buildChartConfig({ kind = "bar", categories = [], series = [], options = {} } = {}) {
  const normalizedSeries = normalizeSeries(kind, series);
  const firstSeriesId = series?.[0]?.id ?? series?.[0]?.name;
  const baseOptions = {
    ...DEFAULT_OPTIONS,
    chart: { ...DEFAULT_OPTIONS.chart, type: kind === "donut" ? "donut" : kind },
    xaxis: { ...DEFAULT_OPTIONS.xaxis, categories },
    yaxis: {
      ...DEFAULT_OPTIONS.yaxis,
      labels: {
        ...DEFAULT_OPTIONS.yaxis.labels,
        formatter: (value) => formatChartValue(value, firstSeriesId)
      }
    },
    tooltip: {
      ...DEFAULT_OPTIONS.tooltip,
      y: {
        formatter: (value, { seriesIndex } = {}) => formatChartValue(
          value,
          series?.[seriesIndex]?.id ?? firstSeriesId
        )
      }
    }
  };

  baseOptions.xaxis.labels = {
    ...baseOptions.xaxis.labels,
    formatter: (value) => formatChartCategory(value, kind)
  };

  if (kind === "donut") {
    baseOptions.labels = categories;
    delete baseOptions.xaxis;
    baseOptions.legend = { ...baseOptions.legend, position: "bottom" };
  }

  return {
    options: deepMerge(baseOptions, options),
    series: normalizedSeries
  };
}

function normalizeSeries(kind, series) {
  if (kind === "donut") {
    if (Array.isArray(series) && series.every((item) => typeof item === "number")) return series;
    return series?.[0]?.values ?? series?.[0]?.data ?? [];
  }

  return (series ?? []).map((item) => ({
    name: formatChartSeriesName(item.name ?? item.id ?? "Series"),
    data: item.data ?? item.values ?? []
  }));
}

function deepMerge(base, override) {
  const result = { ...base };
  Object.entries(override ?? {}).forEach(([key, value]) => {
    if (value && typeof value === "object" && !Array.isArray(value) && typeof result[key] === "object") {
      result[key] = deepMerge(result[key], value);
    } else {
      result[key] = value;
    }
  });
  return result;
}
