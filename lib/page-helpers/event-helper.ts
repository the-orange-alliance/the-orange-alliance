import { useMemo } from 'react';
import {
  Event,
  Ranking,
  Match,
  Alliance,
  AwardRecipient,
  EventParticipant,
  EventLiveStream
} from '@the-orange-alliance/api/lib/cjs/models';
import { getInsightsType } from '@the-orange-alliance/api/lib/cjs/models/game-specifics/InsightsData';
import TOAProvider from '@/providers/toa-provider';
import { undefinedToNull } from '@/lib/utils/common';
import { RawEventRow, RawFetch } from '@/lib/utils/event';

export interface IRawEventProps {
  event: any;
  teams: any;
  rankings: any;
  matches: any;
  alliances: any;
  awards: any;
  insights: any;
  divisions: any[];
  streams: any;
  ogImage?: string;
  // Event's ranking_mode; the API package's Event model drops it.
  rankingMode?: string | null;
}

export interface IEventProps {
  event: Event;
  streams: EventLiveStream[];
  ogImage?: string;
  divisions: Event[];
  rankingMode: string | null;
}

export const parseEventProps = (props: IRawEventProps): IEventProps => {
  const event = new Event().fromJSON(props.event);
  // A participant whose team is missing from the teams collection comes back with
  // team: null, and EventParticipant.fromJSON does not guard it. One such row used
  // to take down the whole page, so drop it and show the rest of the event.
  event.teams = props.teams
    .filter((t: any) => t && t.team)
    .map((t: any) => new EventParticipant().fromJSON(t));
  event.rankings = props.rankings.map((r: any) => new Ranking().fromJSON(r));
  event.matches = props.matches.map((m: any) => new Match().fromJSON(m));
  event.alliances = props.alliances.map((a: any) => new Alliance().fromJSON(a));
  event.awards = props.awards.map((a: any) => new AwardRecipient().fromJSON(a));
  event.insights = props.insights.map((i: any) =>
    i ? getInsightsType(event.seasonKey).fromJSON(i) : null
  );

  const divisions = props.divisions.map((e: any) => new Event().fromJSON(e));

  const streams = props.streams.map((s: any) => new EventLiveStream().fromJSON(s));
  return {
    event,
    streams,
    divisions,
    ogImage: props.ogImage,
    rankingMode: props.rankingMode ?? null
  };
};

export const useEventData = (props: IRawEventProps): IEventProps =>
  useMemo(() => parseEventProps(props), [props]);

const rawFetch = async (url: string): Promise<RawEventRow[]> => {
  const text = await (TOAProvider.getAPI() as unknown as RawFetch).fetch(url);
  const rows: RawEventRow[] = JSON.parse(text);
  return Array.isArray(rows) ? rows : [];
};

// The Event model drops ranking_mode, so read it from the raw row.
const fetchRankingMode = (eventKey: string): Promise<string | null> =>
  rawFetch(`/event/${eventKey}`)
    .then(rows => rows[0]?.ranking_mode ?? null)
    .catch(err => {
      console.error('[event-helper] ranking_mode fetch failed:', err);
      return null;
    });

// The whole division group in one request: parent first, then divisions. A normal event returns itself.
const fetchDivisions = (eventKey: string): Promise<Event[]> =>
  rawFetch(`/event/${eventKey}/divisions`)
    .then(rows => (rows.length > 1 ? rows.map(row => new Event().fromJSON(row)) : []))
    .catch(err => {
      console.error('[event-helper] divisions fetch failed:', err);
      return [];
    });

export const fetchEventData = async (eventKey: string): Promise<IRawEventProps> => {
  const data = await Promise.all([
    TOAProvider.getAPI().getEvent(eventKey),
    TOAProvider.getAPI().getEventTeams(eventKey),
    TOAProvider.getAPI().getEventRankings(eventKey),
    TOAProvider.getAPI().getEventMatches(eventKey),
    TOAProvider.getAPI().getEventAlliances(eventKey),
    TOAProvider.getAPI().getEventAwards(eventKey),
    // Insights are a nice-to-have. The API computes them with self-calls that fail
    // for any event that has match details, and a rejection here used to 404 the
    // entire event page. Degrade to no insights instead.
    TOAProvider.getAPI()
      .getEventInsights(eventKey, 'quals')
      .catch(() => [] as any[]),
    TOAProvider.getAPI()
      .getEventInsights(eventKey, 'elims')
      .catch(() => [] as any[]),
    TOAProvider.getAPI().getEventStreams(eventKey),
    fetchRankingMode(eventKey),
    fetchDivisions(eventKey)
  ]);

  const event = data[0];
  const teams = data[1].sort((a, b) => parseInt(a.teamKey) - parseInt(b.teamKey));
  const rankings = data[2];
  const matches = data[3];
  const alliances = data[4];
  const awards = data[5];
  const insights = [data[6][0], data[7][0]];
  const streams = data[8];

  const divisions = data[10];

  const newInsights = [];
  for (const i of insights) {
    if (i) {
      const highScoreMatch = i.highScoreMatch;
      const insight = undefinedToNull(i.toJSON()) as any;
      if (highScoreMatch) insight.high_score_match = undefinedToNull(highScoreMatch.toJSON());
      newInsights.push(insight);
    } else {
      newInsights.push(null);
    }
  }

  return {
    event: undefinedToNull(event.toJSON()),
    teams: teams.map(t => undefinedToNull(t.toJSON())),
    rankings: rankings.map(r => undefinedToNull(r.toJSON())),
    matches: matches.map(m => undefinedToNull(m.toJSON())),
    alliances: alliances.map(a => undefinedToNull(a.toJSON())),
    awards: awards.map(a => undefinedToNull(a.toJSON())),
    divisions: divisions.map(d => undefinedToNull(d.toJSON())),
    insights: newInsights,
    streams: streams.map(s => undefinedToNull(s.toJSON())),
    rankingMode: data[9]
  };
};
