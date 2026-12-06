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
