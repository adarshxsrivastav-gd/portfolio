export interface ParsedVideoSource {
  kind: "drive" | "youtube" | "placeholder";
  embedUrl: string | null;
  thumbnailUrl: string | null;
}

/**
 * Extracts a Google Drive file ID from common share/view/open URLs.
 */
export function extractGoogleDriveFileId(url: string): string | null {
  const filePathMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (filePathMatch?.[1]) return filePathMatch[1];

  const queryMatch = url.match(/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([a-zA-Z0-9_-]+)/);
  if (queryMatch?.[1]) return queryMatch[1];

  return null;
}

/**
 * Extracts a YouTube video ID from watch, share, shorts, or embed URLs.
 */
export function extractYouTubeVideoId(url: string): string | null {
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch?.[1]) return shortMatch[1];

  const watchMatch = url.match(/youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/)([a-zA-Z0-9_-]{11})/);
  if (watchMatch?.[1]) return watchMatch[1];

  return null;
}

/**
 * Resolves a videoUrl into its lazy thumbnail URL and on-demand iframe embed URL.
 */
export function parseVideoSource(videoUrl: string): ParsedVideoSource {
  const trimmed = videoUrl.trim();
  if (!trimmed || trimmed.startsWith("[")) {
    return { kind: "placeholder", embedUrl: null, thumbnailUrl: null };
  }

  const driveId = extractGoogleDriveFileId(trimmed);
  if (driveId) {
    return {
      kind: "drive",
      embedUrl: `https://drive.google.com/file/d/${driveId}/preview`,
      thumbnailUrl: `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000`,
    };
  }

  const ytId = extractYouTubeVideoId(trimmed);
  if (ytId) {
    return {
      kind: "youtube",
      embedUrl: `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`,
      thumbnailUrl: `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`,
    };
  }

  return { kind: "placeholder", embedUrl: null, thumbnailUrl: null };
}

