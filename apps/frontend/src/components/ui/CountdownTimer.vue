<template>
  <div
    class="countdown-timer"
    :class="`countdown-timer--${status}`"
    role="timer"
    :aria-label="label"
  >
    <span class="countdown-timer__status-dot" aria-hidden="true" />
    <span class="countdown-timer__status">{{ statusText }}</span>
    <span class="countdown-timer__value">{{ formattedTime }}</span>
    <span class="countdown-timer__divider" aria-hidden="true" />
    <BaseButton
      v-if="!complete"
      variant="icon"
      :icon="status === 'active' ? 'pause' : 'play'"
      :aria-label="status === 'active' ? pauseLabel : resumeLabel"
      @click="toggleStatus"
    />
    <BaseButton
      variant="icon"
      icon="reset"
      :aria-label="resetLabel"
      @click="resetTimer"
    />
    <span v-if="complete" class="countdown-timer__complete">{{ completeText }}</span>
  </div>
</template>

<script>
import BaseButton from "./BaseButton.vue";

export default {
  name: "CountdownTimer",

  components: { BaseButton },

  emits: ["complete", "pause", "resume", "reset"],

  props: {
    seconds: { type: Number, required: true, validator: (value) => value >= 0 },
    label: { type: String, required: true },
    completeText: { type: String, required: true },
    activeText: { type: String, required: true },
    pausedText: { type: String, required: true },
    pauseLabel: { type: String, required: true },
    resumeLabel: { type: String, required: true },
    resetLabel: { type: String, required: true },
    initialStatus: {
      type: String,
      default: "active",
      validator: (value) => ["active", "paused"].includes(value)
    }
  },

  data() {
    return {
      remainingSeconds: this.seconds,
      intervalId: null,
      complete: this.seconds === 0,
      status: this.initialStatus
    };
  },

  computed: {
    formattedTime() {
      const minutes = Math.floor(this.remainingSeconds / 60).toString().padStart(2, "0");
      const seconds = (this.remainingSeconds % 60).toString().padStart(2, "0");
      return `${minutes}:${seconds}`;
    },

    statusText() {
      return this.status === "active" ? this.activeText : this.pausedText;
    }
  },

  watch: {
    seconds(value) {
      this.remainingSeconds = value;
      this.complete = value === 0;
      this.status = this.initialStatus;
      this.startTimer();
    }
  },

  mounted() {
    this.startTimer();
  },

  beforeUnmount() {
    this.stopTimer();
  },

  methods: {
    startTimer() {
      this.stopTimer();
      if (this.remainingSeconds === 0 || this.status !== "active") return;

      this.intervalId = window.setInterval(() => {
        if (this.remainingSeconds <= 1) {
          this.remainingSeconds = 0;
          this.complete = true;
          this.status = "paused";
          this.stopTimer();
          this.$emit("complete");
          return;
        }
        this.remainingSeconds -= 1;
      }, 1000);
    },

    toggleStatus() {
      this.status = this.status === "active" ? "paused" : "active";
      this.startTimer();
      this.$emit(this.status === "active" ? "resume" : "pause");
    },

    resetTimer() {
      this.remainingSeconds = this.seconds;
      this.complete = this.remainingSeconds === 0;
      this.status = this.initialStatus;
      this.startTimer();
      this.$emit("reset");
    },

    stopTimer() {
      if (this.intervalId) {
        window.clearInterval(this.intervalId);
        this.intervalId = null;
      }
    }
  }
};
</script>

<style scoped>
.countdown-timer {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  min-height: 48px;
  padding: var(--space-xs) var(--space-sm);
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius-default);
  background: var(--color-surface);
  color: var(--color-on-surface);
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
}

.countdown-timer__status-dot {
  width: 10px;
  height: 10px;
  flex: 0 0 10px;
  border-radius: var(--radius-full);
  background: var(--color-status-delayed);
}

.countdown-timer--active .countdown-timer__status-dot {
  background: var(--color-status-on-time);
}

.countdown-timer__status {
  font-family: var(--font-body);
  font-weight: 500;
}

.countdown-timer__value {
  letter-spacing: 0.04em;
}

.countdown-timer__divider {
  width: 1px;
  height: 28px;
  margin: 0 var(--space-xs);
  background: var(--color-outline-variant);
}

.countdown-timer .base-button--icon {
  width: 36px;
  min-height: 36px;
}

.countdown-timer__complete {
  color: var(--color-status-critical);
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 500;
}
</style>
