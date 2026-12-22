declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Push a privacy-safe analytics event to GTM dataLayer.
 * Never include user-entered text or personal information.
 */
export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      platform: "text-tools",
      ...params,
    });
  } catch {
    // Ignore analytics errors when blocked by browser extensions
  }
}

export function trackToolUsage(toolSlug: string, action: string) {
  trackEvent("tool_interaction", {
    tool_slug: toolSlug,
    action,
  });
}
