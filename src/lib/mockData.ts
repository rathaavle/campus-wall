// PHASE 1: Local state only. Replace with Supabase queries in Phase 2.

import type { Post } from "../types/post";

export const DEMO_AUTHOR = {
  name: "Alex Morgan",
  role: "University Student",
  university: "Campus Community",
  location: "University Campus",
  bio: "Passionate about campus life, coffee, and late-night study sessions. ☕",
};

export const INITIAL_POSTS: Post[] = [
  {
    id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    author_name: "Alex Morgan",
    message:
      "Just aced my algorithms midterm 🎉 All those late nights in the library finally paid off. If anyone needs help with dynamic programming, hit me up!",
    created_at: "2025-07-15T14:32:00.000Z",
  },
  {
    id: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
    author_name: "Alex Morgan",
    message:
      "The campus coffee shop finally restocked the good oat milk. Today is going to be a great day ☕📚",
    created_at: "2025-07-14T09:15:00.000Z",
  },
  {
    id: "c3d4e5f6-a7b8-9012-cdef-123456789012",
    author_name: "Alex Morgan",
    message:
      "Study group for Intro to Networks meets in Room 204 of the Engineering building at 6 PM tomorrow. DM me if you want to join — the more the merrier!",
    created_at: "2025-07-13T18:45:00.000Z",
  },
  {
    id: "d4e5f6a7-b8c9-0123-def0-234567890123",
    author_name: "Alex Morgan",
    message:
      "Beautiful sunset over the quad today. Moments like these remind me why I love this campus 🌅",
    created_at: "2025-07-12T20:10:00.000Z",
  },
];
