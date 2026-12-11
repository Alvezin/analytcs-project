import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import ChartWidget from "../../../src/components/analytics/ChartWidget.vue";

const defaultProps = {
  title: "Volume by transport mode",
  subtitle: "Click a category for details",
  source: "Source: Elasticsearch",
  columns: "6 columns",
  loadingText: "Loading chart",
  emptyText: "No data available",
  openLabel: "Open details",
  expandLabel: "Expand chart"
};

describe("ChartWidget", () => {
  it("renders its header, chart slot and source footer", () => {
    const wrapper = mount(ChartWidget, {
      props: defaultProps,
      slots: { chart: "Chart content" }
    });

    expect(wrapper.find(".chart-widget__title").text()).toBe(defaultProps.title);
    expect(wrapper.find(".chart-widget__chart").text()).toBe("Chart content");
    expect(wrapper.find(".chart-widget__footer").text()).toContain(defaultProps.source);
    expect(wrapper.findAll(".base-button")).toHaveLength(2);
  });

  it("emits open and expand actions", async () => {
    const wrapper = mount(ChartWidget, { props: defaultProps });
    const buttons = wrapper.findAll(".base-button");

    await buttons[0].trigger("click");
    await buttons[1].trigger("click");

    expect(wrapper.emitted("open")).toHaveLength(1);
    expect(wrapper.emitted("expand")).toHaveLength(1);
  });

  it("renders loading, empty and error states", () => {
    const loading = mount(ChartWidget, { props: { ...defaultProps, loading: true } });
    const empty = mount(ChartWidget, { props: { ...defaultProps, empty: true } });
    const error = mount(ChartWidget, { props: { ...defaultProps, error: "Chart failed" } });

    expect(loading.find(".chart-widget__state > span:last-child").text()).toBe(defaultProps.loadingText);
    expect(empty.find(".chart-widget__state").text()).toBe(defaultProps.emptyText);
    expect(error.find("[role=alert] > span:last-child").text()).toBe("Chart failed");
  });

  it("provides accessible labels for icon actions", () => {
    const wrapper = mount(ChartWidget, { props: defaultProps });
    const buttons = wrapper.findAll(".base-button");

    expect(buttons[0].attributes("aria-label")).toBe(defaultProps.openLabel);
    expect(buttons[1].attributes("aria-label")).toBe(defaultProps.expandLabel);
    expect(wrapper.find(".chart-widget").attributes("aria-labelledby")).toMatch(/^chart-widget-title-/);
  });
});
