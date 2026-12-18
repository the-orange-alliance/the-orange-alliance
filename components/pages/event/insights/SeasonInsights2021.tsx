import UltimateGoalInsights from '@the-orange-alliance/api/lib/cjs/models/game-specifics/2021/UltimateGoalInsights';
import { Grid, Typography } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import ChartContainer from '@/components/ui/chart-container';
import { getLineProps, WeekTooltip, weekAxisProps } from './weekChart';
import { getWeekShort } from '@/lib/utils/common';
import { Insights } from '@the-orange-alliance/api/lib/cjs/models';
import { insightsGraphColors as colors } from '@/constants';

interface IProps {
  insights: { [key: string]: Insights };
}

const SeasonInsights2021 = (props: IProps) => {
  const { insights } = props;
  const lineProps = getLineProps(insights);

  const autoRings = [];
  const teleRings = [];
  const powerShots = [];
  const nav = [];
  const wobbles = [];
  const wobblesEnd = [];

  for (const key in insights) {
    if (typeof key === 'string' && key.toLowerCase() === 'test') continue;

    const insight: UltimateGoalInsights = insights[key] as UltimateGoalInsights;

    const short = getWeekShort(key);
    autoRings.push({
      name: short,
      y1: insight.autoAverageRingsScoredHigh,
      y2: insight.autoAverageRingsScoredMid,
      y3: insight.autoAverageRingsScoredLow
    });
    teleRings.push({
      name: short,
      y1: insight.teleAverageRingsScoredHigh,
      y2: insight.teleAverageRingsScoredMid,
      y3: insight.teleAverageRingsScoredLow
    });
    powerShots.push({
      name: short,
      y1: insight.autoAveragePowerShots,
      y2: insight.endAveragePowerShots
    });
    nav.push({
      name: short,
      y1: insight.autoPercentNavigated
    });
    wobbles.push({
      name: short,
      y1: insight.autoPercentWobblesDelivered
    });
    wobblesEnd.push({
      name: short,
      y1: insight.endPercentWobblesOnStart,
      y2: insight.endPercentWobblesInDropZone
    });
  }

  return (
    <>
      <Grid container spacing={4} justifyContent="center">
        {/* Auto Rings */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Autonomous Rings
          </Typography>
          <ChartContainer>
            <LineChart
              data={autoRings}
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
                name="Avg High Rings"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Mid Rings"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y3"
                stroke="#F44336"
                name="Avg Low Rings"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Navigated */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Autonomous Navigation
          </Typography>
          <ChartContainer>
            <LineChart
              data={nav}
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
                name="Percent Navigated"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Auto Wobbles */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Autonomous Wobbles Delivered
          </Typography>
          <ChartContainer>
            <LineChart
              data={wobbles}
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
                name="Avg Wobbles Delivered"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Tele Rings */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            TeleOp Rings
          </Typography>
          <ChartContainer>
            <LineChart
              data={teleRings}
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
                name="Avg High Rings"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Mid Rings"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y3"
                stroke="#F44336"
                name="Avg Low Rings"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* PowerShots */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            PowerShots
          </Typography>
          <ChartContainer>
            <LineChart
              data={powerShots}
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
                name="Avg PowerShots Autonomous"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg PowerShots Autonomous"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y1"
                stroke={colors[1]}
                name="Avg PowerShots End"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Wobbles */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            End Game Wobble Location
          </Typography>
          <ChartContainer>
            <LineChart
              data={wobblesEnd}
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
                name="Percent Wobbles on Start"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y1"
                stroke={colors[1]}
                name="Percent Wobbles in Drop Zone"
              />
            </LineChart>
          </ChartContainer>
        </Grid>
      </Grid>
    </>
  );
};

export default SeasonInsights2021;
