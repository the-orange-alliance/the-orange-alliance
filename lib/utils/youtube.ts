// A YouTube time value as whole seconds: "57", "1h2m3s", "90s". Null when it is not valid.
export const parseYouTubeSeconds = (value: string | null | undefined): number | null => {
  if (!value) return null;
  if (/^\d+$/.test(value)) return parseInt(value, 10);
  const m = value.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
  if (!m || (!m[1] && !m[2] && !m[3])) return null;
  return (
    parseInt(m[1] ?? '0', 10) * 3600 + parseInt(m[2] ?? '0', 10) * 60 + parseInt(m[3] ?? '0', 10)
  );
};

export interface YouTubeVideo {
  id: string;
  start: number | null;
  end: number | null;
}

// The YouTube id and clip start/end (seconds) of a match video URL, or null for anything that is
// not YouTube. Start is `t` or `start`, end is `end`; a value that is not a valid time is null.
export const parseYouTubeUrl = (url: string | null | undefined): YouTubeVideo | null => {
  if (!url) return null;
  try {
    const u = new URL(url.startsWith('http') ? url : `https://${url}`);
    const host = u.hostname.replace(/^(www|m)\./, '');
    let id: string | null = null;
    if (host === 'youtu.be') {
      id = u.pathname.slice(1).split('/')[0] || null;
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      id = u.searchParams.get('v');
      if (!id) {
        const m = u.pathname.match(/^\/(embed|live|shorts|v)\/([\w-]+)/);
        id = m ? m[2] : null;
      }
    }
    if (!id) return null;
    return {
      id,
      start: parseYouTubeSeconds(u.searchParams.get('t') ?? u.searchParams.get('start')),
      end: parseYouTubeSeconds(u.searchParams.get('end'))
    };
  } catch {
    return null;
  }
};

// The embed URL of a parsed YouTube video, with start/end only when set.
export const youTubeEmbedUrl = ({ id, start, end }: YouTubeVideo): string => {
  const query = new URLSearchParams();
  if (start !== null) query.set('start', String(start));
  if (end !== null) query.set('end', String(end));
  const q = query.toString();
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}${q ? `?${q}` : ''}`;
};

// A video of a match as the API sends it in `videos` (primary first).
export interface IRawMatchVideo {
  url: string;
  youtube_id?: string | null;
  start?: number | null;
  end?: number | null;
  source?: string | null;
}

export interface MatchVideo {
  url: string;
  source: string;
  // Set when the video can be embedded.
  youtube: YouTubeVideo | null;
}

const validSeconds = (value: number | null | undefined): number | null =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0 ? value : null;

// The videos of a match, primary first, without repeated YouTube ids. `raw` is the API `videos`
// list; when the API does not send it (null) the list is the single `videoUrl`.
export const matchVideos = (
  raw: IRawMatchVideo[] | null | undefined,
  videoUrl: string | null | undefined
): MatchVideo[] => {
  const entries: IRawMatchVideo[] = Array.isArray(raw) ? raw : videoUrl ? [{ url: videoUrl }] : [];
  const seen = new Set<string>();
  const videos: MatchVideo[] = [];
  for (const entry of entries) {
    if (!entry || !entry.url) continue;
    const parsed = parseYouTubeUrl(entry.url);
    const id = entry.youtube_id || parsed?.id || null;
    const key = id ?? entry.url;
    if (seen.has(key)) continue;
    seen.add(key);
    videos.push({
      url: entry.url,
      source: entry.source ?? 'unknown',
      youtube: id
        ? {
            id,
            start: validSeconds(entry.start) ?? parsed?.start ?? null,
            end: validSeconds(entry.end) ?? parsed?.end ?? null
          }
        : null
    });
  }
  return videos;
};

const SOURCE_LABEL_KEYS: Record<string, string> = {
  ftcvideos: 'pages.match.video_ftcvideos',
  first: 'pages.match.video_first',
  fim: 'pages.match.video_fim'
};

// Selector labels: the translated source name, numbered when two videos share one.
export const matchVideoLabels = (
  videos: MatchVideo[],
  translate: (key: string) => string
): string[] => {
  const labels = videos.map(v =>
    translate(SOURCE_LABEL_KEYS[v.source] ?? 'pages.match.video_other')
  );
  const total: Record<string, number> = {};
  labels.forEach(l => (total[l] = (total[l] ?? 0) + 1));
  const count: Record<string, number> = {};
  return labels.map(l => {
    if (total[l] < 2) return l;
    count[l] = (count[l] ?? 0) + 1;
    return `${l} ${count[l]}`;
  });
};
