<template>
  <span
    :class="skeletonClasses"
    :style="skeletonStyle"
    aria-hidden="true"
  />
</template>

<script>
export default {
  name: "SkeletonLoader",

  props: {
    variant: {
      type: String,
      default: "text",
      validator: (value) => ["text", "circle", "block"].includes(value)
    },
    width: { type: String, default: "100%" },
    height: { type: String, default: null }
  },

  computed: {
    skeletonClasses() {
      return ["skeleton-loader", `skeleton-loader--${this.variant}`];
    },

    skeletonStyle() {
      return { width: this.width, height: this.height || undefined };
    }
  }
};
</script>

<style scoped>
.skeleton-loader {
  display: block;
  background: linear-gradient(90deg, var(--color-surface-container) 25%, var(--color-outline-variant) 50%, var(--color-surface-container) 75%);
  background-size: 200% 100%;
  animation: skeleton-loader-shimmer 1.4s ease-in-out infinite;
}

.skeleton-loader--text {
  height: 12px;
  border-radius: var(--radius-sm);
}

.skeleton-loader--circle {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
}

.skeleton-loader--block {
  min-height: 160px;
  border-radius: var(--radius-default);
}

@keyframes skeleton-loader-shimmer {
  to { background-position: -200% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton-loader { animation: none; }
}
</style>
