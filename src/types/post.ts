export interface Comment {
  id: string;
  author_name: string;
  message: string;
  created_at: string;
}

export interface Post {
  id: string;
  author_name: string;
  message: string; // 1–280 characters
  created_at: string; // ISO 8601 timestamp string
  likes: string[]; // client-side only (Phase 1)
  comments: Comment[]; // client-side only (Phase 1)
}

// Row shape returned from Supabase (no likes/comments columns yet)
export interface PostRow {
  id: string;
  author_name: string;
  message: string;
  created_at: string;
}
