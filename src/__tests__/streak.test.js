import { nextStreak, hasStudiedToday, toDateKey } from '../utils/streak';

const monday = new Date(2026, 0, 5, 10, 0, 0);
const tuesday = new Date(2026, 0, 6, 10, 0, 0);
const thursday = new Date(2026, 0, 8, 10, 0, 0);

describe('nextStreak', () => {
  it('starts at 1 on the first activity', () => {
    expect(nextStreak(undefined, monday)).toEqual({
      count: 1,
      lastStudyDate: monday.toISOString(),
    });
  });

  it('does not increment twice on the same day', () => {
    const first = nextStreak(undefined, monday);
    const laterSameDay = nextStreak(first, new Date(2026, 0, 5, 22, 30, 0));

    expect(laterSameDay.count).toBe(1);
    expect(laterSameDay.lastStudyDate).toBe(first.lastStudyDate);
  });

  it('extends the streak on the next calendar day', () => {
    const first = nextStreak(undefined, monday);
    expect(nextStreak(first, tuesday)).toEqual({
      count: 2,
      lastStudyDate: tuesday.toISOString(),
    });
  });

  it('restarts after a missed day', () => {
    const first = nextStreak(undefined, monday);
    expect(nextStreak(first, thursday)).toEqual({
      count: 1,
      lastStudyDate: thursday.toISOString(),
    });
  });

  it('restarts when the stored streak has no count', () => {
    expect(nextStreak({ count: 0, lastStudyDate: null }, monday).count).toBe(1);
  });
});

describe('hasStudiedToday', () => {
  it('is false without history', () => {
    expect(hasStudiedToday(undefined, monday)).toBe(false);
  });

  it('is true when the last study date is the same day', () => {
    expect(hasStudiedToday({ lastStudyDate: monday.toISOString() }, new Date(2026, 0, 5, 23, 0, 0))).toBe(true);
  });

  it('is false when the last study date is another day', () => {
    expect(hasStudiedToday({ lastStudyDate: monday.toISOString() }, tuesday)).toBe(false);
  });
});

describe('toDateKey', () => {
  it('formats local calendar dates', () => {
    expect(toDateKey(new Date(2026, 0, 5, 23, 59, 0))).toBe('2026-01-05');
    expect(toDateKey('2026-12-14T00:00:00')).toBe('2026-12-14');
  });
});
