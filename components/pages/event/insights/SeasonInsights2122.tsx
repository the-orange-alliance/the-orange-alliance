import FreightFrenzyInsights from '@the-orange-alliance/api/lib/cjs/models/game-specifics/2122/FreightFrenzyInsights';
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

const SeasonInsights2122 = (props: IProps) => {
  const { insights } = props;
  const lineProps = getLineProps(insights);

  const autoFreight = [];
  const autoParking = [];
  const autoBonuses = [];
  const teleFreight = [];
  const endDelivered = [];
  const endBalanced = [];
  const endCapped = [];
  const endCarousel = [];
  const endParking = [];

  for (const key in insights) {
    if (typeof key === 'string' && key.toLowerCase() === 'test') continue;

    const insight = insights[key] as FreightFrenzyInsights;

    const short = getWeekShort(key);
    autoFreight.push({
      name: short,
      y1: insight.autoAverageFreight1,
      y2: insight.autoAverageFreight2,
      y3: insight.autoAverageFreight3,
      y4: insight.autoAverageStorageFreight
    });
    autoParking.push({
      name: short,
      y1: insight.autoAveragePartialWarehouse,
      y2: insight.autoAverageCompleteWarehouse,
      y3: insight.autoAveragePartialStorage,
      y4: insight.autoAverageCompleteStorage
    });
    autoBonuses.push({
      name: short,
      y1: insight.autoAverageBonus
    });
    teleFreight.push({
      name: short,
      y1: insight.teleAverageFreight1,
      y2: insight.teleAverageFreight2,
      y3: insight.teleAverageFreight3,
      y4: insight.teleAverageSharedFreight
    });
    endDelivered.push({
      name: short,
      y1: insight.endAverageDelivered
    });
    endBalanced.push({
      name: short,
      y1: insight.endAverageHubBalanced,
      y2: insight.endAverageSharedHubUnbalanced
    });
    endCapped.push({
      name: short,
      y1: insight.averageCapped
    });
    endCarousel.push({
      name: short,
      y1: insight.averageCarousel
    });
    endParking.push({
      name: short,
      y1: insight.endParkedPartialWarehouse,
      y2: insight.endParkedCompleteWarehouse
    });
  }

  return (
    <>
      <Grid container spacing={4} justifyContent="center">
        {/* Auto Freight */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Autonomous Freight
          </Typography>
          <ChartContainer>
            <LineChart
              data={autoFreight}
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
                name="Avg Lvl 1 Freight"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Lvl 2 Freight"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y3"
                stroke="#F44336"
                name="Avg Lvl 3 Freight"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y4"
                stroke="#29b6f6"
                name="Avg Storage Freight"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Auto Parking */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Autonomous Parking
          </Typography>
          <ChartContainer>
            <LineChart
              data={autoParking}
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
                name="Avg Partial Warehouse"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Complete Warehouse"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y3"
                stroke="#F44336"
                name="Avg Partial Storage"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y4"
                stroke="#29b6f6"
                name="Avg Complete Storage"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Auto Bonuses */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Autonomous Bonuses
          </Typography>
          <ChartContainer>
            <LineChart
              data={autoBonuses}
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
                name="Percent Bonuses Received"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Tele Freight */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            TeleOp Freight
          </Typography>
          <ChartContainer>
            <LineChart
              data={teleFreight}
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
                name="Avg Lvl 1 Freight"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Lvl 2 Freight"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y3"
                stroke="#F44336"
                name="Avg Lvl 3 Freight"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y4"
                stroke="#29b6f6"
                name="Avg Shared Freight"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Delivered */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            End Game Delivered
          </Typography>
          <ChartContainer>
            <LineChart
              data={endDelivered}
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
                name="Avg Delivered"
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
            End Game Balanced
          </Typography>
          <ChartContainer>
            <LineChart
              data={endBalanced}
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
                name="Avg Alliance Balanced"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y1"
                stroke={colors[1]}
                name="Avg Shared Unbalanced"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Capped */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            End Game Capped
          </Typography>
          <ChartContainer>
            <LineChart
              data={endCapped}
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
                name="Percent Capped"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Carousel */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            End Game Carousel
          </Typography>
          <ChartContainer>
            <LineChart
              data={endCapped}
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
                name="Percent Carousel"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Parking */}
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
              data={endParking}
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
                name="Percent Partial Warehouse"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y1"
                stroke={colors[0]}
                name="Percent Complete Warehouse"
              />
            </LineChart>
          </ChartContainer>
        </Grid>
      </Grid>
    </>
  );
};

export default SeasonInsights2122;
