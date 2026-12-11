import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import ActionCard from "../../../src/components/ui/ActionCard.vue";

describe("ActionCard", () => {
  it("renders content and the actions slot", () => {
    const wrapper = mount(ActionCard, {
      props: {
        title: "Dock report",
        meta: "Updated today",
        description: "Average dock time increased."
      },
      slots: {
        actions: "View details"
      }
    });

    expect(wrapper.text()).toContain("Dock report");
    expect(wrapper.text()).toContain("View details");
    expect(wrapper.find(".base-card__footer").exists()).toBe(true);
  });
});
