<template>
  <apexchart
    :type="chartType"
    :height="height"
    :options="chartConfig.options"
    :series="chartConfig.series"
  />
</template>

<script>
import VueApexCharts from "vue3-apexcharts";
import { buildChartConfig } from "../../modules/analytics/charts/chart-options-builder.js";

export default {
  name: "ChartRenderer",
  components: { apexchart: VueApexCharts },
  props: {
    kind: { type: String, default: "bar" },
    categories: { type: Array, default: () => [] },
    series: { type: Array, default: () => [] },
    options: { type: Object, default: () => ({}) },
    height: { type: [Number, String], default: 230 }
  },
  computed: {
    chartType() {
      return this.kind === "donut" ? "donut" : this.kind;
    },
    chartConfig() {
      return buildChartConfig({
        kind: this.kind,
        categories: this.categories,
        series: this.series,
        options: this.options
      });
    }
  }
};
</script>

<style scoped>
.apexcharts-canvas { margin: 0 auto; }
</style>
