import { Insights } from '@the-orange-alliance/api/lib/cjs/models';
import { Grid, Typography } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import ChartContainer from '@/components/ui/chart-container';
import { getLineProps, WeekTooltip, weekAxisProps } from './weekChart';
import { getWeekShort } from '@/lib/utils/common';
import SeasonInsights2223 from './SeasonInsights2223';
import SeasonInsights2122 from './SeasonInsights2122';
import SeasonInsights2021 from './SeasonInsights2021';
import SeasonInsights1920 from './SeasonInsights1920';
import SeasonInsights1819 from './SeasonInsights1819';
import SeasonInsights1718 from './SeasonInsights1718';
import { insightsGraphColors as colors } from '@/constants';
import type { WeekInsights } from '@/lib/page-helpers/insightsHelper';

const seasonSpecificKeys = ['2223', '2122', '2021', '1920', '1819', '1718'];

interface IProps {
  insights: { [key: string]: WeekInsights };
  seasonKey: string;
}

const InsightsTab = (props: IProps) => {
  const { insights, seasonKey } = props;

  const lineProps = getLineProps(insights);
  const hasSeasonSpecific = seasonSpecificKeys.includes(seasonKey);

  const matchScoresData = [];
  const winMarginData = [];
  const avgPenaltiesData = [];

  for (const key in insights) {
    if (typeof key === 'string' && key.toLowerCase() === 'test') continue;
    const short = getWeekShort(key);
    matchScoresData.push({
      name: short,
      y1: insights[key].averageMatchScore,
      y2: insights[key].averageWinningScore
    });
    winMarginData.push({
      name: short,
      y1: insights[key].averageWinningMargin
    });
    avgPenaltiesData.push({
      name: short,
      y1: insights[key].averageMajorPenalties,
      y2: insights[key].averageMinorPenalties
    });
  }

  return (
    <>
      <Grid container spacing={4} justifyContent="center">
        {/* Match Scores */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Average Match Scores
          </Typography>
          <ChartContainer>
            <LineChart
              data={matchScoresData}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" {...weekAxisProps} />
              <YAxis />
              <Tooltip content={<WeekTooltip insights={insights} />} />
              <Legend />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y1"
                stroke={colors[0]}
                name="Avg Match Score"
                isAnimationActive={false}
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Winning Score"
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Win Margin */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Average Win Margin
          </Typography>
          <ChartContainer>
            <LineChart
              data={winMarginData}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" {...weekAxisProps} />
              <YAxis />
              <Tooltip content={<WeekTooltip insights={insights} />} />
              <Legend />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y1"
                stroke={colors[0]}
                name="Avg Win Margin"
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Penalties */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Average Match Penalties
          </Typography>
          <ChartContainer>
            <LineChart
              data={avgPenaltiesData}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" {...weekAxisProps} />
              <YAxis />
              <Tooltip content={<WeekTooltip insights={insights} />} />
              <Legend />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y1"
                stroke={colors[0]}
                name="Avg Major Penalties"
                isAnimationActive={false}
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Minor Penalties"
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
        </Grid>
      </Grid>
      {hasSeasonSpecific && (
        <>
          <Typography variant="h5" align="center" sx={{ marginTop: 4 }}>
            <b>Season Specific</b>
          </Typography>
          {seasonKey === '2223' && <SeasonInsights2223 insights={insights} />}
          {seasonKey === '2122' && <SeasonInsights2122 insights={insights} />}
          {seasonKey === '2021' && <SeasonInsights2021 insights={insights} />}
          {seasonKey === '1920' && <SeasonInsights1920 insights={insights} />}
          {seasonKey === '1819' && <SeasonInsights1819 insights={insights} />}
          {seasonKey === '1718' && <SeasonInsights1718 insights={insights} />}
        </>
      )}
    </>
  );
};

export default InsightsTab;
