<template>
  <span
    :class="badgeClasses"
    :aria-label="variant === 'activity' ? label : undefined"
    :role="variant === 'activity' ? 'status' : undefined"
  >
    <AppIcon v-if="icon" :name="icon" :size="size" />
    <span v-if="variant !== 'activity'">{{ label }}</span>
  </span>
</template>

<script>
import AppIcon from "./AppIcon.vue";

const VARIANTS = [
  "neutral",
  "success",
  "info",
  "warning",
  "critical",
  "on_time",
  "in_transit",
  "delayed",
  "cancelled",
  "delivered",
  "numeric",
  "activity"
];

export default {
  name: "BaseBadge",

  components: { AppIcon },

  props: {
    label: { type: String, required: true },
    variant: {
      type: String,
      default: "neutral",
      validator: (value) => VARIANTS.includes(value)
    },
    icon: { type: String, default: null },
    size: { type: Number, default: 14 }
  },

  computed: {
    badgeClasses() {
      return ["base-badge", `base-badge--${this.variant}`];
    }
  }
};
</script>

<style scoped>
.base-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  min-height: 24px;
  padding: 2px var(--space-sm);
  border: 1px solid transparent;
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
}

.base-badge--neutral {
  color: var(--color-on-surface-variant);
  background: var(--color-surface-container);
  border-color: var(--color-outline-variant);
}

.base-badge--success {
  color: var(--color-status-on-time);
  background: color-mix(in srgb, var(--color-status-on-time) 12%, var(--color-surface));
}

.base-badge--info {
  color: var(--color-status-in-transit);
  background: color-mix(in srgb, var(--color-status-in-transit) 12%, var(--color-surface));
}

.base-badge--warning {
  color: var(--color-status-delayed);
  background: color-mix(in srgb, var(--color-status-delayed) 12%, var(--color-surface));
}

.base-badge--critical {
  color: var(--color-status-critical);
  background: color-mix(in srgb, var(--color-status-critical) 12%, var(--color-surface));
}

.base-badge--on_time {
  color: var(--color-on-surface-variant);
  background: var(--color-surface);
  border-color: var(--color-outline-variant);
}

.base-badge--in_transit {
  color: var(--color-status-in-transit);
  background: color-mix(in srgb, var(--color-status-in-transit) 12%, var(--color-surface));
  border-color: var(--color-status-in-transit);
}

.base-badge--delayed {
  color: var(--color-status-delayed);
  background: color-mix(in srgb, var(--color-status-delayed) 12%, var(--color-surface));
  border-color: var(--color-status-delayed);
}

.base-badge--cancelled {
  color: var(--color-status-cancelled);
  background: var(--color-surface);
  border-color: var(--color-status-cancelled);
}

.base-badge--delivered {
  color: var(--color-status-delivered);
  background: color-mix(in srgb, var(--color-status-delivered) 12%, var(--color-surface));
  border-color: var(--color-status-delivered);
}

.base-badge--numeric {
  min-width: 32px;
  min-height: 32px;
  justify-content: center;
  padding: 0 var(--space-sm);
  color: var(--color-on-primary);
  background: var(--color-primary);
  border-radius: var(--radius-full);
  font-family: var(--font-mono);
  font-size: 14px;
}

.base-badge--activity {
  width: 16px;
  min-width: 16px;
  height: 16px;
  min-height: 0;
  padding: 0;
  flex: 0 0 16px;
  background: var(--color-accent);
  border: 0;
  border-radius: var(--radius-full);
  line-height: 0;
}
</style>
