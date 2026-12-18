import NextLink from 'next/link';
import { Box, IconButton, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { NotificationsActive } from '@mui/icons-material';
import VideocamRoundedIcon from '@mui/icons-material/VideocamRounded';
import type { Theme } from '@mui/material';
import type { Event } from '@the-orange-alliance/api/lib/cjs/models';
import { getEventDescription } from '@/lib/utils/common';
import { eventDisplayName } from '@/lib/utils/event';
import { useAppContext } from '@/lib/toa-context';

interface EventItemProps {
  event: Event;
  showWatch?: boolean;
  // Divisions nested under this event.
  divisions?: Event[];
}

const dataColor = (hasData: boolean) => (theme: Theme) =>
  hasData ? '#00b093' : theme.palette.mode === 'dark' ? 'grey.800' : 'grey.300';

const DivisionRow: React.FC<{ division: Event }> = ({ division }) => (
  <ListItem disablePadding>
    <NextLink href={`/events/${division.eventKey}`} passHref legacyBehavior>
      <ListItemButton component="a" dense sx={{ pl: '2.75em', py: 0.25, minHeight: 0 }}>
        <Box
          sx={{
            bgcolor: dataColor(division.teamCount > 0),
            position: 'absolute',
            top: '0.4em',
            bottom: '0.4em',
            left: '1.75em',
            width: '0.2em',
            borderRadius: '2em'
          }}
        />
        <ListItemText
          primary={`${division.divisionName} Division`}
          slotProps={{ primary: { variant: 'body2', color: 'text.secondary' } }}
          sx={{ my: 0 }}
        />
      </ListItemButton>
    </NextLink>
  </ListItem>
);

const EventItem: React.FC<EventItemProps> = ({ event, showWatch, divisions }) => {
  const { user } = useAppContext();

  const isNotify = user?.notifyEvents.includes(event.eventKey);
  const hasData = event.teamCount > 0;

  return (
    <>
      <ListItem
        disablePadding
        secondaryAction={
          showWatch && (
            <NextLink href={`/live?e=${event.eventKey}`} passHref legacyBehavior>
              <IconButton edge="end" aria-label="Watch" color="success">
                <VideocamRoundedIcon />
              </IconButton>
            </NextLink>
          )
        }
      >
        <NextLink href={`/events/${event.eventKey}`} passHref legacyBehavior>
          <ListItemButton component="a" sx={{ pl: '1.25em' }}>
            {/* Data Indicator */}
            <Box
              sx={{
                bgcolor: dataColor(hasData),
                position: 'absolute',
                top: '0.75em',
                bottom: '0.75em',
                left: '0.5em',
                width: '0.25em',
                borderRadius: '2em'
              }}
            />

            <ListItemText
              primary={
                <>
                  {eventDisplayName(event)}
                  {isNotify && (
                    <NotificationsActive sx={{ fontSize: 14, ml: 1, mb: '-2px' }} />
                  )}{' '}
                </>
              }
              secondary={getEventDescription(event)}
              sx={{ my: 0 }}
            />
          </ListItemButton>
        </NextLink>
      </ListItem>
      {divisions?.map(division => (
        <DivisionRow key={division.eventKey} division={division} />
      ))}
    </>
  );
};

export default EventItem;
