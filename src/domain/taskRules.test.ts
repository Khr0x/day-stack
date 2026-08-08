import { assertDailyCapacity, completedStatus, localDay } from './taskRules';

describe('task rules', () => {
  it('allows five tasks and rejects the sixth', () => {
    expect(() => assertDailyCapacity(4, 5)).not.toThrow();
    expect(() => assertDailyCapacity(5, 5)).toThrow('máximo de 5');
  });

  it('transitions completion state', () => {
    expect(completedStatus(true)).toBe('completed');
    expect(completedStatus(false)).toBe('today');
  });

  it('formats the local day without UTC conversion', () => {
    expect(localDay(new Date(2026, 7, 8, 23, 59))).toBe('2026-08-08');
  });
});
