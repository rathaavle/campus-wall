"use client";

import { useSearchParams } from "next/navigation";
import PostCard from "./PostCard";
import { DEMO_AUTHOR } from "../../lib/mockData";
import { usePosts } from "../../lib/usePosts";

export default function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const { posts, loading, toggleLike, addComment } = usePosts();

  const lower = query.toLowerCase();
  const results = query
    ? posts.filter(
        (p) =>
          p.message.toLowerCase().includes(lower) ||
          p.author_name.toLowerCase().includes(lower),
      )
    : [];

  return (
    <div className="bg-brand-panel border border-brand-border rounded-sm">
      <div className="p-4 border-b border-brand-border">
        <h1 className="text-lg font-bold text-brand-text">
          {query ? `Search results for "${query}"` : "Search"}
        </h1>
        {query && !loading && (
          <p className="text-sm text-brand-muted mt-0.5">
            {results.length === 0
              ? "No posts found."
              : `${results.length} ${results.length === 1 ? "post" : "posts"} found.`}
          </p>
        )}
        {!query && (
          <p className="text-sm text-brand-muted mt-0.5">
            Use the search bar above to find posts or people.
          </p>
        )}
      </div>

      {loading && (
        <div className="py-8 text-center text-sm text-brand-muted">
          Loading…
        </div>
      )}

      {!loading && results.length > 0 && (
        <div>
          {results.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUser={DEMO_AUTHOR.name}
              onLike={toggleLike}
              onComment={addComment}
            />
          ))}
        </div>
      )}

      {!loading && query && results.length === 0 && (
        <div className="p-8 text-center">
          <p className="text-brand-muted text-sm">
            No posts or people matched &ldquo;{query}&rdquo;. Try a different
            keyword.
          </p>
        </div>
      )}
    </div>
  );
}
