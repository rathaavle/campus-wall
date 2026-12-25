import type { Post } from "../../types/post";
import PostCard from "./PostCard";
import EmptyState from "./EmptyState";

interface PostFeedProps {
  posts: Post[];
  currentUser: string;
  onLike: (postId: string, author_name: string) => void;
  onComment: (postId: string, author_name: string, message: string) => void;
}

export default function PostFeed({
  posts,
  currentUser,
  onLike,
  onComment,
}: PostFeedProps) {
  if (posts.length === 0) {
    return <EmptyState />;
  }

  return (
    <div>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          currentUser={currentUser}
          onLike={onLike}
          onComment={onComment}
        />
      ))}
    </div>
  );
}
