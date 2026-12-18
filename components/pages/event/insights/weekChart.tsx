import { useTheme } from '@mui/material';
import { DefaultTooltipContent } from 'recharts';
import type { DefaultTooltipContentProps } from 'recharts';
import { Insights } from '@the-orange-alliance/api/lib/cjs/models';
import { useTranslate } from '@/i18n/i18n';
import { getWeekShort, getWeekTitle } from '@/lib/utils/common';
import type { WeekInsights } from '@/lib/page-helpers/insightsHelper';

// Shared props of the insights charts, which have one point per week (about 30 in a season).

//#region Axis and lines

/* Recharts drops ticks that would be closer than minTickGap; the first and last tick always stay */
const weekAxisProps = { interval: 'preserveStartEnd', minTickGap: 12 } as const;

const MANY_POINTS = 12;

/* Smaller dots when the points crowd */
const getLineProps = (insights: { [key: string]: Insights }) =>
  Object.keys(insights).length > MANY_POINTS
    ? ({ dot: { r: 2 }, activeDot: { r: 4 } } as const)
    : {};

//#endregion

//#region Tooltip

interface IProps extends Partial<DefaultTooltipContentProps<number | string, number | string>> {
  insights: { [key: string]: WeekInsights };
}

/* Colours follow the theme: the default tooltip is white with text in the page colour, so its title vanished in dark mode.
   The label of a point is the short week label; the week is found by it in the chart's own insights */
const WeekTooltip = ({ insights, ...props }: IProps) => {
  const t = useTranslate();
  const theme = useTheme();
  const key = Object.keys(insights).find(k => getWeekShort(k) === props.label);
  const matchCount = key === undefined ? undefined : insights[key].matchCount;
  const payload =
    matchCount === undefined
      ? props.payload
      : [
          ...(props.payload ?? []),
          { name: t('general.matches'), value: matchCount, color: theme.palette.text.primary }
        ];
  return (
    <DefaultTooltipContent
      {...props}
      accessibilityLayer={props.accessibilityLayer ?? false}
      label={key === undefined ? props.label : getWeekTitle(key)}
      payload={payload}
      contentStyle={{
        background: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`
      }}
      labelStyle={{ color: theme.palette.text.primary }}
    />
  );
};

//#endregion

export { weekAxisProps, getLineProps, WeekTooltip };
