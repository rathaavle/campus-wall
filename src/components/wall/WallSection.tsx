"use client";

import { usePosts } from "../../lib/usePosts";
import { DEMO_AUTHOR } from "../../lib/mockData";
import WallHeader from "./WallHeader";
import MessageComposer from "./MessageComposer";
import PostFeed from "./PostFeed";

export default function WallSection() {
  const { posts, addPost } = usePosts();

  function handleSubmit(message: string) {
    addPost(DEMO_AUTHOR.name, message);
  }

  return (
    <div className="bg-brand-panel border border-brand-border rounded-sm">
      <div className="p-4 flex flex-col gap-4">
        <WallHeader />
        <MessageComposer onSubmit={handleSubmit} />
        <PostFeed posts={posts} />
      </div>
    </div>
  );
}
