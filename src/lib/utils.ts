// PHASE 1: Utility functions for the Campus Wall application.
// These helpers are UI-agnostic and will remain unchanged in Phase 2.

/**
 * Formats a Post's created_at ISO 8601 timestamp into a human-readable string.
 *
 * Rules:
 *   < 1 minute ago  → "Just now"
 *   1–59 minutes    → "X minute(s) ago"
 *   1–23 hours      → "X hour(s) ago"
 *   Yesterday       → "Yesterday at H:MM AM/PM"
 *   Same year       → "Month D at H:MM AM/PM"   e.g. "Dec 25 at 5:00 PM"
 *   Older           → "Month D, YYYY at H:MM AM/PM"
 */
export function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();

  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);

  if (diffSeconds < 60) {
    return "Just now";
  }

  if (diffMinutes < 60) {
    return diffMinutes === 1 ? "1 minute ago" : `${diffMinutes} minutes ago`;
  }

  if (diffHours < 24) {
    return diffHours === 1 ? "1 hour ago" : `${diffHours} hours ago`;
  }

  // Format the time portion for older posts
  const timeStr = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  // Check if the post was made "yesterday" (calendar day, not just 24 h ago)
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (
    date.getFullYear() === yesterday.getFullYear() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getDate() === yesterday.getDate()
  ) {
    return `Yesterday at ${timeStr}`;
  }

  const monthDay = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  if (date.getFullYear() === now.getFullYear()) {
    return `${monthDay} at ${timeStr}`;
  }

  return `${monthDay}, ${date.getFullYear()} at ${timeStr}`;
}

/**
 * Generates a UUID v4 string for new post IDs in Phase 1.
 * In Phase 2 this will be provided by Supabase.
 */
export function generateId(): string {
  return crypto.randomUUID();
}
