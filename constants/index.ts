const CURRENT_SEASON = '2627';

const insightsGraphColors = ['#F44336', '#2196F3', '#4CAF50', '#9E9E9E', '#673AB7', '#E91E63'];

/* A week of season insights is drawn when it holds at least this share of the matches of the
   busiest week of the same series, and at least this many matches; the API keeps every week */
const MIN_INSIGHTS_WEEK_SHARE = 0.1;
const MIN_INSIGHTS_WEEK_MATCHES = 10;

export { CURRENT_SEASON, insightsGraphColors, MIN_INSIGHTS_WEEK_SHARE, MIN_INSIGHTS_WEEK_MATCHES };
