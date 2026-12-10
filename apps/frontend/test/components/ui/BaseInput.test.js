import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import BaseInput from "../../../src/components/ui/BaseInput.vue";

function mountInput(props = {}) {
  return mount(BaseInput, { props });
}

describe("BaseInput", () => {
  it("renders a labeled input with placeholder and hint", () => {
    const wrapper = mountInput({
      id: "shipment-code",
      label: "Código da remessa",
      placeholder: "Ex.: REM-2026-0842",
      hint: "Informe o identificador único da carga"
    });

    expect(wrapper.find("label").attributes("for")).toBe("shipment-code");
    expect(wrapper.find("input").attributes("placeholder")).toBe("Ex.: REM-2026-0842");
    expect(wrapper.text()).toContain("Informe o identificador único da carga");
    expect(wrapper.find("input").attributes("aria-describedby")).toBe("shipment-code-hint");
  });

  it("emits the updated model value", async () => {
    const wrapper = mountInput({ modelValue: "" });

    await wrapper.find("input").setValue("REM-2026-0842");

    expect(wrapper.emitted("update:modelValue")).toEqual([["REM-2026-0842"]]);
  });

  it("renders the error state with accessible relationships", () => {
    const wrapper = mountInput({
      id: "distribution-center",
      label: "Centro de Distribuição (CD)",
      error: "Código do CD não localizado na base"
    });

    expect(wrapper.classes()).toContain("base-input--error");
    expect(wrapper.find("input").attributes("aria-invalid")).toBe("true");
    expect(wrapper.find("input").attributes("aria-describedby")).toBe("distribution-center-error");
    expect(wrapper.find("[role=alert]").text()).toBe("Código do CD não localizado na base");
  });

  it("renders the disabled state", () => {
    const wrapper = mountInput({ disabled: true, label: "Transportadora vinculada" });

    expect(wrapper.classes()).toContain("base-input--disabled");
    expect(wrapper.find("input").attributes("disabled")).toBeDefined();
  });

  it("renders the search variant and semantic icon", () => {
    const wrapper = mountInput({
      variant: "search",
      leadingIcon: "search",
      label: "Buscar rota, placa ou destino"
    });

    expect(wrapper.classes()).toContain("base-input--search");
    expect(wrapper.find(".material-symbols-outlined").text()).toBe("search");
  });
});
