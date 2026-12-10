<template>
  <span
    class="material-symbols-outlined app-icon"
    :style="iconStyle"
    :aria-hidden="label ? undefined : 'true'"
    :aria-label="label || undefined"
    :role="label ? 'img' : undefined"
  >
    {{ materialName }}
  </span>
</template>

<script>
import { resolveIconName } from "./icons/icon-registry.js";

export default {
  name: "AppIcon",

  props: {
    name: {
      type: String,
      required: true
    },
    size: {
      type: [Number, String],
      default: 24
    },
    label: {
      type: String,
      default: null
    },
    filled: {
      type: Boolean,
      default: false
    }
  },

  computed: {
    materialName() {
      return resolveIconName(this.name);
    },

    iconStyle() {
      return {
        fontSize: `${this.size}px`,
        "font-variation-settings": `'FILL' ${this.filled ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' ${this.size}`
      };
    }
  }
};
</script>

<style scoped>
.app-icon {
  display: inline-block;
  flex: 0 0 auto;
  line-height: 1;
  user-select: none;
}
</style>
