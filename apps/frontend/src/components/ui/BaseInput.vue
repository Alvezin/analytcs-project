<template>
  <div :class="fieldClasses">
    <label
      v-if="label"
      class="base-input__label"
      :for="inputId"
    >
      {{ label }}
      <span v-if="required" class="base-input__required" aria-hidden="true">*</span>
    </label>

    <div class="base-input__control">
      <AppIcon
        v-if="leadingIcon"
        class="base-input__icon base-input__icon--leading"
        :name="leadingIcon"
        :size="appIconSize"
      />

      <input
        :id="inputId"
        class="base-input__element"
        :name="name || undefined"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder || undefined"
        :disabled="disabled"
        :required="required"
        :aria-invalid="Boolean(error)"
        :aria-describedby="describedBy"
        @input="$emit('update:modelValue', $event.target.value)"
        @blur="$emit('blur', $event)"
        @focus="$emit('focus', $event)"
      />

      <AppIcon
        v-if="trailingIcon"
        class="base-input__icon base-input__icon--trailing"
        :name="trailingIcon"
        :size="20"
      />
    </div>

    <p
      v-if="error"
      :id="errorId"
      class="base-input__message base-input__message--error"
      role="alert"
    >
      {{ error }}
    </p>
    <p
      v-else-if="hint"
      :id="hintId"
      class="base-input__message"
    >
      {{ hint }}
    </p>
  </div>
</template>

<script>
import AppIcon from "./AppIcon.vue";
import uniqueIdGenerator from "../../utils/UniqueIdGenerator.js";

export default {
  name: "BaseInput",

  components: { AppIcon },

  emits: ["update:modelValue", "blur", "focus"],

  props: {
    modelValue: {
      type: String,
      default: ""
    },
    id: {
      type: String,
      default: null
    },
    name: {
      type: String,
      default: null
    },
    type: {
      type: String,
      default: "text",
      validator: (value) => ["email", "number", "password", "search", "text", "url"].includes(value)
    },
    label: {
      type: String,
      default: null
    },
    placeholder: {
      type: String,
      default: null
    },
    hint: {
      type: String,
      default: null
    },
    error: {
      type: String,
      default: null
    },
    disabled: {
      type: Boolean,
      default: false
    },
    required: {
      type: Boolean,
      default: false
    },
    variant: {
      type: String,
      default: "default",
      validator: (value) => ["default", "search"].includes(value)
    },
    leadingIcon: {
      type: String,
      default: null
    },
    trailingIcon: {
      type: String,
      default: null
    }
  },

  data() {
    return {
      generatedId: uniqueIdGenerator("base-input"),
    };
  },

  computed: {
    inputId() {
      return this.id || this.generatedId;
    },

    hintId() {
      return `${this.inputId}-hint`;
    },

    errorId() {
      return `${this.inputId}-error`;
    },

    describedBy() {
      const messageId = this.error ? this.errorId : this.hint ? this.hintId : null;
      return messageId || undefined;
    },

    fieldClasses() {
      return [
        "base-input",
        `base-input--${this.variant}`,
        {
          "base-input--error": Boolean(this.error),
          "base-input--disabled": this.disabled
        }
      ];
    },

    isSearch() {
      return this.variant === "search";
    },

    appIconSize() {
      return this.isSearch ? 24 : 20;
    },
  }
};
</script>

<style scoped>
.base-input {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  width: 100%;
  max-width: 360px;
  color: var(--color-on-surface);
  font-family: var(--font-body);
}

.base-input--search {
  max-width: 480px;
  gap: var(--space-sm);
}

.base-input__label {
  color: var(--color-on-surface);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.base-input--search .base-input__label {
  font-size: 20px;
  font-weight: 500;
  line-height: 28px;
}

.base-input__required {
  color: var(--color-status-critical);
}

.base-input__control {
  display: flex;
  align-items: center;
  min-height: 36px;
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius-default);
  background: var(--color-surface);
  transition: border-color var(--motion-state-change), box-shadow var(--motion-state-change), background-color var(--motion-state-change);
}

.base-input--search .base-input__control {
  min-height: 72px;
}

.base-input__control:focus-within {
  border-color: var(--color-focus);
  box-shadow: 0 0 0 2px var(--color-focus);
}

.base-input--error .base-input__control {
  border-color: var(--color-status-critical);
}

.base-input--error .base-input__control:focus-within {
  box-shadow: 0 0 0 2px var(--color-status-critical);
}

.base-input--disabled .base-input__control {
  background: var(--color-surface-container);
  cursor: not-allowed;
}

.base-input__element {
  width: 100%;
  min-width: 0;
  padding: 8px 12px;
  border: 0;
  outline: 0;
  color: var(--color-on-surface);
  background: transparent;
  font: inherit;
  font-size: 14px;
  line-height: 20px;
}

.base-input--search .base-input__element {
  padding: 16px 12px;
  font-size: 20px;
  line-height: 28px;
}

.base-input__element::placeholder {
  color: var(--color-on-surface-variant);
  opacity: 0.45;
}

.base-input__element:disabled {
  cursor: not-allowed;
}

.base-input__icon {
  color: var(--color-on-surface-variant);
}

.base-input__icon--leading {
  margin-left: 12px;
}

.base-input__icon--trailing {
  margin-right: 12px;
}

.base-input__message {
  margin: 0;
  color: var(--color-on-surface-variant);
  font-size: 12px;
  line-height: 16px;
}

.base-input--search .base-input__message {
  font-size: 16px;
  line-height: 24px;
}

.base-input__message--error {
  color: var(--color-status-critical);
}

@media (prefers-reduced-motion: reduce) {
  .base-input__control {
    transition: none;
  }
}
</style>
