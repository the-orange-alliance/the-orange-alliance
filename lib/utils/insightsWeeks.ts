import { MIN_INSIGHTS_WEEK_MATCHES, MIN_INSIGHTS_WEEK_SHARE } from '../../constants';

/* Weeks to draw: at least MIN_INSIGHTS_WEEK_SHARE of the largest match_count among the given weeks
   and at least MIN_INSIGHTS_WEEK_MATCHES. A week without a count stays (keys stored before weekly buckets). */
const filterWeeksByMatchCount = <T extends { matchCount?: number }>(weeks: readonly T[]): T[] => {
  const counts = weeks.map(w => w.matchCount).filter((c): c is number => c !== undefined);
  const cut = Math.max(MIN_INSIGHTS_WEEK_MATCHES, MIN_INSIGHTS_WEEK_SHARE * Math.max(0, ...counts));
  return weeks.filter(w => w.matchCount === undefined || w.matchCount >= cut);
};

export { filterWeeksByMatchCount };
