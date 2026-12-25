// PHASE 1: Posts are stored in React state.
// PHASE 2: Replace useState with a Supabase real-time subscription.

import { useState } from "react";
import type { Post } from "../types/post";
import { INITIAL_POSTS } from "./mockData";
import { generateId } from "./utils";

export function usePosts(): {
  posts: Post[];
  addPost: (author_name: string, message: string) => void;
} {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);

  function addPost(author_name: string, message: string): void {
    const newPost: Post = {
      id: generateId(),
      author_name,
      message,
      created_at: new Date().toISOString(),
    };
    setPosts((prev) => [newPost, ...prev]);
  }

  return { posts, addPost };
}
