<template>
  <BaseCard :variant="variant" :aria-label="title">
    <template #header>
      <div class="kpi-card__heading">
        <div>
          <h3 class="kpi-card__title">{{ title }}</h3>
          <p v-if="subtitle" class="kpi-card__subtitle">{{ subtitle }}</p>
        </div>
        <AppIcon v-if="icon" :name="icon" :size="20" />
      </div>
    </template>

    <div class="kpi-card__metric">
      <strong>{{ value }}</strong>
      <span v-if="trend" :class="trendClasses">{{ trend }}</span>
    </div>
  </BaseCard>
</template>

<script>
import AppIcon from "./AppIcon.vue";
import BaseCard from "./BaseCard.vue";

export default {
  name: "KpiCard",

  components: { AppIcon, BaseCard },

  props: {
    title: { type: String, required: true },
    subtitle: { type: String, default: null },
    value: { type: [String, Number], required: true },
    trend: { type: String, default: null },
    trendPositive: { type: Boolean, default: false },
    icon: { type: String, default: null },
    variant: {
      type: String,
      default: "outlined",
      validator: (value) => ["outlined", "elevated"].includes(value)
    }
  },

  computed: {
    trendClasses() {
      return [
        "kpi-card__trend",
        { "kpi-card__trend--positive": this.trendPositive }
      ];
    }
  }
};
</script>

<style scoped>
.kpi-card__heading,
.kpi-card__metric {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
}

.kpi-card__title,
.kpi-card__subtitle,
.kpi-card__metric {
  margin: 0;
}

.kpi-card__title {
  font-size: 14px;
  line-height: 20px;
}

.kpi-card__subtitle {
  margin-top: var(--space-xs);
  color: var(--color-on-surface-variant);
  font-size: 12px;
  line-height: 16px;
}

.kpi-card__metric {
  align-items: baseline;
}

.kpi-card__metric strong {
  font-family: var(--font-mono);
  font-size: 26px;
  line-height: 32px;
  font-variant-numeric: tabular-nums;
}

.kpi-card__trend {
  color: var(--color-status-delayed);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
}

.kpi-card__trend--positive {
  color: var(--color-status-on-time);
}
</style>
