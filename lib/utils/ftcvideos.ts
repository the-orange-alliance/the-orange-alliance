// FTCVideos.org's public API (CORS *): https://ftcvideos.org/api/v1/robot?season=&team=
const FTCVIDEOS_ORIGIN = 'https://ftcvideos.org/';
const FTCVIDEOS_API = `${FTCVIDEOS_ORIGIN}api/v1`;
const TIMEOUT_MS = 5000;

export interface FTCVideosRobot {
  gif: string;
  pageUrl: string;
}

// FTCVideos seasons are the year the season starts: 2526 is 2025.
const ftcVideosSeason = (seasonKey: string): string | null =>
  /^\d{4}$/.test(seasonKey) ? String(2000 + parseInt(seasonKey.slice(0, 2), 10)) : null;

// GET an FTCVideos API path; null on any failure or after TIMEOUT_MS.
const get = async <T>(path: string, signal?: AbortSignal): Promise<T | null> => {
  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, TIMEOUT_MS);
  signal?.addEventListener('abort', abort);
  try {
    const res = await fetch(`${FTCVIDEOS_API}/${path}`, { signal: controller.signal });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
};

// The FTCVideos robot GIF of a team in a season, or null when it has none.
export const fetchFTCVideosRobot = async (
  seasonKey: string,
  teamNumber: number,
  signal?: AbortSignal
): Promise<FTCVideosRobot | null> => {
  const season = ftcVideosSeason(seasonKey);
  if (!season || !teamNumber) return null;
  const query = new URLSearchParams({ season, team: String(teamNumber) });
  const data = await get<FTCVideosRobot>(`robot?${query}`, signal);
  return data?.gif?.startsWith(FTCVIDEOS_ORIGIN) && data.pageUrl?.startsWith(FTCVIDEOS_ORIGIN)
    ? data
    : null;
};
