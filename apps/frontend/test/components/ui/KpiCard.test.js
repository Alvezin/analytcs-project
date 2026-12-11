import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import KpiCard from "../../../src/components/ui/KpiCard.vue";

describe("KpiCard", () => {
  it("renders the KPI content and positive trend", () => {
    const wrapper = mount(KpiCard, {
      props: {
        title: "OTIF",
        subtitle: "Last 30 days",
        value: "96.4%",
        trend: "+1.8%",
        trendPositive: true,
        icon: "success"
      }
    });

    expect(wrapper.text()).toContain("OTIF");
    expect(wrapper.text()).toContain("96.4%");
    expect(wrapper.find(".kpi-card__trend--positive").exists()).toBe(true);
  });
});
