import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import InteractiveCard from "../../../src/components/ui/InteractiveCard.vue";

describe("InteractiveCard", () => {
  it("is keyboard accessible and emits click", async () => {
    const wrapper = mount(InteractiveCard, {
      props: {
        title: "South route",
        description: "42 active vehicles.",
        icon: "map"
      }
    });

    const card = wrapper.find(".base-card");

    expect(card.attributes("role")).toBe("button");
    expect(card.attributes("tabindex")).toBe("0");

    await card.trigger("keydown", { key: "Enter" });

    expect(wrapper.emitted("click")).toHaveLength(1);
  });
});
