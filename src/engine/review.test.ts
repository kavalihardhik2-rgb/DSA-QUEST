import { describe, expect, it } from 'vitest';
import {
  addCalendarDays,
  getDueReviews,
  getWeakestTopics,
  recordMistakeAndReview,
  toCalendarDate,
  updateDailyStreak,
} from './review.ts';

describe('retention & spaced review across midnight and timezones', () => {
  it('computes calendar dates accurately across timezones and midnight', () => {
    // 2026-03-10 23:30 UTC is 2026-03-11 05:00 in Asia/Kolkata, and 2026-03-10 19:30 in America/New_York
    const utcMoment = new Date('2026-03-10T23:30:00Z');
    expect(toCalendarDate(utcMoment, 'Asia/Kolkata')).toBe('2026-03-11');
    expect(toCalendarDate(utcMoment, 'America/New_York')).toBe('2026-03-10');

    expect(addCalendarDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addCalendarDays('2026-02-28', 1)).toBe('2026-03-01');
  });

  it('tracks daily calendar streak across midnight and resets after a missed day', () => {
    const day1 = updateDailyStreak(0, null, '2026-05-01');
    expect(day1.dailyStreak).toBe(1);

    const sameDay = updateDailyStreak(day1.dailyStreak, day1.lastStudyDate, '2026-05-01');
    expect(sameDay.dailyStreak).toBe(1);

    const nextDay = updateDailyStreak(sameDay.dailyStreak, sameDay.lastStudyDate, '2026-05-02');
    expect(nextDay.dailyStreak).toBe(2);

    const skippedDay = updateDailyStreak(nextDay.dailyStreak, nextDay.lastStudyDate, '2026-05-04');
    expect(skippedDay.dailyStreak).toBe(1);
  });

  it('schedules 1, 3, 7, 16 day intervals, resets on wrong answer, and clears mistake after 2x correct', () => {
    const wrong = recordMistakeAndReview({}, {}, 'w1-l1-q1', false, '2026-06-01', '2026-06-01T10:00:00Z');
    expect(wrong.mistakes['w1-l1-q1'].consecutiveCorrect).toBe(0);
    expect(wrong.reviews['w1-l1-q1'].nextDueDate).toBe('2026-06-02'); // +1 day
    expect(getDueReviews(wrong.reviews, '2026-06-01')).toHaveLength(0);
    expect(getDueReviews(wrong.reviews, '2026-06-02')).toHaveLength(1);

    const c1 = recordMistakeAndReview(wrong.mistakes, wrong.reviews, 'w1-l1-q1', true, '2026-06-02', '2026-06-02T10:00:00Z');
    expect(c1.masteredMistake).toBe(false);
    expect(c1.reviews['w1-l1-q1'].nextDueDate).toBe('2026-06-05'); // +3 days

    const c2 = recordMistakeAndReview(c1.mistakes, c1.reviews, 'w1-l1-q1', true, '2026-06-05', '2026-06-05T10:00:00Z');
    expect(c2.masteredMistake).toBe(true);
    expect(c2.mistakes['w1-l1-q1']).toBeUndefined();
    expect(c2.reviews['w1-l1-q1'].nextDueDate).toBe('2026-06-12'); // +7 days

    const c3 = recordMistakeAndReview(c2.mistakes, c2.reviews, 'w1-l1-q1', true, '2026-06-12', '2026-06-12T10:00:00Z');
    expect(c3.reviews['w1-l1-q1'].nextDueDate).toBe('2026-06-28'); // +16 days

    // Wrong answer resets review to +1 day
    const reset = recordMistakeAndReview(c3.mistakes, c3.reviews, 'w1-l1-q1', false, '2026-06-28', '2026-06-28T10:00:00Z');
    expect(reset.reviews['w1-l1-q1'].stage).toBe(0);
    expect(reset.reviews['w1-l1-q1'].nextDueDate).toBe('2026-06-29');
  });

  it('ranks weakest topics by lowest accuracy first', () => {
    const ranked = getWeakestTopics({
      Arrays: { attempts: 10, correct: 9 },
      Trees: { attempts: 5, correct: 1 },
      Graphs: { attempts: 4, correct: 2 },
    });
    expect(ranked.map((r) => r.topic)).toEqual(['Trees', 'Graphs', 'Arrays']);
  });
});
