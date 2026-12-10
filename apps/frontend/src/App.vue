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
  </main>
</template>

<script>
import AppIcon from "./components/ui/AppIcon.vue";
import BaseButton from "./components/ui/BaseButton.vue";
import BaseInput from "./components/ui/BaseInput.vue";

export default {
  name: "App",

  components: {
    AppIcon,
    BaseButton,
    BaseInput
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

@media (max-width: 720px) {
  .input-preview__grid {
    grid-template-columns: 1fr;
  }

  .input-preview__item--search {
    grid-column: auto;
  }
}
</style>
