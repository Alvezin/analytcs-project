<template>
  <section
    :class="widgetClasses"
    :aria-labelledby="titleId"
    :aria-busy="loading || undefined"
  >
    <header class="chart-widget__header">
      <AppIcon name="drag" :size="16" />

      <div class="chart-widget__heading">
        <h2 :id="titleId" class="chart-widget__title">{{ title }}</h2>
        <p v-if="subtitle" class="chart-widget__subtitle">{{ subtitle }}</p>
      </div>

      <div class="chart-widget__actions">
        <BaseButton
          v-if="onOpen"
          variant="icon"
          icon="openNew"
          :aria-label="openLabel"
          @click="$emit('open')"
        />
        <BaseButton
          v-if="onExpand"
          variant="icon"
          icon="expand"
          :aria-label="expandLabel"
          @click="$emit('expand')"
        />
      </div>
    </header>

    <div class="chart-widget__content" aria-live="polite">
      <div v-if="loading" class="chart-widget__state">
        <AppIcon name="loading" :size="24" />
        <span>{{ loadingText }}</span>
      </div>
      <div v-else-if="error" class="chart-widget__state chart-widget__state--error" role="alert">
        <AppIcon name="critical" :size="24" />
        <span>{{ error }}</span>
      </div>
      <div v-else-if="empty" class="chart-widget__state">
        <span>{{ emptyText }}</span>
      </div>
      <div v-else class="chart-widget__chart">
        <slot name="chart" />
      </div>
    </div>

    <footer class="chart-widget__footer">
      <span class="chart-widget__source">{{ source }}</span>
      <span v-if="columns" class="chart-widget__columns">{{ columns }}</span>
    </footer>
  </section>
</template>

<script>
import AppIcon from "../ui/AppIcon.vue";
import BaseButton from "../ui/BaseButton.vue";
import uniqueIdGenerator from "../../utils/UniqueIdGenerator.js";

export default {
  name: "ChartWidget",

  components: { AppIcon, BaseButton },

  emits: ["open", "expand"],

  props: {
    title: { type: String, required: true },
    subtitle: { type: String, default: null },
    source: { type: String, required: true },
    columns: { type: String, default: null },
    loading: { type: Boolean, default: false },
    empty: { type: Boolean, default: false },
    error: { type: String, default: null },
    loadingText: { type: String, required: true },
    emptyText: { type: String, required: true },
    openLabel: { type: String, required: true },
    expandLabel: { type: String, required: true },
    onOpen: { type: Boolean, default: true },
    onExpand: { type: Boolean, default: true }
  },

  data() {
    return {
      titleId: uniqueIdGenerator("chart-widget-title")
    };
  },

  computed: {
    widgetClasses() {
      return [
        "chart-widget",
        {
          "chart-widget--loading": this.loading,
          "chart-widget--error": Boolean(this.error),
          "chart-widget--empty": this.empty
        }
      ];
    }
  }
};
</script>

<style scoped>
.chart-widget {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  color: var(--color-on-surface);
  background: var(--color-surface);
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius-md);
}

.chart-widget__header,
.chart-widget__footer {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
}

.chart-widget__header {
  min-height: 48px;
  border-bottom: 1px solid var(--color-outline-variant);
}

.chart-widget__heading {
  min-width: 0;
  flex: 1;
}

.chart-widget__title,
.chart-widget__subtitle {
  overflow: hidden;
  margin: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.chart-widget__title {
  font-size: 14px;
  line-height: 20px;
}

.chart-widget__subtitle {
  color: var(--color-on-surface-variant);
  font-size: 11px;
  line-height: 16px;
}

.chart-widget__actions {
  display: flex;
  gap: var(--space-xs);
}

.chart-widget__actions :deep(.base-button--icon) {
  width: 28px;
  min-height: 28px;
  border-color: transparent;
}

.chart-widget__content {
  display: grid;
  min-height: 220px;
  place-items: center;
}

.chart-widget__chart {
  width: 100%;
  height: 100%;
  min-height: 220px;
}

.chart-widget__state {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  color: var(--color-on-surface-variant);
  font-size: 14px;
}

.chart-widget__state--error {
  color: var(--color-status-critical);
}

.chart-widget__footer {
  justify-content: space-between;
  min-height: 32px;
  border-top: 1px solid var(--color-outline-variant);
  color: var(--color-on-surface-variant);
  font-family: var(--font-mono);
  font-size: 11px;
}

.chart-widget__source,
.chart-widget__columns {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
