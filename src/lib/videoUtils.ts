// Helper utilities to parse video links (YouTube, Shorts, Reels, Vimeo, Google Drive, Direct MP4)
// and derive safe embed URLs + thumbnails.

export interface ParsedVideo {
  type: 'youtube' | 'vimeo' | 'gdrive' | 'instagram' | 'mp4' | 'external';
  embedUrl: string | null;
  thumbnailUrl: string | null;
  originalUrl: string;
}

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/|youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
    /[?&]v=([a-zA-Z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const match = url.match(re);
    if (match && match[1]) return match[1];
  }
  return null;
}

export function parseVideoUrl(rawUrl?: string | null): ParsedVideo | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  const url = rawUrl.trim();

  // 1. YouTube / YouTube Shorts
  const ytId = extractYouTubeId(url);
  if (ytId) {
    return {
      type: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`,
      thumbnailUrl: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
      originalUrl: url,
    };
  }

  // 2. Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      type: 'vimeo',
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
      thumbnailUrl: null,
      originalUrl: url,
    };
  }

  // 3. Google Drive Video
  const gdriveMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (gdriveMatch && gdriveMatch[1]) {
    return {
      type: 'gdrive',
      embedUrl: `https://drive.google.com/file/d/${gdriveMatch[1]}/preview`,
      thumbnailUrl: null,
      originalUrl: url,
    };
  }

  // 4. Instagram Reel / Post
  const igMatch = url.match(/instagram\.com\/(?:reel|p|tv)\/([a-zA-Z0-9_-]+)/);
  if (igMatch && igMatch[1]) {
    return {
      type: 'instagram',
      embedUrl: `https://www.instagram.com/p/${igMatch[1]}/embed`,
      thumbnailUrl: null,
      originalUrl: url,
    };
  }

  // 5. Direct video file (.mp4, .webm, .mov, .ogg) or uploaded video
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url)) {
    return {
      type: 'mp4',
      embedUrl: url,
      thumbnailUrl: null,
      originalUrl: url,
    };
  }

  // 6. Any other external video link
  return {
    type: 'external',
    embedUrl: null,
    thumbnailUrl: null,
    originalUrl: url,
  };
}
