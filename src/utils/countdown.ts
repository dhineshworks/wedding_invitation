import { WEDDING_INFO } from '../data/wedding';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

const TARGET_TIMESTAMP_MS = Date.parse(WEDDING_INFO.ceremonyStartIso);

/**
 * Computes the remaining time until 13 December 2026, 9:00 AM Asia/Kolkata (+05:30).
 * Uses an explicit UTC-offset timestamp so visitor local timezones never skew the result.
 */
export function getWeddingCountdown(nowMs: number = Date.now()): CountdownParts {
  const diffMs = TARGET_TIMESTAMP_MS - nowMs;

  if (diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isComplete: false,
  };
}

export function padTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}
