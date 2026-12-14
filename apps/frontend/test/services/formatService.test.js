import { beforeEach, describe, expect, it } from "vitest";
import formatService from "../../src/services/formatService.js";
import { i18nService } from "../../src/services/i18nService.js";

describe("formatService", () => {
  beforeEach(() => {
    i18nService.setLocale("pt-BR");
  });

  it("formats dashboard values using the active locale", () => {
    expect(formatService.integer(1234)).toBe("1.234");
    expect(formatService.percent(19.06)).toBe("19,06%");
    expect(formatService.currency(30.4)).toBe("R$ 30,40");
  });

  it("formats dates and date-times using the active locale", () => {
    expect(formatService.date("2026-11-09T12:00:00.000Z")).toBe("09/11");
    expect(formatService.dateTime("2026-11-09T12:00:00.000Z")).toContain("09/11/2026");
  });
});
