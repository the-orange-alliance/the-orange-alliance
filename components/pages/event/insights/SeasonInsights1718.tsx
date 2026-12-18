import RelicRecoveryInsights from '@the-orange-alliance/api/lib/cjs/models/game-specifics/1718/RelicRecoveryInsights';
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

const SeasonInsights1718 = (props: IProps) => {
  const { insights } = props;
  const lineProps = getLineProps(insights);

  const autoGlyphs = [];
  const glyphsCiphers = [];
  const endRelics = [];
  const percentStanding = [];
  const balanced = [];

  for (const key in insights) {
    if (typeof key === 'string' && key.toLowerCase() === 'test') continue;

    const insight: RelicRecoveryInsights = insights[key] as RelicRecoveryInsights;

    const short = getWeekShort(key);
    autoGlyphs.push({
      name: short,
      y1: insight.autoAverageGlyphs
    });
    glyphsCiphers.push({
      name: short,
      y1: insight.teleAverageGlyphs,
      y2: insight.teleAverageCiphers
    });
    endRelics.push({
      name: short,
      y1: insight.endAverageRelic1,
      y2: insight.endAverageRelic2,
      y3: insight.endAverageRelic3
    });
    percentStanding.push({
      name: short,
      y1: insight.endPercentRelicStanding
    });
    balanced.push({
      name: short,
      y1: insight.endAverageBalanced
    });
  }

  return (
    <>
      <Grid container spacing={4} justifyContent="center">
        {/* Auto Glyphs */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            Autonomous Glyphs
          </Typography>
          <ChartContainer>
            <LineChart
              data={autoGlyphs}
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
                name="Avg Glyphs"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Glyphs/Ciphers */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            TeleOp Glyphs and Ciphers
          </Typography>
          <ChartContainer>
            <LineChart
              data={glyphsCiphers}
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
                name="Avg Glyphs"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Ciphers"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Relics */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            End Game Relics
          </Typography>
          <ChartContainer>
            <LineChart
              data={endRelics}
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
                name="Avg Relic 1"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y2"
                stroke={colors[1]}
                name="Avg Relic 2"
              />
              <Line
                {...lineProps}
                type="monotone"
                dataKey="y3"
                stroke="#F44336"
                name="Avg Relic 3"
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Relics Standing */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            End Game Relics Standing
          </Typography>
          <ChartContainer>
            <LineChart
              data={percentStanding}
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
                name="Percent Standing"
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
              data={balanced}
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
                name="Avg Balanced"
              />
            </LineChart>
          </ChartContainer>
        </Grid>
      </Grid>
    </>
  );
};

export default SeasonInsights1718;
