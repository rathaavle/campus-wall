"use client";

import { usePosts } from "../../lib/usePosts";
import { DEMO_AUTHOR } from "../../lib/mockData";
import WallHeader from "./WallHeader";
import MessageComposer from "./MessageComposer";
import PostFeed from "./PostFeed";

export default function WallSection() {
  const { posts, loading, addPost, toggleLike, addComment } = usePosts();

  async function handleSubmit(message: string) {
    await addPost(DEMO_AUTHOR.name, message);
  }

  return (
    <div className="bg-brand-panel border border-brand-border rounded-sm">
      <div className="p-4 flex flex-col gap-4">
        <WallHeader />
        <MessageComposer onSubmit={handleSubmit} />
        {loading ? (
          <div className="py-8 text-center text-sm text-brand-muted">
            Loading posts…
          </div>
        ) : (
          <PostFeed
            posts={posts}
            currentUser={DEMO_AUTHOR.name}
            onLike={toggleLike}
            onComment={addComment}
          />
        )}
      </div>
    </div>
  );
}
