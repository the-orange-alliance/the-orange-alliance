import { Grid, Typography } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import ChartContainer from '@/components/ui/chart-container';
import { getLineProps, WeekTooltip, weekAxisProps } from './weekChart';
import { getWeekShort } from '@/lib/utils/common';
import { Insights } from '@the-orange-alliance/api/lib/cjs/models';
import PowerPlayInsights from '@the-orange-alliance/api/lib/cjs/models/game-specifics/2223/PowerPlayInsights';
import { insightsGraphColors as colors } from '@/constants';
import { useTranslate } from '@/i18n/i18n';

interface IProps {
  insights: { [key: string]: Insights };
}

const SeasonInsights2122 = (props: IProps) => {
  const { insights } = props;
  const lineProps = getLineProps(insights);

  const t = useTranslate();

  const autoSignalSleeves = [];
  const autoParked = [];
  const autoCones = [];
  const teleJunctions = [];
  const teleTerminals = [];
  const endNavigated = [];
  const endBeacons = [];
  const endCircuits = [];

  for (const key in insights) {
    if (typeof key === 'string' && key.toLowerCase() === 'test') continue;

    const insight = insights[key] as PowerPlayInsights;

    const short = getWeekShort(key);
    autoSignalSleeves.push({
      name: short,
      y1: insight.autoPercentSignalSleeves
    });
    autoParked.push({
      name: short,
      y1: insight.autoPercentTerminalSubstation,
      y2: insight.autoPercentSignalZone
    });
    autoCones.push({
      name: short,
      y1: insight.autoAverageHighJunctions,
      y2: insight.autoAverageMidJunctions,
      y3: insight.autoAverageLowJunctions,
      y4: insight.autoAverageGroundJunctions,
      y5: insight.autoAverageTerminal
    });
    teleJunctions.push({
      name: short,
      y1: insight.teleAverageHighJunctions,
      y2: insight.teleAverageMidJunctions,
      y3: insight.teleAverageLowJunctions,
      y4: insight.teleAverageGroundJunctions
    });
    teleTerminals.push({
      name: short,
      y1: insight.teleAverageTerminalFar,
      y2: insight.teleAverageTerminalNear
    });
    endNavigated.push({
      name: short,
      y1: insight.endPercentNavigated
    });
    endBeacons.push({
      name: short,
      y1: insight.endPercentBeacons,
      y2: insight.endAverageOwnedJunctions
    });
    endCircuits.push({
      name: short,
      y1: insight.endPercentCircuits
    });
  }

  return (
    <>
      <Grid container spacing={4} justifyContent="center">
        {/* Auto Signal Sleeves */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            {t('pages.event.subpages.insights.2223.title_signal_sleeves')}
          </Typography>
          <ChartContainer>
            <LineChart
              data={autoSignalSleeves}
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
              <Tooltip isAnimationActive={false} content={<WeekTooltip insights={insights} />} />
              <Legend />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y1"
                stroke={colors[0]}
                name={t('pages.event.subpages.insights.2223.percent_signal_sleeves')}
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
            {t('pages.event.subpages.insights.2223.title_auto_parking')}
          </Typography>
          <ChartContainer>
            <LineChart
              data={autoParked}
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
              <Tooltip isAnimationActive={false} content={<WeekTooltip insights={insights} />} />
              <Legend />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y1"
                stroke={colors[0]}
                name={t('pages.event.subpages.insights.2223.percent_terminal_substation')}
              />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y2"
                stroke={colors[1]}
                name={t('pages.event.subpages.insights.2223.percent_signal_zone')}
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Auto Cones */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            {t('pages.event.subpages.insights.2223.title_auto_cones')}
          </Typography>
          <ChartContainer>
            <LineChart
              data={autoCones}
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
              <Tooltip isAnimationActive={false} content={<WeekTooltip insights={insights} />} />
              <Legend />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y1"
                stroke={colors[0]}
                name={t('pages.event.subpages.insights.2223.avg_high_junction')}
              />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y2"
                stroke={colors[1]}
                name={t('pages.event.subpages.insights.2223.avg_mid_junction')}
              />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y3"
                stroke={colors[2]}
                name={t('pages.event.subpages.insights.2223.avg_low_junction')}
              />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y4"
                stroke={colors[3]}
                name={t('pages.event.subpages.insights.2223.avg_ground_junction')}
              />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y5"
                stroke={colors[4]}
                name={t('pages.event.subpages.insights.2223.avg_terminal_general')}
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Tele Cones */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            {t('pages.event.subpages.insights.2223.title_tele_cones')}
          </Typography>
          <ChartContainer>
            <LineChart
              data={teleJunctions}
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
              <Tooltip isAnimationActive={false} content={<WeekTooltip insights={insights} />} />
              <Legend />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y1"
                stroke={colors[0]}
                name={t('pages.event.subpages.insights.2223.avg_high_junction')}
              />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y2"
                stroke={colors[1]}
                name={t('pages.event.subpages.insights.2223.avg_mid_junction')}
              />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y3"
                stroke={colors[2]}
                name={t('pages.event.subpages.insights.2223.avg_low_junction')}
              />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y4"
                stroke={colors[3]}
                name={t('pages.event.subpages.insights.2223.avg_ground_junction')}
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* Tele Terminals */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            {t('pages.event.subpages.insights.2223.title_tele_terminals')}
          </Typography>
          <ChartContainer>
            <LineChart
              data={teleTerminals}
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
              <Tooltip isAnimationActive={false} content={<WeekTooltip insights={insights} />} />
              <Legend />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y1"
                stroke={colors[0]}
                name={t('pages.event.subpages.insights.2223.avg_terminal_far')}
              />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y2"
                stroke={colors[1]}
                name={t('pages.event.subpages.insights.2223.avg_terminal_near')}
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Navigation */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            {t('pages.event.subpages.insights.2223.title_end_nav')}
          </Typography>
          <ChartContainer>
            <LineChart
              data={endNavigated}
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
              <Tooltip isAnimationActive={false} content={<WeekTooltip insights={insights} />} />
              <Legend />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y1"
                stroke={colors[0]}
                name={t('pages.event.subpages.insights.2223.percent_navigated')}
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Beacons/Owned */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            {t('pages.event.subpages.insights.2223.title_end_beacons_owned')}
          </Typography>
          <ChartContainer>
            <LineChart
              data={endBeacons}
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
              <Tooltip isAnimationActive={false} content={<WeekTooltip insights={insights} />} />
              <Legend />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y1"
                stroke={colors[0]}
                name={t('pages.event.subpages.insights.2223.percent_beacons_used')}
              />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y2"
                stroke={colors[1]}
                name={t('pages.event.subpages.insights.2223.avg_owned_junctions')}
              />
            </LineChart>
          </ChartContainer>
        </Grid>

        {/* End Circuits */}
        <Grid
          size={{
            xs: 12,
            md: 6,
            xl: 4
          }}
        >
          <Typography variant="h6" align="center">
            {t('pages.event.subpages.insights.2223.title_end_circuits')}
          </Typography>
          <ChartContainer>
            <LineChart
              data={endCircuits}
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
              <Tooltip isAnimationActive={false} content={<WeekTooltip insights={insights} />} />
              <Legend />
              <Line
                {...lineProps}
                type="monotone"
                isAnimationActive={false}
                dataKey="y1"
                stroke={colors[0]}
                name={t('pages.event.subpages.insights.2223.percent_circuits')}
              />
            </LineChart>
          </ChartContainer>
        </Grid>
      </Grid>
    </>
  );
};

export default SeasonInsights2122;
