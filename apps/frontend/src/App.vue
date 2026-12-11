<template>
  <main class="app-placeholder">
    <section class="app-placeholder__intro" aria-labelledby="app-title">
      <p class="app-placeholder__eyebrow">{{ $trans("common.preview.eyebrow") }}</p>
      <h1 id="app-title">{{ productName }}</h1>
      <p class="app-placeholder__description">
        {{ $trans("common.preview.button_preview_description") }}
      </p>
    </section>

    <section class="button-preview" aria-labelledby="button-preview-title">
      <div class="button-preview__heading">
        <h2 id="button-preview-title">{{ $trans("common.preview.button_variants_title") }}</h2>
        <p>{{ $trans("common.preview.button_variants_description") }}</p>
      </div>

      <div class="button-preview__group">
        <BaseButton variant="primary">{{ $trans("common.actions.apply_filters") }}</BaseButton>
        <BaseButton variant="secondary">{{ $trans("common.actions.export_report") }}</BaseButton>
        <BaseButton variant="tertiary">{{ $trans("common.actions.clear_filters") }}</BaseButton>
        <BaseButton variant="destructive">{{ $trans("common.actions.cancel_shipment") }}</BaseButton>
      </div>

      <div class="button-preview__group">
        <BaseButton variant="primary" icon="filter">{{ $trans("common.actions.apply_filters") }}</BaseButton>
        <BaseButton variant="primary" icon="download">{{ $trans("common.actions.export_csv") }}</BaseButton>
        <BaseButton variant="secondary" icon="map" icon-position="trailing">{{ $trans("common.actions.view_map") }}</BaseButton>
        <BaseButton variant="icon" icon="map" :aria-label="$trans('common.actions.center_map')" />
        <BaseButton variant="primary" loading>{{ $trans("common.states.loading") }}</BaseButton>
        <BaseButton variant="primary" disabled>{{ $trans("common.states.disabled") }}</BaseButton>
      </div>

      <div class="button-preview__icon-reference" :aria-label="$trans('common.preview.button_variants_title')">
        <span><AppIcon name="success" :size="16" /> {{ $trans("common.preview.icon_aliases.success") }}</span>
        <span><AppIcon name="delayed" :size="16" /> {{ $trans("common.preview.icon_aliases.delayed") }}</span>
        <span><AppIcon name="inTransit" :size="16" /> {{ $trans("common.preview.icon_aliases.in_transit") }}</span>
        <span><AppIcon name="critical" :size="16" /> {{ $trans("common.preview.icon_aliases.critical") }}</span>
      </div>
    </section>

    <section class="input-preview" aria-labelledby="input-preview-title">
      <div class="button-preview__heading">
        <h2 id="input-preview-title">{{ $trans("common.preview.input_variants_title") }}</h2>
        <p>{{ $trans("common.preview.input_variants_description") }}</p>
      </div>

      <div class="input-preview__grid">
        <div class="input-preview__item">
          <p class="input-preview__state">{{ $trans("common.preview.input_states.default") }}</p>
          <BaseInput
            id="preview-shipment-code"
            :label="$trans('common.preview.input_labels.shipment_code')"
            :placeholder="$trans('common.preview.input_placeholders.shipment_code')"
            :hint="$trans('common.preview.input_hints.shipment_code')"
          />
        </div>

        <div class="input-preview__item">
          <p class="input-preview__state">{{ $trans("common.preview.input_states.error") }}</p>
          <BaseInput
            id="preview-distribution-center"
            :label="$trans('common.preview.input_labels.distribution_center')"
            model-value="CD-999"
            :error="$trans('common.preview.input_errors.distribution_center')"
          />
        </div>

        <div class="input-preview__item">
          <p class="input-preview__state">{{ $trans("common.preview.input_states.disabled") }}</p>
          <BaseInput
            id="preview-carrier"
            :label="$trans('common.preview.input_labels.carrier')"
            :hint="$trans('common.preview.input_hints.carrier')"
            model-value="TransLog Sul S.A."
            disabled
          />
        </div>

        <div class="input-preview__item input-preview__item--search">
          <p class="input-preview__state">{{ $trans("common.preview.input_states.search") }}</p>
          <BaseInput
            id="preview-search"
            variant="search"
            leading-icon="search"
            :label="$trans('common.preview.input_labels.search')"
            :placeholder="$trans('common.preview.input_placeholders.search')"
            :hint="$trans('common.preview.input_hints.search')"
          />
        </div>
      </div>
    </section>

    <section class="card-preview" aria-labelledby="card-preview-title">
      <div class="button-preview__heading">
        <h2 id="card-preview-title">{{ $trans("common.preview.card_variants_title") }}</h2>
        <p>{{ $trans("common.preview.card_variants_description") }}</p>
      </div>

      <div class="card-preview__grid">
        <div class="card-preview__item">
          <p class="card-preview__state">{{ $trans("common.preview.card_states.kpi") }}</p>
          <KpiCard
            :title="$trans('common.preview.card_kpi.title')"
            :subtitle="$trans('common.preview.card_kpi.subtitle')"
            value="96,4%"
            :trend="$trans('common.preview.card_kpi.trend')"
            trend-positive
            icon="success"
          />
        </div>

        <div class="card-preview__item">
          <p class="card-preview__state">{{ $trans("common.preview.card_states.kpi_alert") }}</p>
          <KpiCard
            :title="$trans('common.preview.card_kpi_alert.title')"
            :subtitle="$trans('common.preview.card_kpi_alert.subtitle')"
            value="14"
            :trend="$trans('common.preview.card_kpi_alert.trend')"
            icon="delayed"
            variant="elevated"
          />
        </div>

        <div class="card-preview__item card-preview__item--wide">
          <p class="card-preview__state">{{ $trans("common.preview.card_states.action") }}</p>
          <ActionCard
            :title="$trans('common.preview.card_action.title')"
            :meta="$trans('common.preview.card_action.meta')"
            :description="$trans('common.preview.card_action.description')"
          >
            <template #actions>
              <BaseButton variant="tertiary">{{ $trans("common.actions.export_report") }}</BaseButton>
              <BaseButton variant="primary">{{ $trans("common.actions.view_details") }}</BaseButton>
            </template>
          </ActionCard>
        </div>

        <div class="card-preview__item card-preview__item--wide">
          <p class="card-preview__state">{{ $trans("common.preview.card_states.interactive") }}</p>
          <InteractiveCard
            :title="$trans('common.preview.card_interactive.title')"
            :description="$trans('common.preview.card_interactive.description')"
            icon="map"
          />
        </div>
      </div>
    </section>

    <section class="chart-preview" aria-labelledby="chart-preview-title">
      <div class="button-preview__heading">
        <h2 id="chart-preview-title">{{ $trans("common.preview.chart_widget_title") }}</h2>
        <p>{{ $trans("common.preview.chart_widget_description") }}</p>
      </div>

      <div class="chart-preview__grid">
        <ChartWidget
          :title="$trans('common.preview.chart_widgets.volume.title')"
          :subtitle="$trans('common.preview.chart_widgets.volume.subtitle')"
          :source="$trans('common.preview.chart_widgets.volume.source')"
          :columns="$trans('common.preview.chart_widgets.volume.columns')"
          :loading-text="$trans('common.states.loading')"
          :empty-text="$trans('common.preview.chart_widgets.empty')"
          :open-label="$trans('common.preview.chart_widgets.open')"
          :expand-label="$trans('common.preview.chart_widgets.expand')"
        >
          <template #chart>
            <div class="chart-preview__placeholder">
              {{ $trans("common.preview.chart_widgets.placeholder") }}
            </div>
          </template>
        </ChartWidget>

        <ChartWidget
          :title="$trans('common.preview.chart_widgets.otif.title')"
          :subtitle="$trans('common.preview.chart_widgets.otif.subtitle')"
          :source="$trans('common.preview.chart_widgets.otif.source')"
          :columns="$trans('common.preview.chart_widgets.otif.columns')"
          :loading-text="$trans('common.states.loading')"
          :empty-text="$trans('common.preview.chart_widgets.empty')"
          :open-label="$trans('common.preview.chart_widgets.open')"
          :expand-label="$trans('common.preview.chart_widgets.expand')"
        >
          <template #chart>
            <div class="chart-preview__placeholder">
              {{ $trans("common.preview.chart_widgets.placeholder") }}
            </div>
          </template>
        </ChartWidget>
      </div>
    </section>
  </main>
