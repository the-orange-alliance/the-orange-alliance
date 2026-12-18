import { Insights } from '@the-orange-alliance/api/lib/cjs/models';
import TOAProvider from '@/providers/toa-provider';
import { undefinedToNull } from '@/lib/utils/common';
import { getInsightsType } from '@the-orange-alliance/api/lib/cjs/models/game-specifics/InsightsData';
import { CURRENT_SEASON } from '@/constants';
import { filterWeeksByMatchCount } from '@/lib/utils/insightsWeeks';

/* Seasons without single-team matches in the API */
const LEGACY_SEASONS = ['1617', '1718', '1819', '1920'];

/* An insights week with the matches it holds, which the API client model does not carry */
type WeekInsights = Insights & { matchCount?: number };

/* The week as the page props carry it: the model JSON plus match_count */
type RawWeekInsights = Record<string, unknown>;

interface IRawInsightsProps {
  qualsSingleTeam: { [key: string]: RawWeekInsights };
  qualsMultiTeam: { [key: string]: RawWeekInsights };
  elimsMultiTeam: { [key: string]: RawWeekInsights };
  combo: { [key: string]: RawWeekInsights };
  seasonKey: string;
  /** True when the API failed or has no insights for the season and region */
  unavailable: boolean;
}

interface IInsightsProps {
  qualsSingleTeam: { [key: string]: WeekInsights };
  qualsMultiTeam: { [key: string]: WeekInsights };
  elimsMultiTeam: { [key: string]: WeekInsights };
  combo: { [key: string]: WeekInsights };
  seasonKey: string;
  unavailable: boolean;
}

const parseGroup = (
  seasonKey: string,
  raw: { [key: string]: RawWeekInsights }
): { [key: string]: WeekInsights } => {
  const group = {} as { [key: string]: WeekInsights };
  for (const key in raw) {
    const insights: WeekInsights = getInsightsType(seasonKey).fromJSON(raw[key]);
    if (typeof raw[key].match_count === 'number') insights.matchCount = raw[key].match_count;
    group[key] = insights;
  }
  return group;
};

const parseInsightsProps = (props: IRawInsightsProps): IInsightsProps => ({
  qualsSingleTeam: parseGroup(props.seasonKey, props.qualsSingleTeam),
  qualsMultiTeam: parseGroup(props.seasonKey, props.qualsMultiTeam),
  elimsMultiTeam: parseGroup(props.seasonKey, props.elimsMultiTeam),
  combo: parseGroup(props.seasonKey, props.combo),
  seasonKey: props.seasonKey,
  unavailable: props.unavailable
});

/* Weeks of one series that are too small next to its busiest week are not drawn: see filterWeeksByMatchCount */
const dropSmallWeeks = (insights: {
  [key: string]: WeekInsights;
}): { [key: string]: WeekInsights } => {
  const kept = new Set(filterWeeksByMatchCount(Object.values(insights)));
  return Object.fromEntries(Object.entries(insights).filter(([, week]) => kept.has(week)));
};

type SeasonInsightsQuery = {
  region_key?: string;
  type: 'elims' | 'quals';
  single_team: 'included' | 'excluded' | 'only';
};

/* The API client's fetch, which the typed client does not expose */
type FetchingApi = { fetch(path: string, query?: object): Promise<string> };

/* Like the client's getSeasonInsights, but keeps match_count of each week */
const getSeasonInsights = async (
  seasonKey: string,
  query: SeasonInsightsQuery
): Promise<{ [key: string]: WeekInsights }> => {
  const api = TOAProvider.getAPI() as unknown as FetchingApi;
  const body = JSON.parse(await api.fetch(`/insights/${seasonKey}`, query));
  const data = {} as { [key: string]: WeekInsights };
  for (const [key, value] of Object.entries<RawWeekInsights>(body)) {
    const insights: WeekInsights = getInsightsType(seasonKey).fromJSON(value);
    if (typeof value?.match_count === 'number') insights.matchCount = value.match_count;
    data[key] = insights;
  }
  return data;
};

/* Model JSON for the page props. Older stored insights have no count: omit it, undefined cannot be serialized. */
const toRaw = (insights: WeekInsights): RawWeekInsights => ({
  ...(undefinedToNull(insights.toJSON()) as object),
  ...(insights.matchCount === undefined ? {} : { match_count: insights.matchCount })
});

/* The API client turns an error body into entries instead of throwing: reject any entry that is not insights */
const assertInsights = (data: { [key: string]: WeekInsights }, what: string) => {
  for (const key in data) {
    if (typeof data[key]?.averageMatchScore !== 'number') {
      throw new Error(`unexpected response for ${what}: entry '${key}' is not insights`);
    }
  }
};

