<template>
  <article
    :class="cardClasses"
    :aria-label="ariaLabel || undefined"
    :aria-labelledby="labelledBy || undefined"
    :role="variant === 'interactive' ? 'button' : undefined"
    :tabindex="variant === 'interactive' ? 0 : undefined"
    @click="handleClick"
    @keydown.enter.prevent="handleKeyboardClick"
    @keydown.space.prevent="handleKeyboardClick"
  >
    <header v-if="$slots.header" class="base-card__header">
      <slot name="header" />
    </header>

    <div class="base-card__body">
      <slot />
    </div>

    <footer v-if="$slots.footer" class="base-card__footer">
      <slot name="footer" />
    </footer>
  </article>
</template>

<script>
const VARIANTS = ["outlined", "elevated", "interactive"];

export default {
  name: "BaseCard",

  emits: ["click"],

  props: {
    variant: {
      type: String,
      default: "outlined",
      validator: (value) => VARIANTS.includes(value)
    },
    ariaLabel: {
      type: String,
      default: null
    },
    labelledBy: {
      type: String,
      default: null
    }
  },

  computed: {
    cardClasses() {
      return [
        "base-card",
        `base-card--${this.variant}`
      ];
    }
  },

  methods: {
    handleClick(event) {
      if (this.variant === "interactive") {
        this.$emit("click", event);
      }
    },

    handleKeyboardClick(event) {
      this.$emit("click", event);
    }
  }
};
</script>

<style scoped>
.base-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  color: var(--color-on-surface);
  background: var(--color-surface);
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius-md);
}

.base-card--outlined {
  box-shadow: none;
}

.base-card--elevated {
  border-color: transparent;
  box-shadow: var(--shadow-card, 0 2px 8px rgb(26 28 30 / 12%));
}

.base-card--interactive {
  cursor: pointer;
  transition: border-color var(--motion-state-change), box-shadow var(--motion-state-change), background-color var(--motion-state-change);
}

.base-card--interactive:hover {
  border-color: var(--color-outline);
  background: var(--color-surface-container);
}

.base-card--interactive:focus-within {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.base-card__header,
.base-card__body,
.base-card__footer {
  padding: var(--space-lg);
}

.base-card__header {
  padding-bottom: var(--space-sm);
}

.base-card__body {
  flex: 1;
}

.base-card__footer {
  padding-top: var(--space-sm);
  border-top: 1px solid var(--color-outline-variant);
}

@media (prefers-reduced-motion: reduce) {
  .base-card--interactive {
    transition: none;
  }
}
</style>
