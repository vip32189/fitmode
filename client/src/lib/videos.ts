export type VideoKind = "warmup" | "cooldown";
export type PersonVideoLinks = Partial<Record<VideoKind, string>>;

export const DEFAULT_WARMUP_URL = "https://www.youtube.com/watch?v=f3zOrYCwquE";
export const DEFAULT_COOLDOWN_URL = "https://www.youtube.com/watch?v=Or7XO6KEw5c";

const validId = /^[A-Za-z0-9_-]{11}$/;

export function youtubeVideoId(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:") return null;
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    let id = "";
    if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0] ?? "";
    else if (["youtube.com", "m.youtube.com", "music.youtube.com", "youtube-nocookie.com"].includes(host)) {
      id = url.searchParams.get("v") ?? url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] ?? "";
    }
    return validId.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function canonicalYoutubeUrl(value: string): string | null {
  const id = youtubeVideoId(value);
  return id ? `https://www.youtube.com/watch?v=${id}` : null;
}

export function youtubeEmbedUrl(id: string): string | null {
  return validId.test(id) ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null;
}
