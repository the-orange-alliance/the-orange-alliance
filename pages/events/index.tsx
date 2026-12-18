import { SyntheticEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NextPage } from 'next';
import Image from 'next/image';
import { Badge, Box, Card, CardContent, Container, Tab, Tabs, Typography } from '@mui/material';
import { Region, Season, Week } from '@the-orange-alliance/api/lib/cjs/models';
import EventItem from '@/components/ui/event-item';
import FiltersCard from '@/components/ui/filters-card';
import {
  fetchEventsData,
  fetchSeasonEvents,
  groupEvents,
  IEventsProps,
  IRawEventsProps,
  organizeEventsByWeek,
  parseEventsProps
} from '@/lib/page-helpers/events-helper';
import { useTranslate } from '@/i18n/i18n';
import { CURRENT_SEASON } from '@/constants';
import { eventDay, getSeasonYear, getWeekName } from '@/lib/utils/common';
import TOAProvider from '@/providers/toa-provider';
import { useAppContext } from '@/lib/toa-context';
import SEO from '@/components/seo';
import { format } from 'date-fns';

const EventsPage: NextPage<IRawEventsProps> = props => {
  const { regions, seasons } = useAppContext();
  const { events: initialEvents, parentKeys: initialParentKeys } = parseEventsProps(props);
  const t = useTranslate();
  const [selectedRegion, setSelectedRegion] = useState<Region>(() => regions[0]);
  const [selectedSeason, setSelectedSeason] = useState<Season>(() => seasons[0]);
  const [isFetching, setFetching] = useState<boolean>(false);
  const [seasonEvents, setSeasonEvents] = useState(initialEvents);
  const [parentKeys, setParentKeys] = useState(initialParentKeys);
  const [filteredEvents, setFilteredEvents] = useState(seasonEvents);
  const [weeks, setWeeks] = useState(organizeEventsByWeek(filteredEvents));
  const [selectedWeek, setSelectedWeek] = useState<string>(weeks[0]?.weekKey);

  // The season whose events may be shown. A response for any other season
  // (an earlier pick that answered late) is dropped, and a failed fetch shows
  // no events instead of leaving the previous season's list on screen.
  const requestedSeason = useRef<string>(CURRENT_SEASON);

  const handleSeasonSelect = useCallback(
    (season: Season) => {
      setSelectedSeason(season);
      requestedSeason.current = season.seasonKey;
      if (season.seasonKey === CURRENT_SEASON) {
        setFetching(false);
        setSeasonEvents(initialEvents);
        setParentKeys(initialParentKeys);
      } else {
        setFetching(true);
        setSeasonEvents([]);
        setParentKeys({});
        fetchSeasonEvents(season.seasonKey)
          .then(parseEventsProps)
          .catch((): IEventsProps => ({ events: [], parentKeys: {} }))
          .then(data => {
            if (requestedSeason.current !== season.seasonKey) return;
            setSeasonEvents(data.events);
            setParentKeys(data.parentKeys);
            setFetching(false);
          });
      }
    },
    [initialEvents, initialParentKeys]
  );

  const handleRegionSelect = (region: Region) => {
    setSelectedRegion(region);
  };

  const selectTab = (_: SyntheticEvent, selectedWeekKey: string) => {
    setSelectedWeek(selectedWeekKey);
  };

  useEffect(() => {
    const filteredEvents =
      selectedRegion.regionKey === 'all'
        ? seasonEvents
        : seasonEvents.filter(event => event.regionKey === selectedRegion.regionKey);
    setFilteredEvents(filteredEvents);
    const weeks = organizeEventsByWeek(filteredEvents);
    setWeeks(weeks);
    if (!weeks.some(w => w.weekKey === selectedWeek)) {
      setSelectedWeek(weeks[0]?.weekKey);
    }
  }, [seasonEvents, selectedRegion.regionKey, selectedWeek]);

  useEffect(() => {
    // The viewer's calendar day against each week's calendar days.
    const today = format(new Date(), 'yyyy-MM-dd');
    const currentWeeks = weeks.filter(
      week => eventDay(week.startDate) <= today && eventDay(week.endDate) >= today
    );
    if (currentWeeks.length > 0) {
      setSelectedWeek(currentWeeks[currentWeeks.length - 1].weekKey);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const groups = useMemo(
    () => groupEvents(filteredEvents, parentKeys),
    [filteredEvents, parentKeys]
  );

  // Top-level rows only; nested divisions do not count.
  const getEventsByWeek = (week: Week) => {
    return groups.filter(group => group.event.weekKey === week.weekKey);
  };

  return (
    <>
      <SEO title="Events" description="List of FIRST Tech Challenge events." url="/events" />
      <Container sx={{ py: 6 }}>
        <Typography variant="h1">
          {getSeasonYear(selectedSeason)} <em>FIRST</em> Tech Challenge Events
        </Typography>
        <FiltersCard
          onSeasonChange={handleSeasonSelect}
          onRegionChange={handleRegionSelect}
          fetching={isFetching}
        />
        {filteredEvents.length > 0 && (
          <Card sx={{ mt: 4 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs
                value={selectedWeek}
                onChange={selectTab}
                variant="scrollable"
                scrollButtons="auto"
              >
                {weeks.map((week: Week) => (
                  <Tab
                    key={week.weekKey}
                    label={<Box sx={{ mt: 1 }}>{getWeekName(week.weekKey)}</Box>}
                    value={week.weekKey}
                    iconPosition="top"
                    icon={
                      <Badge
                        badgeContent={getEventsByWeek(week).length}
                        max={9999}
                        color="primary"
                        sx={{ mb: 1 }}
                      />
                    }
                    sx={{ px: 2, maxWidth: '14em' }}
                  />
                ))}
              </Tabs>
            </Box>
            {!isFetching && filteredEvents.length > 0 && (
              <CardContent>
                <Box sx={{ width: '100%' }}>
                  {groups.map(group => {
                    if (group.event.weekKey === selectedWeek) {
                      return (
                        <EventItem
                          key={group.event.eventKey}
                          event={group.event}
                          divisions={group.divisions}
                        />
                      );
                    }
                  })}
                </Box>
              </CardContent>
            )}
          </Card>
        )}
        {/* No Event Data */}
        {!isFetching && filteredEvents.length === 0 && (
          <CardContent sx={{ py: 16, textAlign: 'center' }}>
            <Image
              src="/imgs/empty-icon.svg"
              height={110}
              width={110}
              alt="Empty Illustration"
              style={{
                maxWidth: '100%',
                height: 'auto',
                marginBottom: '1rem'
              }}
            />
            <Typography variant="h6">{t('no_data.events_filter')}</Typography>
            <Typography variant="body1">{t('no_data.events_filter_long')}</Typography>
          </CardContent>
        )}
      </Container>
    </>
  );
};

export default EventsPage;

export async function getStaticProps() {
  return {
    props: await fetchEventsData(),
    // Re-generate the events page at most once per 15 minute
    revalidate: 15 * 60
  };
}
