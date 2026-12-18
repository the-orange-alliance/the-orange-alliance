import { useMemo } from 'react';
import { Event, Week } from '@the-orange-alliance/api/lib/cjs/models';
import TOAProvider from '@/providers/toa-provider';
import { CURRENT_SEASON } from '@/constants';
import { RawEventRow, RawFetch } from '@/lib/utils/event';

//#region Types
export interface IRawEventsProps {
  events: RawEventRow[];
}

export interface IEventsProps {
  events: Event[];
  // event_key -> parent_event_key. The Event model drops parent_event_key.
  parentKeys: Record<string, string | null>;
}

// A top-level row of the events list: an event with its divisions nested under it.
export interface IEventGroup {
  event: Event;
  divisions: Event[];
}
//#endregion

export const parseEventsProps = (props: IRawEventsProps): IEventsProps => {
  const parentKeys: Record<string, string | null> = {};
  for (const row of props.events) parentKeys[row.event_key] = row.parent_event_key;
  return {
    events: props.events.map(row => new Event().fromJSON(row)),
    parentKeys
  };
};

// Raw fetch of a season's events: the Event model drops parent_event_key.
export const fetchSeasonEvents = async (seasonKey: string): Promise<IRawEventsProps> => {
  const text = await (TOAProvider.getAPI() as unknown as RawFetch).fetch(
    `/event/?season_key=${seasonKey}&includeTeamCount=true`
  );
  const rows: RawEventRow[] = JSON.parse(text);
  rows.sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime());
  return { events: rows };
};

export const fetchEventsData = (): Promise<IRawEventsProps> => fetchSeasonEvents(CURRENT_SEASON);

// Nest each division under its parent. A division whose parent is not in the list stays top-level.
export const groupEvents = (
  events: Event[],
  parentKeys: Record<string, string | null>
): IEventGroup[] => {
  const byKey = new Map(events.map(e => [e.eventKey, e]));
  const isNested = (e: Event): boolean => {
    const parent = byKey.get(parentKeys[e.eventKey] ?? '');
    return !!parent && parent.weekKey === e.weekKey;
  };
  return events
    .filter(e => !isNested(e))
    .map(event => ({
      event,
      divisions: events
        .filter(e => isNested(e) && parentKeys[e.eventKey] === event.eventKey)
        .sort((a, b) => a.divisionKey - b.divisionKey)
    }));
};

export const useEventsData = (props: IRawEventsProps): IEventsProps =>
  useMemo(() => parseEventsProps(props), [props]);

export const organizeEventsByWeek = (events: Event[]): Week[] => {
  const tempWeek = {} as { [key: string]: Week };
  for (const event of events) {
    if (!event.weekKey) continue; // Skip events without a week key
    if (tempWeek[event.weekKey] === undefined) {
      tempWeek[event.weekKey] = {
        weekKey: event.weekKey,
        startDate: event.startDate,
        endDate: event.endDate
      };
    } else {
      tempWeek[event.weekKey].endDate = event.endDate;
    }
  }
  return Object.values(tempWeek);
};
