const DAY_MS = 24 * 60 * 60 * 1000;

/** Local calendar day key, e.g. "2026-12-14". */
export function toDateKey(date) {
  const d = new Date(date);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

function daysBetween(laterKey, earlierKey) {
  const [laterY, laterM, laterD] = laterKey.split('-').map(Number);
  const [earlierY, earlierM, earlierD] = earlierKey.split('-').map(Number);
  const later = Date.UTC(laterY, laterM - 1, laterD);
  const earlier = Date.UTC(earlierY, earlierM - 1, earlierD);
  return Math.round((later - earlier) / DAY_MS);
}

/**
 * Returns the streak after studying at `now`.
 * Same day keeps the count, the next day extends it, a longer gap restarts it.
 */
export function nextStreak(current, now = new Date()) {
  const streak = { count: 0, lastStudyDate: null, ...(current || {}) };

  if (!streak.lastStudyDate) {
    return { count: 1, lastStudyDate: new Date(now).toISOString() };
  }

  const diff = daysBetween(toDateKey(now), toDateKey(streak.lastStudyDate));

  // Same day (or clock skew) — nothing changes.
  if (diff <= 0) {
    return { count: Math.max(streak.count, 1), lastStudyDate: streak.lastStudyDate };
  }

  if (diff === 1) {
    return { count: streak.count + 1, lastStudyDate: new Date(now).toISOString() };
  }

  return { count: 1, lastStudyDate: new Date(now).toISOString() };
}

/** True when the user already studied on the calendar day of `now`. */
export function hasStudiedToday(current, now = new Date()) {
  if (!current?.lastStudyDate) return false;
  return toDateKey(current.lastStudyDate) === toDateKey(now);
}