</template>

<script>
import AppIcon from "./components/ui/AppIcon.vue";
import ActionCard from "./components/ui/ActionCard.vue";
import BaseButton from "./components/ui/BaseButton.vue";
import BaseInput from "./components/ui/BaseInput.vue";
import ChartWidget from "./components/analytics/ChartWidget.vue";
import InteractiveCard from "./components/ui/InteractiveCard.vue";
import KpiCard from "./components/ui/KpiCard.vue";

export default {
  name: "App",

  components: {
    AppIcon,
    ActionCard,
    BaseButton,
    BaseInput,
    ChartWidget,
    InteractiveCard,
    KpiCard
  },

  data() {
    return {
      productName: "RotaFlow"
    };
  }
};
</script>

<style scoped>
.app-placeholder__intro {
  margin-bottom: var(--space-xl);
}

.button-preview {
  width: min(100%, 920px);
  padding: var(--space-xl);
  background: var(--color-surface);
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius-md);
}

.button-preview__heading h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 28px;
}

.button-preview__heading p {
  margin: var(--space-xs) 0 0;
  color: var(--color-on-surface-variant);
  font-size: 14px;
}

.button-preview__group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  align-items: center;
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-outline-variant);
}

.button-preview__icon-reference {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  margin-top: var(--space-lg);
  color: var(--color-on-surface-variant);
  font-family: var(--font-mono);
  font-size: 12px;
}

