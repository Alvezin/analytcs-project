import { describe, expect, it } from "vitest";
import { createMessages, SUPPORTED_LOCALES } from "../../src/translation/index.js";

describe("translation loader", () => {
  it("loads JSON files into locale and context namespaces", () => {
    const messages = createMessages({
      "./pt-BR/dashboard/page.json": { title: "Dashboard" },
      "./en-US/dashboard/page.json": { title: "Dashboard" },
      "./pt-BR/common/index.json": { close: "Fechar" }
    });

    expect(Object.keys(messages)).toEqual(SUPPORTED_LOCALES);
    expect(messages["pt-BR"].dashboard.page.title).toBe("Dashboard");
    expect(messages["pt-BR"].common.close).toBe("Fechar");
  });
});
