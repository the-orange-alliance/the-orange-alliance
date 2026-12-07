import { useMemo } from 'react';
import { Match, Event, MatchParticipant } from '@the-orange-alliance/api/lib/cjs/models';
import { getMatchDetails } from '@/lib/game-specifics';
import TOAProvider from '@/providers/toa-provider';
import { undefinedToNull } from '@/lib/utils/common';
import { IRawMatchVideo, MatchVideo, matchVideos } from '@/lib/utils/youtube';

export interface IRawMatchProps {
  match: any;
  matchDetails: any;
  matchParticipants: any[];
  event: any;
  // The API `videos` list; null when the API does not send it.
  videos: IRawMatchVideo[] | null;
  ogImage?: string;
}

export interface IMatchProps {
  match: Match;
  videos: MatchVideo[];
  ogImage?: string;
}

export const parseMatchProps = (props: IRawMatchProps): IMatchProps => {
  const match = new Match().fromJSON(props.match);
  match.event = new Event().fromJSON(props.event);
  match.details = getMatchDetails(match.event.seasonKey).fromJSON(props.matchDetails);
  match.participants = props.matchParticipants.map((p: any) => new MatchParticipant().fromJSON(p));
  return {
    match: match,
    videos: matchVideos(props.videos, match.videoURL),
    ogImage: props.ogImage
  };
};

export const useMatchData = (props: IRawMatchProps): IMatchProps =>
  useMemo(() => parseMatchProps(props), [props]);

// The Match model drops the API `videos` list, so read it from the raw match JSON.
const fetchRawVideos = async (matchKey: string): Promise<IRawMatchVideo[] | null> => {
  try {
    const api = TOAProvider.getAPI() as unknown as { fetch(url: string): Promise<string> };
    const json: unknown = JSON.parse(await api.fetch(`/match/${matchKey}`));
    const first: unknown = Array.isArray(json) ? json[0] : null;
    const videos = (first as { videos?: unknown } | null)?.videos;
    return Array.isArray(videos) ? (videos as IRawMatchVideo[]) : null;
  } catch (err) {
    console.error('[match] videos not read for ' + matchKey, err);
    return null;
  }
};

export const fetchMatchData = async (matchKey: string): Promise<IRawMatchProps> => {
  const split = matchKey.split('-');
  const data = await Promise.all([
    TOAProvider.getAPI().getMatch(matchKey),
    TOAProvider.getAPI().getMatchDetails(matchKey),
    TOAProvider.getAPI().getMatchParticipants(matchKey),
    TOAProvider.getAPI().getEvent(`${split[0]}-${split[1]}-${split[2]}`),
    fetchRawVideos(matchKey)
  ]);

  return {
    match: undefinedToNull(data[0].toJSON()),
    matchDetails: undefinedToNull(data[1].toJSON()),
    matchParticipants: data[2].map(p => undefinedToNull(p.toJSON())),
    event: undefinedToNull(data[3].toJSON()),
    videos: data[4]
  };
};
