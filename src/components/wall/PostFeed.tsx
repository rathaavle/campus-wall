import type { Post } from "../../types/post";
import PostCard from "./PostCard";
import EmptyState from "./EmptyState";

interface PostFeedProps {
  posts: Post[];
}

export default function PostFeed({ posts }: PostFeedProps) {
  if (posts.length === 0) {
    return <EmptyState />;
  }

  return (
    <div>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
