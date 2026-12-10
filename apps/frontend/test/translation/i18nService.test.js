import { beforeEach, describe, expect, it } from "vitest";
import { i18nService } from "../../src/services/i18nService.js";

describe("i18nService", () => {
  beforeEach(() => {
    i18nService.setLocale("pt-BR");
  });

  it("translates a key in the current locale", () => {
    expect(i18nService.trans("dashboard.page.title")).toBe("Dashboard operacional");
  });

  it("changes the active locale", () => {
    i18nService.setLocale("en-US");

    expect(i18nService.getLocale()).toBe("en-US");
    expect(i18nService.trans("dashboard.page.title")).toBe("Operations dashboard");
  });

  it("normalizes a language-only locale", () => {
    expect(i18nService.setLocale("en")).toBe("en-US");
    expect(i18nService.getLocale()).toBe("en-US");
  });

  it("rejects an unsupported locale", () => {
    expect(() => i18nService.setLocale("fr-FR")).toThrow("Locale is not supported");
  });

  it("checks whether a translation exists", () => {
    expect(i18nService.has("shipments.status.delayed")).toBe(true);
    expect(i18nService.has("shipments.status.unknown")).toBe(false);
  });

  it("formats numbers and currency", () => {
    expect(i18nService.number(1234.5)).toContain("1.234,50");
    expect(i18nService.currency(6800.5)).toContain("6.800,50");
  });
});
