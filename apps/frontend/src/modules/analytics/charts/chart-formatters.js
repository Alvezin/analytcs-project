import { i18nService } from "../../../services/i18nService.js";
import formatService from "../../../services/formatService.js";

const SERIES_LABEL_KEYS = Object.freeze({
  shipment_count: "common.preview.dashboard.chart_series.shipment_count",
  otif_percent: "common.preview.dashboard.chart_series.otif_percent",
  average_lead_time: "common.preview.dashboard.chart_series.average_lead_time"
});

export function formatChartCategory(value, kind) {
  if (kind === "line" && typeof value === "string" && !Number.isNaN(Date.parse(value))) {
    return formatService.date(value);
  }

  return String(value ?? "");
}

export function formatChartValue(value, seriesId) {
  if (seriesId === "otif_percent") return formatService.percent(value);
  if (seriesId === "average_lead_time") {
    return formatService.number(value, { maximumFractionDigits: 1 });
  }

  return formatService.integer(value);
}

export function formatChartSeriesName(seriesId) {
  const key = SERIES_LABEL_KEYS[seriesId];
  return key && i18nService.has(key) ? i18nService.trans(key) : String(seriesId ?? "");
}
