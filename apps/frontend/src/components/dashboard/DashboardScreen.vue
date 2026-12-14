<template>
  <AppShell>
    <template #header>
      <AppHeader
        :brand="productName"
        :navigation-label="$trans('common.preview.dashboard.navigation_label')"
        :nav-items="navItems"
        :telemetry-label="$trans('common.preview.dashboard.telemetry_active')"
        operator-initials="AL"
        :operator-name="$trans('common.preview.dashboard.operator_name')"
      />
    </template>

    <DashboardToolbar
      :title="$trans('common.preview.dashboard.title')"
      :description="$trans('common.preview.dashboard.description')"
      :section-label="$trans('common.preview.dashboard.toolbar_label')"
      :filter-label="$trans('common.preview.dashboard.filter_button')"
      :chips="activeFilters"
      :last-updated="$trans('common.preview.dashboard.last_updated')"
      :countdown="countdown"
      @open-filters="filterOpen = true"
    />

    <KpiGrid
      class="dashboard-screen__kpis"
      :cards="kpis"
      :loading="dashboardLoading"
      :section-label="$trans('common.preview.dashboard.kpi_section_label')"
    />

    <AnalyticsGrid
      class="dashboard-screen__analytics"
      :title="$trans('common.preview.dashboard.analytics_title')"
      :description="$trans('common.preview.dashboard.analytics_description')"
      :section-label="$trans('common.preview.dashboard.analytics_section_label')"
      :widgets="widgets"
      :loading="dashboardLoading"
      :error="dashboardError"
    />

    <p v-if="dashboardError" class="dashboard-screen__error" role="alert">{{ dashboardError }}</p>

    <FilterModal
      v-model="filterOpen"
      :title="$trans('common.preview.dashboard.filter_modal_title')"
      :close-label="$trans('common.actions.close')"
      :cancel-label="$trans('common.actions.cancel')"
      :clear-label="$trans('common.actions.clear_filters')"
      :apply-label="$trans('common.actions.apply_filters')"
      @apply="applyFilters"
      @clear="clearFilters"
    >
      <label class="dashboard-screen__field">
        <span>{{ $trans('common.preview.dashboard.period_label') }}</span>
        <select v-model="filterDraft.period"><option value="last_30_days">{{ $trans('common.preview.dashboard.period_value') }}</option></select>
      </label>
      <label class="dashboard-screen__field">
        <span>{{ $trans('common.preview.dashboard.dc_label') }}</span>
        <select v-model="filterDraft.distribution_center"><option value="all">{{ $trans('common.preview.dashboard.dc_value') }}</option></select>
      </label>
      <label class="dashboard-screen__field">
        <span>{{ $trans('common.preview.dashboard.carrier_label') }}</span>
        <select v-model="filterDraft.carrier"><option value="all">{{ $trans('common.preview.dashboard.carrier_value') }}</option></select>
      </label>
      <label class="dashboard-screen__field">
        <span>{{ $trans('common.preview.dashboard.status_label') }}</span>
        <select v-model="filterDraft.status">
          <option value="all">{{ $trans('common.preview.dashboard.status_all') }}</option>
          <option value="in-transit">{{ $trans('common.preview.dashboard.status_in_transit') }}</option>
          <option value="delayed">{{ $trans('common.preview.dashboard.status_delayed') }}</option>
          <option value="critical">{{ $trans('common.preview.dashboard.status_critical') }}</option>
        </select>
      </label>
    </FilterModal>
  </AppShell>
</template>

<script>
import AnalyticsGrid from "./AnalyticsGrid.vue";
import AppHeader from "./AppHeader.vue";
import AppShell from "./AppShell.vue";
import DashboardToolbar from "./DashboardToolbar.vue";
import FilterModal from "./FilterModal.vue";
import KpiGrid from "./KpiGrid.vue";
import dashboardService from "../../services/dashboard/DashboardService.js";
import formatService from "../../services/formatService.js";