.button-preview__icon-reference span {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
}

.input-preview {
  width: min(100%, 920px);
  margin-top: var(--space-xl);
  padding: var(--space-xl);
  background: var(--color-surface);
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius-md);
}

.input-preview__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-xl);
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-outline-variant);
}

.input-preview__item {
  min-width: 0;
}

.input-preview__item--search {
  grid-column: 1 / -1;
}

.input-preview__state {
  margin: 0 0 var(--space-sm);
  color: var(--color-on-surface);
  font-size: 12px;
  font-weight: 600;
}

.card-preview {
  width: min(100%, 920px);
  margin-top: var(--space-xl);
  padding: var(--space-xl);
  background: var(--color-surface);
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius-md);
}

.card-preview__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-xl);
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-outline-variant);
}

.card-preview__item {
  min-width: 0;
}

.card-preview__item--wide {
  grid-column: 1 / -1;
}

.card-preview__state {
  margin: 0 0 var(--space-sm);
  color: var(--color-on-surface);
  font-size: 12px;
  font-weight: 600;
}

.chart-preview {
  width: min(100%, 920px);
  margin-top: var(--space-xl);
  padding: var(--space-xl);
  background: var(--color-surface);
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius-md);
}

.chart-preview__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-lg);
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-outline-variant);
}

.chart-preview__placeholder {
  display: grid;
  min-height: 220px;
  place-items: center;
  color: var(--color-on-surface-variant);
  font-size: 13px;
}

@media (max-width: 720px) {
  .input-preview__grid,
  .card-preview__grid,
  .chart-preview__grid {
    grid-template-columns: 1fr;
  }

  .input-preview__item--search,
  .card-preview__item--wide {
    grid-column: auto;
  }
}
</style>
