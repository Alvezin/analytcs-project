<template>
  <Teleport to="body">
    <Transition name="fadeIn">
      <div v-show="modelValue" class="base-modal__backdrop" @click.self="close">
        <section
          class="base-modal"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
        >
          <header class="base-modal__header">
            <h2 :id="titleId" class="base-modal__title">{{ title }}</h2>
            <BaseButton
              variant="icon"
              icon="close"
              :aria-label="closeLabel"
              @click="close"
            />
          </header>
          <div class="base-modal__body">
            <slot />
          </div>
          <footer v-if="$slots.footer" class="base-modal__footer">
            <slot name="footer" />
          </footer>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<script>
import BaseButton from "./BaseButton.vue";
import uniqueIdGenerator from "../../utils/UniqueIdGenerator.js";

export default {
  name: "BaseModal",

  components: { BaseButton },

  emits: ["update:modelValue", "close"],

  props: {
    modelValue: { type: Boolean, default: false },
    title: { type: String, required: true },
    closeLabel: { type: String, required: true }
  },

  data() {
    return {
      titleId: uniqueIdGenerator("modal-title")
    };
  },

  methods: {
    close() {
      this.$emit("update:modelValue", false);
      this.$emit("close");
    }
  }
};
</script>

<style scoped>
.base-modal__backdrop {
  position: fixed;
  z-index: 1000;
  inset: 0;
  display: grid;
  place-items: center;
  padding: var(--space-lg);
  background: rgb(2 36 72 / 32%);
}

.base-modal {
  width: min(100%, 560px);
  max-height: calc(100vh - var(--space-xl));
  overflow: auto;
  color: var(--color-on-surface);
  background: var(--color-surface);
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius-md);
  box-shadow: 0 8px 24px rgb(26 28 30 / 18%);
}

.base-modal__header,
.base-modal__body,
.base-modal__footer {
  padding: var(--space-lg);
}

.base-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  border-bottom: 1px solid var(--color-outline-variant);
}

.base-modal__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 20px;
  line-height: 28px;
}

.base-modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-sm);
  border-top: 1px solid var(--color-outline-variant);
}

.fadeIn-enter-active,
.fadeIn-leave-active {
  transition: opacity 0.3s ease;
}

.fadeIn-enter-from,
.fadeIn-leave-to {
  opacity: 0;
}
</style>
