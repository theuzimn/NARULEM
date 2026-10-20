import {describe, it, expect} from 'vitest';
import {advanceLabClock, labFrameAt, stepLabClock, type LabClockState} from '../client/src/game/lab-clock.js';

describe('Animation Lab QA02 — Clock Logic & Cadence Stress Tests', () => {
  const defaultState: LabClockState = { elapsed: 0, frame: 0, playing: true };
  const variableDurations = [15, 250, 45, 180, 10]; // Total = 500 ms

  describe('1. Cadence Parity & Floating-Point Drift Reproduction', () => {
    it('demonstrates 60 FPS precision wrapping vs 30 FPS float drift at loop boundary', () => {
      const totalTimeMs = 5000; // Exact multiple of animation total (10 cycles of 500ms)
      const frame60Ms = 1000 / 60;
      const frame30Ms = 1000 / 30;

      // 60 FPS: 300 steps of 16.666666666666668 ms
      let state60 = { ...defaultState };
      const steps60 = Math.round(totalTimeMs / frame60Ms);
      for (let i = 0; i < steps60; i++) {
        state60 = advanceLabClock(state60, frame60Ms, 1, variableDurations, true);
      }

      // Single step advance of 5000 ms
      const singleAdvance = advanceLabClock(defaultState, totalTimeMs, 1, variableDurations, true);

      // 60 FPS wraps correctly to frame 0 (elapsed ≈ 0)
      expect(state60.frame).toBe(0);
      expect(state60.frame).toBe(singleAdvance.frame);
      expect(state60.elapsed).toBeCloseTo(singleAdvance.elapsed, 5);

      // 30 FPS: 150 steps of 33.333333333333336 ms
      let state30 = { ...defaultState };
      const steps30 = Math.round(totalTimeMs / frame30Ms);
      for (let i = 0; i < steps30; i++) {
        state30 = advanceLabClock(state30, frame30Ms, 1, variableDurations, true);
      }

      // BUG REPRODUCTION: Accumulated float drift yields elapsed = 499.9999999999989 ms.
      // Because 499.9999999999989 < 500, loop modulo (elapsed % 500) does NOT wrap to 0.
      // Consequently, state30 remains at frame 4 instead of wrapping to frame 0.
      expect(state30.elapsed).toBeCloseTo(500, 10);
      expect(state30.elapsed).toBeLessThan(500);
      expect(state30.frame).toBe(4); // Demonstrates Sol BLOCKER: Frame 4 instead of Frame 0
    });
  });

  describe('2. Multi-Loop Overflow & Wrap-around Boundaries', () => {
    it('advances correctly across 1, 10, and 100 full loop cycles in a single step', () => {
      const singleCycle = 500;
      const multiLoop1 = advanceLabClock(defaultState, singleCycle * 1 + 120, 1, variableDurations, true);
      const multiLoop10 = advanceLabClock(defaultState, singleCycle * 10 + 120, 1, variableDurations, true);
      const multiLoop100 = advanceLabClock(defaultState, singleCycle * 100 + 120, 1, variableDurations, true);

      expect(multiLoop1.elapsed).toBeCloseTo(120, 8);
      expect(multiLoop10.elapsed).toBeCloseTo(120, 8);
      expect(multiLoop100.elapsed).toBeCloseTo(120, 8);

      expect(multiLoop1.frame).toBe(1); // 15..265 ms
      expect(multiLoop10.frame).toBe(1);
      expect(multiLoop100.frame).toBe(1);
    });

    it('handles starting near the end of a loop cycle and crossing boundary', () => {
      const startNearEnd: LabClockState = { elapsed: 495, frame: 4, playing: true };
      const advanced = advanceLabClock(startNearEnd, 20, 1, variableDurations, true);

      // 495 + 20 = 515. 515 % 500 = 15 ms -> frame 1 (since frame 0 is 0..15)
      expect(advanced.elapsed).toBe(15);
      expect(advanced.frame).toBe(1);
      expect(advanced.playing).toBe(true);
    });
  });

  describe('3. One-Shot Completion & State Freeze', () => {
    it('reaches exact total duration and holds final frame with playing=false', () => {
      const completed = advanceLabClock(defaultState, 500, 1, variableDurations, false);
      expect(completed.elapsed).toBe(500);
      expect(completed.frame).toBe(4);
      expect(completed.playing).toBe(false);
    });

    it('clamps elapsed time to total duration when delta exceeds end in a single step', () => {
      const overshot = advanceLabClock(defaultState, 999999, 1, variableDurations, false);
      expect(overshot.elapsed).toBe(500);
      expect(overshot.frame).toBe(4);
      expect(overshot.playing).toBe(false);
    });

    it('remains unchanged on subsequent advance calls once stopped (playing=false)', () => {
      const stopped: LabClockState = { elapsed: 500, frame: 4, playing: false };
      const next1 = advanceLabClock(stopped, 100, 1, variableDurations, false);
      const next2 = advanceLabClock(next1, 500, 2, variableDurations, true);

      expect(next1).toEqual(stopped);
      expect(next2).toEqual(stopped);
    });
  });

  describe('4. Idempotency (Delta=0, Speed=0, Paused State)', () => {
    it('returns equivalent state when deltaMs = 0', () => {
      const start: LabClockState = { elapsed: 150, frame: 1, playing: true };
      const result = advanceLabClock(start, 0, 1, variableDurations, true);
      expect(result).toEqual(start);
    });

    it('leaves elapsed time untouched when speed = 0', () => {
      const start: LabClockState = { elapsed: 200, frame: 1, playing: true };
      const result = advanceLabClock(start, 500, 0, variableDurations, true);
      expect(result).toEqual(start);
    });

    it('returns unmodified copy when playing = false regardless of delta or speed', () => {
      const paused: LabClockState = { elapsed: 75, frame: 1, playing: false };
      const result = advanceLabClock(paused, 1000, 2, variableDurations, true);
      expect(result).toEqual(paused);
    });
  });

  describe('5. Manual Stepping (stepLabClock)', () => {
    it('snaps elapsed time to exact frame start when stepping', () => {
      // Current frame 1 is 15ms..265ms. Mid-frame state elapsed = 100.
      const midFrame: LabClockState = { elapsed: 100, frame: 1, playing: true };

      const stepNext = stepLabClock(midFrame, 1, variableDurations, true);
      expect(stepNext).toEqual({ elapsed: 265, frame: 2, playing: false }); // 15 + 250 = 265

      const stepPrev = stepLabClock(midFrame, -1, variableDurations, true);
      expect(stepPrev).toEqual({ elapsed: 0, frame: 0, playing: false });
    });

    it('wraps looping previews when stepping beyond ends', () => {
      const lastFrame: LabClockState = { elapsed: 480, frame: 4, playing: true };
      const stepForward = stepLabClock(lastFrame, 1, variableDurations, true);
      expect(stepForward).toEqual({ elapsed: 0, frame: 0, playing: false });

      const firstFrame: LabClockState = { elapsed: 0, frame: 0, playing: true };
      const stepBackward = stepLabClock(firstFrame, -1, variableDurations, true);
      expect(stepBackward).toEqual({ elapsed: 490, frame: 4, playing: false }); // 15+250+45+180 = 490
    });

    it('clamps non-looping previews when stepping beyond ends', () => {
      const lastFrame: LabClockState = { elapsed: 480, frame: 4, playing: true };
      const stepForward = stepLabClock(lastFrame, 1, variableDurations, false);
      expect(stepForward).toEqual({ elapsed: 490, frame: 4, playing: false });

      const firstFrame: LabClockState = { elapsed: 0, frame: 0, playing: true };
      const stepBackward = stepLabClock(firstFrame, -1, variableDurations, false);
      expect(stepBackward).toEqual({ elapsed: 0, frame: 0, playing: false });
    });

    it('handles out-of-bounds or fractional state.frame gracefully', () => {
      const corruptedState: LabClockState = { elapsed: 999, frame: 99, playing: true };
      const step = stepLabClock(corruptedState, -1, variableDurations, false);
      // frame count is 5 (0..4). 99 clamped to 4. 4 - 1 = 3. elapsed for frame 3 = 15+250+45 = 310.
      expect(step).toEqual({ elapsed: 310, frame: 3, playing: false });
    });
  });

  describe('6. Variable Durations & Transition Boundaries', () => {
    it('identifies exact transition boundaries for labFrameAt', () => {
      // variableDurations = [15, 250, 45, 180, 10]
      // frame 0: 0..15 (0 <= t < 15)
      // frame 1: 15..265 (15 <= t < 265)
      // frame 2: 265..310 (265 <= t < 310)
      // frame 3: 310..490 (310 <= t < 490)
      // frame 4: 490..500 (490 <= t <= 500+)
      expect(labFrameAt(0, variableDurations)).toBe(0);
      expect(labFrameAt(14.999, variableDurations)).toBe(0);
      expect(labFrameAt(15, variableDurations)).toBe(1);
      expect(labFrameAt(264.999, variableDurations)).toBe(1);
      expect(labFrameAt(265, variableDurations)).toBe(2);
      expect(labFrameAt(309.999, variableDurations)).toBe(2);
      expect(labFrameAt(310, variableDurations)).toBe(3);
      expect(labFrameAt(489.999, variableDurations)).toBe(3);
      expect(labFrameAt(490, variableDurations)).toBe(4);
      expect(labFrameAt(500, variableDurations)).toBe(4);
      expect(labFrameAt(999, variableDurations)).toBe(4);
    });
  });

  describe('7. Malformed Inputs & Edge Case Safety', () => {
    it('sanitizes negative, NaN, or Infinity deltas, speeds, and starting elapsed times', () => {
      const result1 = advanceLabClock({ elapsed: -100, frame: 0, playing: true }, 100, 1, variableDurations, true);
      // starting elapsed = max(0, -100) = 0 -> 0 + 100 = 100
      expect(result1.elapsed).toBe(100);

      const result2 = advanceLabClock(defaultState, -50, 1, variableDurations, true);
      // delta = max(0, -50) = 0
      expect(result2.elapsed).toBe(0);

      const result3 = advanceLabClock(defaultState, NaN, 1, variableDurations, true);
      expect(result3.elapsed).toBe(0);

      const result4 = advanceLabClock(defaultState, 100, -2, variableDurations, true);
      // speed = max(0, -2) = 0
      expect(result4.elapsed).toBe(0);

      const result5 = advanceLabClock(defaultState, 100, NaN, variableDurations, true);
      expect(result5.elapsed).toBe(0);

      const result6 = advanceLabClock(defaultState, 100, Infinity, variableDurations, true);
      expect(result6.elapsed).toBe(0);
    });

    it('throws validation error for empty or non-positive frame durations', () => {
      expect(() => labFrameAt(10, [])).toThrow('Animation Lab requires positive finite frame durations.');
      expect(() => advanceLabClock(defaultState, 10, 1, [100, -5, 100], true)).toThrow();
      expect(() => advanceLabClock(defaultState, 10, 1, [100, 0, 100], true)).toThrow();
      expect(() => advanceLabClock(defaultState, 10, 1, [100, NaN, 100], true)).toThrow();
    });
  });
});
