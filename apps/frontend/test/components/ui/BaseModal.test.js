import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import BaseModal from "../../../src/components/ui/BaseModal.vue";

describe("BaseModal", () => {
  it("renders a modal with accessible title and closes it", async () => {
    const wrapper = mount(BaseModal, {
      attachTo: document.body,
      props: {
        modelValue: true,
        title: "Shipment details",
        closeLabel: "Close"
      },
      slots: { default: "Modal content" }
    });

    const dialog = document.body.querySelector('[role="dialog"]');

    expect(dialog).not.toBeNull();
    expect(dialog.textContent).toContain("Modal content");
    expect(dialog.getAttribute("aria-labelledby")).toMatch(/^modal-title-/);

    await wrapper.findComponent({ name: "BaseButton" }).trigger("click");

    expect(wrapper.emitted("update:modelValue")).toEqual([[false]]);
    expect(wrapper.emitted("close")).toHaveLength(1);
  });
});
