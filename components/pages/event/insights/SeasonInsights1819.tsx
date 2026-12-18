import RoverRuckusInsights from '@the-orange-alliance/api/lib/cjs/models/game-specifics/1819/RoverRuckusInsights';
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

const SeasonInsights1819 = (props: IProps) => {
  const { insights } = props;
  const lineProps = getLineProps(insights);

  const landing = [];
  const sampleClaim = [];
  const parking = [];
  const teleAvg = [];
  const endNav = [];

  for (const key in insights) {
    if (typeof key === 'string' && key.toLowerCase() === 'test') continue;

    const insight: RoverRuckusInsights = insights[key] as RoverRuckusInsights;

    const short = getWeekShort(key);
    landing.push({
      name: short,
      y1: insight.autoPercentLanding
    });
    sampleClaim.push({
      name: short,
      y1: insight.autoPercentSampling,
      y2: insight.autoPercentClaiming
    });
    parking.push({
      name: short,
      y1: insight.autoPercentParking
    });
    teleAvg.push({
      name: short,
      y1: insight.teleAvgGolds,
      y2: insight.teleAvgSilvers,
      y3: insight.teleAvgDepotMinerals
    });
    endNav.push({
      name: short,
      y1: insight.endPercentLatched,
      y2: insight.endPercentParked
    });
  }

  return (
    <>
      <Grid container spacing={4} justifyContent="center">
        {/* Auto Landing */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Autonomous Landing
          </Typography>
          <ChartContainer>
            <LineChart
              data={landing}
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
                name="Percent Landed"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Sample/Claiming */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Autonomous Sample/Claiming
          </Typography>
          <ChartContainer>
            <LineChart
              data={sampleClaim}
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
                name="Percent Sampled"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Percent Claimed"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Parking */}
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
              data={parking}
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

        {/* Tele Scoring */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            TeleOp Gold, Silver, and Depot
          </Typography>
          <ChartContainer>
            <LineChart
              data={teleAvg}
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
                name="Avg Gold"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Silver"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y3"
                stroke="#F44336"
                name="Avg Depot Minerals"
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
              data={endNav}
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
                name="Percent Latched"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Percent Parked"
              />
            </LineChart>
          </ChartContainer>
        </Grid>
      </Grid>
    </>
  );
};

export default SeasonInsights1819;
