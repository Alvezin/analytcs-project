<template>
  <BaseCard :aria-label="title">
    <template #header>
      <h3 class="action-card__title">{{ title }}</h3>
      <p v-if="meta" class="action-card__meta">{{ meta }}</p>
    </template>

    <p class="action-card__description">{{ description }}</p>

    <template #footer>
      <div class="action-card__actions">
        <slot name="actions" />
      </div>
    </template>
  </BaseCard>
</template>

<script>
import BaseCard from "./BaseCard.vue";

export default {
  name: "ActionCard",

  components: { BaseCard },

  props: {
    title: { type: String, required: true },
    meta: { type: String, default: null },
    description: { type: String, required: true }
  }
};
</script>

<style scoped>
.action-card__title,
.action-card__meta,
.action-card__description {
  margin: 0;
}

.action-card__title {
  font-size: 18px;
  line-height: 24px;
}

.action-card__meta {
  margin-top: var(--space-xs);
  color: var(--color-on-surface-variant);
  font-size: 14px;
  line-height: 20px;
}

.action-card__description {
  font-size: 16px;
  line-height: 24px;
}

.action-card__actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-md);
}
</style>
