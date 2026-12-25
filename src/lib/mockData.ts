// PHASE 1: Local state only. Replace with Supabase queries in Phase 2.

import type { Post } from "../types/post";

export const DEMO_AUTHOR = {
  name: "Athalie Aurora",
  role: "University Student",
  university: "Campus Community",
  location: "University Campus",
  bio: "Passionate about campus life, coffee, and late-night study sessions. ☕",
};

export const INITIAL_POSTS: Post[] = [
  {
    id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    author_name: "Athalie Aurora",
    message:
      "Just aced my algorithms midterm 🎉 All those late nights in the library finally paid off. If anyone needs help with dynamic programming, hit me up!",
    created_at: "2025-07-15T14:32:00.000Z",
    likes: ["Mutia Hardita", "Xaviera Sadiya"],
    comments: [
      {
        id: "cmt-001",
        author_name: "Mutia Hardita",
        message: "Wah selamat Ra!! Kamu emang jago banget 🎉",
        created_at: "2025-07-15T15:00:00.000Z",
      },
    ],
  },
  {
    id: "e5f6a7b8-c9d0-1234-ef01-345678901234",
    author_name: "Mutia Hardita",
    message:
      "Ra! Selamat ya udah lulus sidang kemarin, kamu emang the best 🥳 Proud of you banget, semoga langkah selanjutnya makin lancar!",
    created_at: "2025-07-15T11:20:00.000Z",
    likes: ["Athalie Aurora"],
    comments: [],
  },
  {
    id: "f6a7b8c9-d0e1-2345-f012-456789012345",
    author_name: "Xaviera Sadiya",
    message:
      "Athalie! Kapan kita ketemuan lagi? Kangen ngobrol sambil ngopi kayak dulu 😭☕ Let me know kalau ada waktu ya!",
    created_at: "2025-07-14T16:05:00.000Z",
    likes: ["Athalie Aurora", "Mutia Hardita"],
    comments: [
      {
        id: "cmt-002",
        author_name: "Athalie Aurora",
        message: "Minggu ini yuk! Kangen juga 😭",
        created_at: "2025-07-14T17:00:00.000Z",
      },
    ],
  },
  {
    id: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
    author_name: "Athalie Aurora",
    message:
      "The campus coffee shop finally restocked the good oat milk. Today is going to be a great day ☕📚",
    created_at: "2025-07-14T09:15:00.000Z",
    likes: ["Xaviera Sadiya"],
    comments: [],
  },
  {
    id: "g7b8c9d0-e1f2-3456-0123-567890123456",
    author_name: "Mutia Hardita",
    message:
      "Athalie, kamu udah coba café baru yang di dekat kampus belum? Kopinya enak banget, kayaknya cocok buat kamu yang coffee addict 😂 Next time ke sana bareng yuk!",
    created_at: "2025-07-13T20:30:00.000Z",
    likes: [],
    comments: [],
  },
  {
    id: "c3d4e5f6-a7b8-9012-cdef-123456789012",
    author_name: "Athalie Aurora",
    message:
      "Study group for Intro to Networks meets in Room 204 of the Engineering building at 6 PM tomorrow. DM me if you want to join — the more the merrier!",
    created_at: "2025-07-13T18:45:00.000Z",
    likes: ["Mutia Hardita"],
    comments: [],
  },
  {
    id: "h8c9d0e1-f2a3-4567-1234-678901234567",
    author_name: "Xaviera Sadiya",
    message:
      "Athalie your presentation last week was so good!! You made the whole thing look so easy, padahal aku tau perjuangannya haha. Super proud of you 💪✨",
    created_at: "2025-07-12T23:50:00.000Z",
    likes: ["Athalie Aurora", "Mutia Hardita"],
    comments: [],
  },
  {
    id: "d4e5f6a7-b8c9-0123-def0-234567890123",
    author_name: "Athalie Aurora",
    message:
      "Beautiful sunset over the quad today. Moments like these remind me why I love this campus 🌅",
    created_at: "2025-07-12T20:10:00.000Z",
    likes: ["Xaviera Sadiya", "Mutia Hardita"],
    comments: [
      {
        id: "cmt-003",
        author_name: "Xaviera Sadiya",
        message: "Foto sunset-nya bagus banget Ra! 😍🌅",
        created_at: "2025-07-12T21:00:00.000Z",
      },
    ],
  },
];
