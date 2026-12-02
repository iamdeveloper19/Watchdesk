/**
 * Extracts standard 11-char YouTube ID from diverse formats:
 * - https://www.youtube.com/watch?v=dQw4w9WgXcQ
 * - https://youtu.be/dQw4w9WgXcQ
 * - https://www.youtube.com/shorts/dQw4w9WgXcQ
 * - https://www.youtube.com/embed/dQw4w9WgXcQ
 * - dQw4w9WgXcQ
 */
export function extractYouTubeId(urlOrId: string): string | null {
  if (!urlOrId) return null;
  const trimmed = urlOrId.trim();

  // If it's already an 11-char alphanumeric ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  // Regex for YouTube URLs
  const regExp = /(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = trimmed.match(regExp);

  return match && match[1] ? match[1] : null;
}

export function getYouTubeThumbnail(videoId: string): string {
  // Use hqdefault as high-res thumbnail with reliable fallback
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
}

export function getYouTubeWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export interface VideoMetadata {
  title?: string;
  authorName?: string;
  thumbnailUrl?: string;
}

/**
 * Attempts to fetch video title and channel via free oEmbed proxy
 * Falls back gracefully if offline or blocked.
 */
export async function fetchYouTubeMetadata(videoIdOrUrl: string): Promise<VideoMetadata | null> {
  const id = extractYouTubeId(videoIdOrUrl);
  if (!id) return null;

  const watchUrl = getYouTubeWatchUrl(id);
  
  // Try noembed oEmbed service (CORS enabled)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const res = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(watchUrl)}`, {
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && data.title) {
        return {
          title: data.title,
          authorName: data.author_name || '',
          thumbnailUrl: data.thumbnail_url || getYouTubeThumbnail(id)
        };
      }
    }
  } catch {
    // Graceful fallback on network timeout or failure
  }

  return {
    thumbnailUrl: getYouTubeThumbnail(id)
  };
}
