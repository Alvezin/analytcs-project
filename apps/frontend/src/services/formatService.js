import { i18nService } from "./i18nService.js";

export const formatService = {
  locale() {
    return i18nService.getLocale();
  },

  number(value, { minimumFractionDigits = 0, maximumFractionDigits = 2 } = {}) {
    return new Intl.NumberFormat(this.locale(), {
      minimumFractionDigits,
      maximumFractionDigits
    }).format(Number(value) || 0);
  },

  integer(value) {
    return this.number(value, { maximumFractionDigits: 0 });
  },

  currency(value, currency = "BRL") {
    return new Intl.NumberFormat(this.locale(), {
      style: "currency",
      currency,
      maximumFractionDigits: 2
    }).format(Number(value) || 0);
  },

  percent(value, maximumFractionDigits = 2) {
    return `${this.number(value, { maximumFractionDigits })}%`;
  },

  date(value, { day = "2-digit", month = "2-digit", year } = {}) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return String(value ?? "");

    return new Intl.DateTimeFormat(this.locale(), {
      day,
      month,
      ...(year ? { year } : {})
    }).format(date);
  },

  dateTime(value) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return String(value ?? "");

    return new Intl.DateTimeFormat(this.locale(), {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  }
};

export default formatService;
