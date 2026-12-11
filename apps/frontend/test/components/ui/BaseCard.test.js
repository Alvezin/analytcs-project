import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import BaseCard from "../../../src/components/ui/BaseCard.vue";

function mountCard(props = {}, slots = {}) {
  return mount(BaseCard, { props, slots });
}

describe("BaseCard", () => {
  it("renders the outlined variant by default", () => {
    const wrapper = mountCard({}, { default: "Card content" });

    expect(wrapper.classes()).toContain("base-card--outlined");
    expect(wrapper.find(".base-card__body").text()).toBe("Card content");
  });

  it.each(["elevated", "interactive"])("renders the %s variant", (variant) => {
    const wrapper = mountCard({ variant });

    expect(wrapper.classes()).toContain(`base-card--${variant}`);
  });

  it("renders named header and footer slots", () => {
    const wrapper = mountCard({}, {
      header: "Card title",
      default: "Card content",
      footer: "Card actions"
    });

    expect(wrapper.find(".base-card__header").text()).toBe("Card title");
    expect(wrapper.find(".base-card__body").text()).toBe("Card content");
    expect(wrapper.find(".base-card__footer").text()).toBe("Card actions");
  });

  it("does not render empty header or footer containers", () => {
    const wrapper = mountCard({}, { default: "Card content" });

    expect(wrapper.find(".base-card__header").exists()).toBe(false);
    expect(wrapper.find(".base-card__footer").exists()).toBe(false);
  });

  it("supports accessible labeling", () => {
    const wrapper = mountCard({
      ariaLabel: "Operational indicator"
    });

    expect(wrapper.attributes("aria-label")).toBe("Operational indicator");
  });
});
