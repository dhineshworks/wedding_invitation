import { describe, expect, it } from 'vitest';
import { getWeddingCountdown, padTwoDigits } from './countdown';

describe('getWeddingCountdown', () => {
  it('computes exact days, hours, minutes, and seconds before Asia/Kolkata target', () => {
    // Target is 2026-12-13T09:00:00+05:30 = 2026-12-13T03:30:00Z
    const targetMs = Date.parse('2026-12-13T03:30:00Z');
    const offsetMs = ((1 * 24 + 2) * 3600 + 3 * 60 + 4) * 1000;
    const result = getWeddingCountdown(targetMs - offsetMs);

    expect(result).toEqual({
      days: 1,
      hours: 2,
      minutes: 3,
      seconds: 4,
      isComplete: false,
    });
  });

  it('marks countdown complete at the exact ceremony start time', () => {
    const targetMs = Date.parse('2026-12-13T09:00:00+05:30');
    expect(getWeddingCountdown(targetMs)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    });
  });

  it('marks countdown complete after the ceremony start time', () => {
    const afterMs = Date.parse('2026-12-13T10:00:00+05:30');
    expect(getWeddingCountdown(afterMs).isComplete).toBe(true);
  });

  it('pads single-digit numbers with a leading zero', () => {
    expect(padTwoDigits(4)).toBe('04');
    expect(padTwoDigits(13)).toBe('13');
  });
});
