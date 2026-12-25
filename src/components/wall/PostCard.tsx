import type { Post } from "../../types/post";
import ProfileAvatar from "../profile/ProfileAvatar";
import { formatTimestamp } from "../../lib/utils";
import { ThumbsUp, MessageCircle } from "lucide-react";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="border-b border-brand-border py-3 px-4">
      {/* Header: avatar + name + timestamp */}
      <div className="flex items-start gap-3">
        <ProfileAvatar name={post.author_name} size="sm" />

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-bold text-sm text-brand-text">
              {post.author_name}
            </span>
            <span className="text-xs text-brand-muted">
              {formatTimestamp(post.created_at)}
            </span>
          </div>

          {/* Message body */}
          <p className="mt-1 text-sm text-brand-text whitespace-pre-wrap break-words">
            {post.message}
          </p>

          {/* Action links */}
          <div className="mt-2 flex gap-4">
            <button
              type="button"
              className="flex items-center gap-1 text-xs text-brand-link hover:underline focus:outline-none focus:ring-2 focus:ring-brand-primary rounded-sm"
            >
              <ThumbsUp size={12} aria-hidden="true" />
              Like
            </button>
            <button
              type="button"
              className="flex items-center gap-1 text-xs text-brand-link hover:underline focus:outline-none focus:ring-2 focus:ring-brand-primary rounded-sm"
            >
              <MessageCircle size={12} aria-hidden="true" />
              Comment
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
