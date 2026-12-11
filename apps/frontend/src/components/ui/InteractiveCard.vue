<template>
  <BaseCard
    variant="interactive"
    :aria-label="title"
    @click="$emit('click', $event)"
  >
    <template #header>
      <div class="interactive-card__heading">
        <h3 class="interactive-card__title">{{ title }}</h3>
        <AppIcon v-if="icon" :name="icon" :size="20" />
      </div>
    </template>

    <p class="interactive-card__description">{{ description }}</p>
  </BaseCard>
</template>

<script>
import AppIcon from "./AppIcon.vue";
import BaseCard from "./BaseCard.vue";

export default {
  name: "InteractiveCard",

  components: { AppIcon, BaseCard },

  emits: ["click"],

  props: {
    title: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, default: null }
  }
};
</script>

<style scoped>
.interactive-card__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
}

.interactive-card__title,
.interactive-card__description {
  margin: 0;
}

.interactive-card__title {
  font-size: 18px;
  line-height: 24px;
}

.interactive-card__description {
  font-size: 16px;
  line-height: 24px;
}
</style>
