import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import CountdownTimer from "../../../src/components/ui/CountdownTimer.vue";

describe("CountdownTimer", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("formats the remaining time and emits when complete", async () => {
    const wrapper = mount(CountdownTimer, {
      props: {
        seconds: 61,
        label: "Time remaining",
        completeText: "Expired",
        activeText: "Updates in",
        pausedText: "Paused",
        pauseLabel: "Pause timer",
        resumeLabel: "Resume timer",
        resetLabel: "Reset timer"
      }
    });

    expect(wrapper.find(".countdown-timer__value").text()).toBe("01:01");

    vi.advanceTimersByTime(1000);
    await wrapper.vm.$nextTick();
    expect(wrapper.find(".countdown-timer__value").text()).toBe("01:00");

    vi.advanceTimersByTime(60000);
    await wrapper.vm.$nextTick();
    expect(wrapper.find(".countdown-timer__value").text()).toBe("00:00");
    expect(wrapper.find(".countdown-timer__complete").text()).toBe("Expired");
    expect(wrapper.emitted("complete")).toHaveLength(1);
  });

  it("pauses, resumes and resets the countdown", async () => {
    const wrapper = mount(CountdownTimer, {
      props: {
        seconds: 30,
        label: "Time remaining",
        completeText: "Expired",
        activeText: "Updates in",
        pausedText: "Paused",
        pauseLabel: "Pause timer",
        resumeLabel: "Resume timer",
        resetLabel: "Reset timer"
      }
    });

    const buttons = () => wrapper.findAll(".base-button");

    await buttons()[0].trigger("click");
    expect(wrapper.find(".countdown-timer__status").text()).toBe("Paused");
    expect(wrapper.emitted("pause")).toHaveLength(1);

    await buttons()[0].trigger("click");
    expect(wrapper.find(".countdown-timer__status").text()).toBe("Updates in");
    expect(wrapper.emitted("resume")).toHaveLength(1);

    await buttons()[1].trigger("click");
    expect(wrapper.find(".countdown-timer__value").text()).toBe("00:30");
    expect(wrapper.emitted("reset")).toHaveLength(1);
  });
});