const fetchInsightsData = async (
  seasonKey: string | string[] | undefined,
  regionKey: string | string[] | undefined
): Promise<Omit<IRawInsightsProps, 'unavailable'>> => {
  if (!seasonKey) seasonKey = CURRENT_SEASON;
  if (seasonKey && Array.isArray(seasonKey)) seasonKey = seasonKey[0];
  if (!regionKey || regionKey === 'all') regionKey = undefined;
  if (regionKey && Array.isArray(regionKey)) regionKey = regionKey[0];

  const optionalProps = regionKey && regionKey.length > 0 ? { region_key: regionKey } : {};

  /* Seasons where single-team matches are a thing */
  if (seasonKey === '2021' || seasonKey === '2122' || seasonKey === '2223') {
    const data = await Promise.all([
      getSeasonInsights(seasonKey, {
        ...optionalProps,
        type: 'elims',
        single_team: 'excluded'
      }),
      getSeasonInsights(seasonKey, {
        ...optionalProps,
        type: 'quals',
        single_team: 'included'
      }),
      getSeasonInsights(seasonKey, {
        ...optionalProps,
        type: 'quals',
        single_team: 'only'
      }),
      getSeasonInsights(seasonKey, {
        ...optionalProps,
        type: 'quals',
        single_team: 'excluded'
      })
    ]);

    data.forEach(group => assertInsights(group, `season ${seasonKey}`));

    const qualsSingleTeam = {} as { [key: string]: any };
    const qualsMultiTeam = {} as { [key: string]: any };
    const elimsMultiTeam = {} as { [key: string]: any };
    const combo = {} as { [key: string]: any };

    for (const key in data[0]) {
      data[0][key].highScoreMatch = null;
      elimsMultiTeam[key] = toRaw(data[0][key]);
    }

    for (const key in data[1]) {
      data[1][key].highScoreMatch = null;
      combo[key] = toRaw(data[1][key]);
    }

    for (const key in data[2]) {
      data[2][key].highScoreMatch = null;
      qualsSingleTeam[key] = toRaw(data[2][key]);
    }

    for (const key in data[3]) {
      data[3][key].highScoreMatch = null;
      qualsMultiTeam[key] = toRaw(data[3][key]);
    }

    return {
      qualsSingleTeam,
      qualsMultiTeam,
      elimsMultiTeam,
      combo,
      seasonKey
    };

    /* Seasons where single-team matches are NOT a thing */
  } else {
    // The API has no single-team variants before 2021: only 'included' is valid there
    const singleTeam = LEGACY_SEASONS.includes(seasonKey) ? 'included' : 'excluded';
    const data = await Promise.all([
      getSeasonInsights(seasonKey, {
        ...optionalProps,
        type: 'elims',
        single_team: singleTeam
      }),
      getSeasonInsights(seasonKey, {
        ...optionalProps,
        type: 'quals',
        single_team: singleTeam
      })
    ]);

    data.forEach(group => assertInsights(group, `season ${seasonKey}`));

    const qualsMultiTeam = {} as { [key: string]: any };
    const elimsMultiTeam = {} as { [key: string]: any };

    for (const key in data[0]) {
      data[0][key].highScoreMatch = null;
      elimsMultiTeam[key] = toRaw(data[0][key]);
    }

    for (const key in data[1]) {
      data[1][key].highScoreMatch = null;
      qualsMultiTeam[key] = toRaw(data[1][key]);
    }

    return {
      qualsSingleTeam: {},
      qualsMultiTeam,
      elimsMultiTeam,
      combo: {},
      seasonKey
    };
  }
};

/**
 * Fetches insights for the page. A failed request or a season and region without data
 * gives empty maps and unavailable: true, so the page still renders with its filters.
 */
const getInsightsData = async (
  seasonKey: string | string[] | undefined,
  regionKey: string | string[] | undefined
): Promise<IRawInsightsProps> => {
  const key = (Array.isArray(seasonKey) ? seasonKey[0] : seasonKey) || CURRENT_SEASON;
  try {
    const data = await fetchInsightsData(seasonKey, regionKey);
    const unavailable = [
      data.qualsMultiTeam,
      data.elimsMultiTeam,
      data.qualsSingleTeam,
      data.combo
    ].every(group => Object.keys(group).length === 0);
    if (unavailable) {
      console.error('[insights] no data for season', key, 'region', regionKey ?? 'all');
    }
    return { ...data, unavailable };
  } catch (reason) {
    console.error(
      '[insights] request failed for season',
      key,
      'region',
      regionKey ?? 'all',
      reason
    );
    return {
      qualsSingleTeam: {},
      qualsMultiTeam: {},
      elimsMultiTeam: {},
      combo: {},
      seasonKey: key,
      unavailable: true
    };
  }
};

export { parseInsightsProps, getInsightsData, dropSmallWeeks };
export type { IInsightsProps, IRawInsightsProps, WeekInsights };
