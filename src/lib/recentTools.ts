const STORAGE_KEY = "toolvedika-text-recent-tools";
const MAX_RECENT = 6;

export function getRecentToolSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

export function recordRecentTool(slug: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const existing = getRecentToolSlugs().filter((s) => s !== slug);
    const updated = [slug, ...existing].slice(0, MAX_RECENT);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}
