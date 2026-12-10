import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import BaseButton from "../../../src/components/ui/BaseButton.vue";

function mountButton(props = {}, slots = {}) {
  return mount(BaseButton, { props, slots });
}

describe("BaseButton", () => {
  it("renders the primary variant by default", () => {
    const wrapper = mountButton({}, { default: "Apply filters" });

    expect(wrapper.classes()).toContain("base-button--primary");
    expect(wrapper.text()).toBe("Apply filters");
    expect(wrapper.attributes("type")).toBe("button");
  });

  it.each(["secondary", "tertiary", "destructive", "icon"])(
    "renders the %s variant",
    (variant) => {
      const wrapper = mountButton({ variant, icon: variant === "icon" ? "map" : undefined });

      expect(wrapper.classes()).toContain(`base-button--${variant}`);
    }
  );

  it("renders a semantic icon alias", () => {
    const wrapper = mountButton({ icon: "filter" }, { default: "Apply filters" });

    expect(wrapper.find(".material-symbols-outlined").text()).toBe("tune");
    expect(wrapper.find(".material-symbols-outlined").attributes("aria-hidden")).toBe("true");
  });

  it("renders an icon-only button with an accessible label", () => {
    const wrapper = mountButton({
      variant: "icon",
      icon: "map",
      ariaLabel: "Center map"
    });

    expect(wrapper.attributes("aria-label")).toBe("Center map");
    expect(wrapper.find(".base-button__label").exists()).toBe(false);
  });

  it("disables the button when disabled or loading", () => {
    expect(mountButton({ disabled: true }).attributes("disabled")).toBeDefined();
    expect(mountButton({ loading: true }).attributes("disabled")).toBeDefined();
  });

  it("sets aria-busy while loading", () => {
    expect(mountButton({ loading: true }).attributes("aria-busy")).toBe("true");
  });

  it("emits click events when enabled", async () => {
    const wrapper = mountButton();

    await wrapper.trigger("click");

    expect(wrapper.emitted("click")).toHaveLength(1);
  });
});