export default {
  name: "DashboardScreen",
  components: { AnalyticsGrid, AppHeader, AppShell, DashboardToolbar, FilterModal, KpiGrid },
  data() {
    return {
      productName: "RotaFlow",
      filterOpen: false,
      dashboardData: null,
      dashboardLoading: false,
      dashboardError: null,
      filterDraft: { period: "last_30_days", distribution_center: "all", carrier: "all", status: "all" }
    };
  },
  created() { this.loadDashboard(); },
  computed: {
    navItems() {
      return [
        { label: this.$trans("common.preview.dashboard.nav_dashboard"), href: "#dashboard", icon: "dashboard" },
        { label: this.$trans("common.preview.dashboard.nav_reports"), href: "#reports", icon: "details" },
        { label: this.$trans("common.preview.dashboard.nav_map"), href: "#map", icon: "map" }
      ];
    },
    countdown() {
      return {
        seconds: 295,
        label: this.$trans("common.preview.countdown_label"),
        completeText: this.$trans("common.preview.countdown_complete"),
        activeText: this.$trans("common.preview.countdown_active"),
        pausedText: this.$trans("common.preview.countdown_paused"),
        pauseLabel: this.$trans("common.preview.countdown_pause"),
        resumeLabel: this.$trans("common.preview.countdown_resume"),
        resetLabel: this.$trans("common.preview.countdown_reset")
      };
    },
    activeFilters() {
      return [
        { label: this.$trans("common.preview.dashboard.period_value") },
        { label: this.filterDraft.distribution_center === "all" ? this.$trans("common.preview.dashboard.dc_value") : this.filterDraft.distribution_center },
        { label: this.filterDraft.carrier === "all" ? this.$trans("common.preview.dashboard.carrier_value") : this.filterDraft.carrier },
        ...(this.filterDraft.status !== "all" ? [{ label: this.$trans(`common.preview.dashboard.status_${this.filterDraft.status.replace("-", "_")}`) }] : [])
      ];
    },
    kpis() {
      const apiKpis = Object.fromEntries((this.dashboardData?.kpis ?? []).map((item) => [item.id, item]));
      return [
        { title: this.$trans("common.preview.dashboard.kpi_otif_title"), subtitle: this.$trans("common.preview.dashboard.kpi_otif_subtitle"), value: apiKpis.otif ? formatService.percent(apiKpis.otif.value) : "—", trend: "", trendPositive: true, icon: "success", variant: "elevated" },
        { title: this.$trans("common.preview.dashboard.kpi_active_title"), subtitle: this.$trans("common.preview.dashboard.kpi_active_subtitle"), value: apiKpis.active_shipments ? formatService.integer(apiKpis.active_shipments.value) : "—", trend: "", icon: "inTransit", variant: "elevated" },
        { title: this.$trans("common.preview.dashboard.kpi_delay_title"), subtitle: this.$trans("common.preview.dashboard.kpi_delay_subtitle"), value: apiKpis.predicted_delays ? formatService.integer(apiKpis.predicted_delays.value) : "—", trend: "", icon: "delayed", variant: "elevated" },
        { title: this.$trans("common.preview.dashboard.kpi_cost_title"), subtitle: this.$trans("common.preview.dashboard.kpi_cost_subtitle"), value: apiKpis.average_cost_per_km ? formatService.currency(apiKpis.average_cost_per_km.value) : "—", trend: "", trendPositive: true, icon: "delivered", variant: "elevated" }
      ];
    },
    widgets() {
      const common = { loadingText: this.$trans("common.states.loading"), emptyText: this.$trans("common.preview.chart_widgets.empty"), openLabel: this.$trans("common.preview.chart_widgets.open"), expandLabel: this.$trans("common.preview.chart_widgets.expand") };
      const apiCharts = Object.fromEntries((this.dashboardData?.charts ?? []).map((item) => [item.id, item]));
      return [
        { ...common, title: this.$trans("common.preview.chart_widgets.volume.title"), subtitle: this.$trans("common.preview.chart_widgets.volume.subtitle"), source: this.$trans("common.preview.chart_widgets.volume.source"), columns: this.$trans("common.preview.chart_widgets.volume.columns") },
        { ...common, title: this.$trans("common.preview.chart_widgets.otif.title"), subtitle: this.$trans("common.preview.chart_widgets.otif.subtitle"), source: this.$trans("common.preview.chart_widgets.otif.source"), columns: this.$trans("common.preview.chart_widgets.otif.columns") },
        { ...common, title: this.$trans("common.preview.dashboard.chart_carrier_title"), subtitle: this.$trans("common.preview.dashboard.chart_carrier_subtitle"), source: this.$trans("common.preview.dashboard.chart_carrier_source"), columns: this.$trans("common.preview.chart_widgets.volume.columns") },
        { ...common, title: this.$trans("common.preview.dashboard.chart_lead_title"), subtitle: this.$trans("common.preview.dashboard.chart_lead_subtitle"), source: this.$trans("common.preview.dashboard.chart_lead_source"), columns: this.$trans("common.preview.chart_widgets.volume.columns") }
      ].map((widget, index) => {
        const chart = apiCharts[["volume_by_modal", "otif_by_week", "shipments_by_carrier", "lead_time_by_distribution_center"][index]];
        return {
          ...widget,
          ...(chart ?? {}),
          empty: !chart?.categories?.length || !chart?.series?.some((item) => item.values?.length || item.data?.length)
        };
      });
    }
  },
  methods: {
    buildFilters() {
      const filters = [];
      const days = { last_30_days: 30 }[this.filterDraft.period];
      if (days) {
        const to = new Date();
        const from = new Date(to);
        from.setDate(from.getDate() - days);
        filters.push({ field: "created_at", operator: "between", value: [from.toISOString(), to.toISOString()] });
      }
      if (this.filterDraft.distribution_center !== "all") filters.push({ field: "distribution_center", operator: "equals", value: this.filterDraft.distribution_center });
      if (this.filterDraft.carrier !== "all") filters.push({ field: "carrier", operator: "equals", value: this.filterDraft.carrier });
      if (this.filterDraft.status !== "all") filters.push({ field: "status", operator: "equals", value: this.filterDraft.status });
      return filters;
    },

    async loadDashboard(filters = this.buildFilters()) {
      this.dashboardLoading = true;
      this.dashboardError = null;
      try {
        this.dashboardData = await dashboardService.post({ filters });
      } catch (error) {
        this.dashboardError = error.code === "NETWORK_ERROR"
          ? this.$trans("common.preview.dashboard.network_error")
          : this.$trans("common.preview.dashboard.query_error");
      } finally {
        this.dashboardLoading = false;
      }
    },

    applyFilters() {
      this.filterOpen = false;
      this.loadDashboard();
    },

    clearFilters() {
      this.filterDraft = { period: "last_30_days", distribution_center: "all", carrier: "all", status: "all" };
      this.loadDashboard([]);
    }
  }
};
</script>

<style scoped>
.dashboard-screen__kpis, .dashboard-screen__analytics { margin-top: var(--space-lg); }
.dashboard-screen__error { margin-top:var(--space-md); color:var(--color-status-critical); }
.dashboard-screen__field { display:flex; flex-direction:column; gap:var(--space-xs); color:var(--color-on-surface); font-size:14px; }
.dashboard-screen__field select { padding:8px 12px; color:var(--color-on-surface); background:var(--color-surface); border:1px solid var(--color-outline-variant); border-radius:var(--radius-sm); }
</style>
