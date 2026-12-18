import SkystoneInsights from '@the-orange-alliance/api/lib/cjs/models/game-specifics/1920/SkystoneInsights';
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

const SeasonInsights1920 = (props: IProps) => {
  const { insights } = props;
  const lineProps = getLineProps(insights);

  const autoStones = [];
  const robotAuton = [];
  const foundation = [];
  const teleStones = [];
  const averageCapLevel = [];
  const bonuses = [];
  const percentParked = [];

  for (const key in insights) {
    if (typeof key === 'string' && key.toLowerCase() === 'test') continue;

    const insight: SkystoneInsights = insights[key] as SkystoneInsights;

    const short = getWeekShort(key);
    autoStones.push({
      name: short,
      y1: insight.autoAverageSkystonesDelivered,
      y2: insight.autoAverageStonesDelivered,
      y3: insight.autoAveragePlaced
    });
    robotAuton.push({
      name: short,
      y1: insight.autoPercentParked,
      y2: insight.autoPercentNaved
    });
    foundation.push({
      name: short,
      y1: insight.percentFoundationMoved,
      y2: insight.percentFoundationRepositioned
    });
    teleStones.push({
      name: short,
      y1: insight.teleAverageReturned,
      y2: insight.teleAverageDelivered,
      y3: insight.teleAveragePlaced
    });
    averageCapLevel.push({
      name: short,
      y1: insight.endAverageCapLevel
    });
    bonuses.push({
      name: short,
      y1: insight.endAverageTowerBonus,
      y2: insight.endAverageCapBonus,
      y3: insight.endAverageLevelBonus
    });
    percentParked.push({
      name: short,
      y1: insight.endPercentParked
    });
  }

  return (
    <>
      <Grid container spacing={4} justifyContent="center">
        {/* Auto Stones */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Autonomous Stones
          </Typography>
          <ChartContainer>
            <LineChart
              data={autoStones}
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
                name="Avg Skystones Delivered"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Stones Delivered"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y3"
                stroke="#F44336"
                name="Avg Stones Placed"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Robot Parking */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Autonomous Movement
          </Typography>
          <ChartContainer>
            <LineChart
              data={robotAuton}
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
                name="Percent Robots Parked"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Percent Robots Navigated"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Foundation */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Foundation
          </Typography>
          <ChartContainer>
            <LineChart
              data={foundation}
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
                name="Percent Foundations Moved"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Percent Foundations Repositioned"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Tele Stones */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            TeleOp Stones
          </Typography>
          <ChartContainer>
            <LineChart
              data={teleStones}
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
                name="Avg Returned"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Delivered"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y3"
                stroke="#F44336"
                name="Avg Placed"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Capping */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            End Game Capping
          </Typography>
          <ChartContainer>
            <LineChart
              data={averageCapLevel}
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
                name="Avg Cap Level"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Balanced */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            End Game Bonus
          </Typography>
          <ChartContainer>
            <LineChart
              data={bonuses}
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
                name="Avg Tower Bonus"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y1"
                stroke={colors[1]}
                name="Avg Cap Bonus"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y3"
                stroke="#F44336"
                name="Avg Level Bonus"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Parked */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            End Game Parking
          </Typography>
          <ChartContainer>
            <LineChart
              data={percentParked}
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
                name="Percent Parked"
              />
            </LineChart>
          </ChartContainer>
        </Grid>
      </Grid>
    </>
  );
};

export default SeasonInsights1920;
