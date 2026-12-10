<template>
  <button
    :type="type"
    :class="buttonClasses"
    :disabled="isDisabled"
    :aria-label="isIconOnly ? ariaLabel : undefined"
    :aria-busy="loading || undefined"
  >
    <AppIcon
      v-if="loading"
      name="loading"
      :size="fontSize"
    />
    <AppIcon
      v-else-if="icon && iconPosition === 'leading'"
      :name="icon"
      :size="fontSize"
    />

    <span v-if="!isIconOnly" class="base-button__label">
      <slot />
    </span>

    <AppIcon
      v-if="!loading && icon && iconPosition === 'trailing' && !isIconOnly"
      :name="icon"
      :size="18"
    />
  </button>
</template>

<script>
import AppIcon from "./AppIcon.vue";

const VARIANTS = ["primary", "secondary", "tertiary", "destructive", "icon"];

export default {
  name: "BaseButton",

  components: { AppIcon },

  props: {
    variant: {
      type: String,
      default: "primary",
      validator: (value) => VARIANTS.includes(value)
    },
    type: {
      type: String,
      default: "button",
      validator: (value) => ["button", "submit", "reset"].includes(value)
    },
    disabled: {
      type: Boolean,
      default: false
    },
    loading: {
      type: Boolean,
      default: false
    },
    icon: {
      type: String,
      default: null
    },
    iconPosition: {
      type: String,
      default: "leading",
      validator: (value) => ["leading", "trailing"].includes(value)
    },
    ariaLabel: {
      type: String,
      default: null
    }
  },

  computed: {
    isDisabled() {
      return this.disabled || this.loading;
    },

    isIconOnly() {
      return this.variant === "icon";
    },

    buttonClasses() {
      return [
        "base-button",
        `base-button--${this.variant}`,
        {
          "base-button--icon-only": this.isIconOnly,
          "base-button--loading": this.loading
        }
      ];
    },

    fontSize() {
      return this.isIconOnly ? 20 : 18;
    },
  }
};
</script>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  min-height: 40px;
  padding: 10px var(--space-md);
  border: 1px solid transparent;
  border-radius: var(--radius-default);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
  transition: background-color var(--motion-state-change),
    border-color var(--motion-state-change),
    color var(--motion-state-change),
    opacity var(--motion-state-change);
}

.base-button:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.base-button:disabled {
  cursor: not-allowed;
}

.base-button--primary {
  color: var(--color-on-primary);
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.base-button--primary:hover:not(:disabled) {
  background: var(--color-primary-container, #1e3a5f);
}

.base-button--secondary {
  color: var(--color-primary);
  background: var(--color-surface);
  border-color: var(--color-outline);
}

.base-button--secondary:hover:not(:disabled) {
  background: var(--color-surface-container);
}

.base-button--tertiary {
  color: var(--color-primary);
  background: transparent;
}

.base-button--tertiary:hover:not(:disabled) {
  background: var(--color-surface-container);
}

.base-button--destructive {
  color: #ffffff;
  background: var(--color-status-critical);
  border-color: var(--color-status-critical);
}

.base-button--destructive:hover:not(:disabled) {
  opacity: 0.9;
}

.base-button--icon {
  width: 36px;
  min-height: 36px;
  padding: 0;
  color: var(--color-on-surface);
  background: var(--color-surface);
  border-color: var(--color-outline-variant);
}

.base-button--icon:hover:not(:disabled) {
  background: var(--color-surface-container);
}

.base-button:disabled,
.base-button--loading {
  opacity: 0.6;
}

.base-button--icon:disabled {
  background: var(--color-surface-container);
}

.base-button--loading .app-icon {
  animation: base-button-spin 900ms linear infinite;
}

@keyframes base-button-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .base-button--loading .app-icon {
    animation: none;
  }
}
</style>
