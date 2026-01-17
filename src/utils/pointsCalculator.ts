/**
 * Calculates daily points based on the current day of the season
 * Seasons:
 * - Spring: March 1 - May 31
 * - Summer: June 1 - August 31
 * - Fall: September 1 - November 30
 * - Winter: December 1 - February 28/29
 */

interface SeasonInfo {
  season: 'spring' | 'summer' | 'fall' | 'winter';
  dayOfSeason: number;
}

const getSeasonInfo = (date: Date): SeasonInfo => {
  const month = date.getMonth() + 1; // 1-12

  if (month === 3 || (month === 4 || month === 5)) {
    // Spring: March 1 - May 31
    const startDate = new Date(date.getFullYear(), 2, 1); // March 1
    const diffTime = date.getTime() - startDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return { season: 'spring', dayOfSeason: diffDays };
  } else if (month === 6 || (month === 7 || month === 8)) {
    // Summer: June 1 - August 31
    const startDate = new Date(date.getFullYear(), 5, 1); // June 1
    const diffTime = date.getTime() - startDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return { season: 'summer', dayOfSeason: diffDays };
  } else if (month === 9 || (month === 10 || month === 11)) {
    // Fall: September 1 - November 30
    const startDate = new Date(date.getFullYear(), 8, 1); // September 1
    const diffTime = date.getTime() - startDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return { season: 'fall', dayOfSeason: diffDays };
  } else {
    // Winter: December 1 - February 28/29
    let startDate: Date;
    if (month === 12) {
      startDate = new Date(date.getFullYear(), 11, 1); // December 1
    } else {
      // January or February - winter started in previous year
      startDate = new Date(date.getFullYear() - 1, 11, 1); // December 1 of previous year
    }
    const diffTime = date.getTime() - startDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return { season: 'winter', dayOfSeason: diffDays };
  }
};

const calculatePointsForDay = (dayOfSeason: number, cache: Map<number, number>): number => {
  if (cache.has(dayOfSeason)) {
    return cache.get(dayOfSeason)!;
  }

  let points: number;

  if (dayOfSeason === 1) {
    points = 2;
  } else if (dayOfSeason === 2) {
    points = 3;
  } else {
    // points(today) = points(day-2) * 100% + points(day-1) * 60%
    const pointsDay2 = calculatePointsForDay(dayOfSeason - 2, cache);
    const pointsDay1 = calculatePointsForDay(dayOfSeason - 1, cache);
    points = pointsDay2 * 1.0 + pointsDay1 * 0.6;
  }

  cache.set(dayOfSeason, points);
  return points;
};

export const getDailyPoints = (date: Date = new Date()): number => {
  const seasonInfo = getSeasonInfo(date);
  const cache = new Map<number, number>();
  const points = calculatePointsForDay(seasonInfo.dayOfSeason, cache);
  return Math.round(points);
};

export const formatPoints = (points: number): string => {
  if (points >= 1000) {
    return `${Math.round(points / 1000)}K`;
  }
  return points.toString();
};
