export interface Post {
  id: string; // UUID string — matches future Supabase UUID column
  author_name: string;
  message: string; // 1–280 characters
  created_at: string; // ISO 8601 timestamp string, e.g. "2026-12-25T17:00:00.000Z"
}
