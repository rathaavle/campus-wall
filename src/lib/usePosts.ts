"use client";

// PHASE 2: Posts are stored in Supabase and updated via Realtime.

import { useState, useEffect } from "react";
import type { Post, PostRow } from "../types/post";
import { supabase } from "./supabase";
import { generateId } from "./utils";

function rowToPost(row: PostRow): Post {
  return {
    ...row,
    likes: [],
    comments: [],
  };
}

export function usePosts(): {
  posts: Post[];
  loading: boolean;
  addPost: (author_name: string, message: string) => Promise<void>;
  toggleLike: (postId: string, author_name: string) => void;
  addComment: (postId: string, author_name: string, message: string) => void;
} {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial fetch — newest first
    supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) {
          setPosts((data as PostRow[]).map(rowToPost));
        }
        setLoading(false);
      });

    // Realtime subscription — INSERT only
    const channel = supabase
      .channel("posts-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "posts" },
        (payload) => {
          const newPost = rowToPost(payload.new as PostRow);
          setPosts((prev) => {
            // Avoid duplicate if we already optimistically added it
            if (prev.some((p) => p.id === newPost.id)) return prev;
            return [newPost, ...prev];
          });
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function addPost(author_name: string, message: string): Promise<void> {
    const optimistic: Post = {
      id: generateId(),
      author_name,
      message,
      created_at: new Date().toISOString(),
      likes: [],
      comments: [],
    };

    // Optimistic update so the UI feels instant
    setPosts((prev) => [optimistic, ...prev]);

    const { data, error } = await supabase
      .from("posts")
      .insert({ author_name, message })
      .select()
      .single();

    if (error) {
      // Roll back optimistic update on failure
      setPosts((prev) => prev.filter((p) => p.id !== optimistic.id));
      console.error("Failed to save post:", error.message);
      return;
    }

    // Replace optimistic entry with the real row (server-assigned id/created_at)
    if (data) {
      const saved = rowToPost(data as PostRow);
      setPosts((prev) => prev.map((p) => (p.id === optimistic.id ? saved : p)));
    }
  }

  function toggleLike(postId: string, author_name: string): void {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const alreadyLiked = post.likes.includes(author_name);
        return {
          ...post,
          likes: alreadyLiked
            ? post.likes.filter((n) => n !== author_name)
            : [...post.likes, author_name],
        };
      }),
    );
  }

  function addComment(
    postId: string,
    author_name: string,
    message: string,
  ): void {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: [
            ...post.comments,
            {
              id: generateId(),
              author_name,
              message,
              created_at: new Date().toISOString(),
            },
          ],
        };
      }),
    );
  }

  return { posts, loading, addPost, toggleLike, addComment };
}
