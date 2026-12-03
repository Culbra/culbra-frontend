// The social media platforms a video can be posted on, and the rules for the
// link to it.

export type VideoPlatform = {
  id: string;
  label: string;
  /** Web addresses the platform's links use. Subdomains count too. */
  domains: string[];
  /** Shown in the empty link field. */
  example: string;
};

export const VIDEO_PLATFORMS: VideoPlatform[] = [
  {
    id: "instagram",
    label: "Instagram",
    domains: ["instagram.com"],
    example: "https://www.instagram.com/reel/...",
  },
  {
    id: "tiktok",
    label: "TikTok",
    domains: ["tiktok.com"],
    example: "https://www.tiktok.com/@yourname/video/...",
  },
  {
    id: "youtube",
    label: "YouTube",
    domains: ["youtube.com", "youtu.be"],
    example: "https://www.youtube.com/watch?v=...",
  },
  {
    id: "facebook",
    label: "Facebook",
    domains: ["facebook.com", "fb.watch"],
    example: "https://www.facebook.com/watch/?v=...",
  },
  {
    id: "x",
    label: "X (Twitter)",
    domains: ["x.com", "twitter.com"],
    example: "https://x.com/yourname/status/...",
  },
];

export function getVideoPlatform(id: string): VideoPlatform | undefined {
  return VIDEO_PLATFORMS.find((p) => p.id === id);
}

// Adds the "https://" people often leave off: "tiktok.com/…" ->
// "https://tiktok.com/…".
export function normaliseVideoLink(link: string): string {
  const text = link.trim();
  if (/^https?:\/\//i.test(text)) return text.replace(/^http:/i, "https:");
  return `https://${text}`;
}

// Returns an error message, or null when the link is acceptable. It checks the
// shape of the link only, not that the video exists or is public.
export function validateVideoLink(
  link: string,
  platform: VideoPlatform | undefined,
): string | null {
  if (!link.trim()) return "Paste the link to your video.";

  let url: URL;
  try {
    url = new URL(normaliseVideoLink(link));
  } catch {
    return "Enter a valid link.";
  }
  const host = url.hostname.toLowerCase();
  if (/\s/.test(link.trim()) || !host.includes(".")) {
    return "Enter a valid link.";
  }
  if (!platform) return null;

  const matches = platform.domains.some(
    (d) => host === d || host.endsWith(`.${d}`),
  );
  if (!matches) {
    return `That link isn’t from ${platform.label}. Check the link or the platform.`;
  }
  if (url.pathname === "/") {
    return "Paste the link to the video itself, not the home page.";
  }
  return null;
}
