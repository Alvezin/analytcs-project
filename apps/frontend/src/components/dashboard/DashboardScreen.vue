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
      :section-label="$trans('common.preview.dashboard.kpi_section_label')"
    />

    <AnalyticsGrid
      class="dashboard-screen__analytics"
      :title="$trans('common.preview.dashboard.analytics_title')"
      :description="$trans('common.preview.dashboard.analytics_description')"
      :section-label="$trans('common.preview.dashboard.analytics_section_label')"
      :widgets="widgets"
    />

    <FilterModal
      v-model="filterOpen"
      :title="$trans('common.preview.dashboard.filter_modal_title')"
      :close-label="$trans('common.actions.close')"
      :cancel-label="$trans('common.actions.cancel')"
      :clear-label="$trans('common.actions.clear_filters')"
      :apply-label="$trans('common.actions.apply_filters')"
    >
      <label class="dashboard-screen__field">
        <span>{{ $trans('common.preview.dashboard.period_label') }}</span>
        <select><option>{{ $trans('common.preview.dashboard.period_value') }}</option></select>
      </label>
      <label class="dashboard-screen__field">
        <span>{{ $trans('common.preview.dashboard.dc_label') }}</span>
        <select><option>{{ $trans('common.preview.dashboard.dc_value') }}</option></select>
      </label>
      <label class="dashboard-screen__field">
        <span>{{ $trans('common.preview.dashboard.carrier_label') }}</span>
        <select><option>{{ $trans('common.preview.dashboard.carrier_value') }}</option></select>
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

export default {
  name: "DashboardScreen",
  components: { AnalyticsGrid, AppHeader, AppShell, DashboardToolbar, FilterModal, KpiGrid },
  data() {
    return { productName: "RotaFlow", filterOpen: false };
  },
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
        { label: this.$trans("common.preview.dashboard.dc_value") },
        { label: this.$trans("common.preview.dashboard.carrier_value") }
      ];
    },
    kpis() {
      return [
        { title: this.$trans("common.preview.dashboard.kpi_otif_title"), subtitle: this.$trans("common.preview.dashboard.kpi_otif_subtitle"), value: "96,4%", trend: "+1,8%", trendPositive: true, icon: "success", variant: "elevated" },
        { title: this.$trans("common.preview.dashboard.kpi_active_title"), subtitle: this.$trans("common.preview.dashboard.kpi_active_subtitle"), value: "1.284", trend: "3.410 t", icon: "inTransit", variant: "elevated" },
        { title: this.$trans("common.preview.dashboard.kpi_delay_title"), subtitle: this.$trans("common.preview.dashboard.kpi_delay_subtitle"), value: "14", trend: "3 críticas", icon: "delayed", variant: "elevated" },
        { title: this.$trans("common.preview.dashboard.kpi_cost_title"), subtitle: this.$trans("common.preview.dashboard.kpi_cost_subtitle"), value: "R$ 4,82", trend: "-3,1%", trendPositive: true, icon: "delivered", variant: "elevated" }
      ];
    },
    widgets() {
      const common = { loadingText: this.$trans("common.states.loading"), emptyText: this.$trans("common.preview.chart_widgets.empty"), openLabel: this.$trans("common.preview.chart_widgets.open"), expandLabel: this.$trans("common.preview.chart_widgets.expand") };
      return [
        { ...common, title: this.$trans("common.preview.chart_widgets.volume.title"), subtitle: this.$trans("common.preview.chart_widgets.volume.subtitle"), source: this.$trans("common.preview.chart_widgets.volume.source"), columns: this.$trans("common.preview.chart_widgets.volume.columns") },
        { ...common, title: this.$trans("common.preview.chart_widgets.otif.title"), subtitle: this.$trans("common.preview.chart_widgets.otif.subtitle"), source: this.$trans("common.preview.chart_widgets.otif.source"), columns: this.$trans("common.preview.chart_widgets.otif.columns") },
        { ...common, title: this.$trans("common.preview.dashboard.chart_carrier_title"), subtitle: this.$trans("common.preview.dashboard.chart_carrier_subtitle"), source: this.$trans("common.preview.dashboard.chart_carrier_source"), columns: "6" },
        { ...common, title: this.$trans("common.preview.dashboard.chart_lead_title"), subtitle: this.$trans("common.preview.dashboard.chart_lead_subtitle"), source: this.$trans("common.preview.dashboard.chart_lead_source"), columns: "6" }
      ];
    }
  }
};
</script>

<style scoped>
.dashboard-screen__kpis, .dashboard-screen__analytics { margin-top: var(--space-lg); }
.dashboard-screen__field { display:flex; flex-direction:column; gap:var(--space-xs); color:var(--color-on-surface); font-size:14px; }
.dashboard-screen__field select { padding:8px 12px; color:var(--color-on-surface); background:var(--color-surface); border:1px solid var(--color-outline-variant); border-radius:var(--radius-sm); }
</style>
