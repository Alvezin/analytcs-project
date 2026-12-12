import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import BaseBadge from "../../../src/components/ui/BaseBadge.vue";

describe("BaseBadge", () => {
  it("renders its label, variant and semantic icon", () => {
    const wrapper = mount(BaseBadge, {
      props: { label: "Em trânsito", variant: "info", icon: "inTransit" }
    });

    expect(wrapper.classes()).toContain("base-badge--info");
    expect(wrapper.text()).toContain("Em trânsito");
    expect(wrapper.find(".material-symbols-outlined").text()).toBe("local_shipping");
  });

  it.each(["on_time", "in_transit", "delayed", "critical", "cancelled", "delivered"])(
    "renders the %s logistics status",
    (variant) => {
      const wrapper = mount(BaseBadge, { props: { label: "Status", variant } });

      expect(wrapper.classes()).toContain(`base-badge--${variant}`);
    }
  );

  it("renders numeric and activity badges", () => {
    const numeric = mount(BaseBadge, { props: { label: "12", variant: "numeric" } });
    const activity = mount(BaseBadge, { props: { label: "Ativo", variant: "activity" } });

    expect(numeric.text()).toBe("12");
    expect(activity.text()).toBe("");
    expect(activity.attributes("aria-label")).toBe("Ativo");
    expect(activity.attributes("role")).toBe("status");
  });
});
