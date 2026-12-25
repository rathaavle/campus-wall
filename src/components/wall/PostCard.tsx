"use client";

import { useState } from "react";
import type { Post } from "../../types/post";
import ProfileAvatar from "../profile/ProfileAvatar";
import { formatTimestamp } from "../../lib/utils";
import { ThumbsUp, MessageCircle, Send } from "lucide-react";
import { DEMO_AUTHOR } from "../../lib/mockData";

interface PostCardProps {
  post: Post;
  currentUser: string;
  onLike: (postId: string, author_name: string) => void;
  onComment: (postId: string, author_name: string, message: string) => void;
}

export default function PostCard({
  post,
  currentUser,
  onLike,
  onComment,
}: PostCardProps) {
  const isOwner = post.author_name === DEMO_AUTHOR.name;
  const hasLiked = post.likes.includes(currentUser);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  function handleLike() {
    onLike(post.id, currentUser);
  }

  function handleCommentSubmit() {
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onComment(post.id, currentUser, trimmed);
    setCommentText("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleCommentSubmit();
    }
  }

  return (
    <article className="border-b border-brand-border py-3 px-4">
      {/* Header: avatar + name + timestamp */}
      <div className="flex items-start gap-3">
        <ProfileAvatar
          name={post.author_name}
          size="sm"
          imageSrc={isOwner ? "/profile.png" : undefined}
        />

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

          {/* Like & comment counts */}
          {(post.likes.length > 0 || post.comments.length > 0) && (
            <div className="mt-1.5 flex gap-3 text-xs text-brand-muted">
              {post.likes.length > 0 && (
                <span>
                  {post.likes.length}{" "}
                  {post.likes.length === 1 ? "like" : "likes"}
                </span>
              )}
              {post.comments.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowComments((v) => !v)}
                  className="hover:underline focus:outline-none focus:ring-1 focus:ring-brand-primary rounded-sm"
                >
                  {post.comments.length}{" "}
                  {post.comments.length === 1 ? "comment" : "comments"}
                </button>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div className="mt-2 flex gap-4">
            <button
              type="button"
              onClick={handleLike}
              className={`flex items-center gap-1 text-xs font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-brand-primary rounded-sm transition-colors ${
                hasLiked ? "text-brand-primary" : "text-brand-link"
              }`}
              aria-pressed={hasLiked}
            >
              <ThumbsUp
                size={12}
                aria-hidden="true"
                fill={hasLiked ? "currentColor" : "none"}
              />
              {hasLiked ? "Liked" : "Like"}
            </button>
            <button
              type="button"
              onClick={() => setShowComments((v) => !v)}
              className="flex items-center gap-1 text-xs font-semibold text-brand-link hover:underline focus:outline-none focus:ring-2 focus:ring-brand-primary rounded-sm"
            >
              <MessageCircle size={12} aria-hidden="true" />
              Comment
            </button>
          </div>

          {/* Comments section */}
          {showComments && (
            <div className="mt-3 pl-3 border-l-2 border-brand-light">
              {/* Existing comments */}
              {post.comments.length > 0 && (
                <ul className="mb-2 flex flex-col gap-2">
                  {post.comments.map((comment) => {
                    const isCommentOwner =
                      comment.author_name === DEMO_AUTHOR.name;
                    return (
                      <li key={comment.id} className="flex items-start gap-2">
                        <ProfileAvatar
                          name={comment.author_name}
                          size="sm"
                          imageSrc={isCommentOwner ? "/profile.png" : undefined}
                        />
                        <div className="bg-brand-bg rounded px-2 py-1 flex-1 min-w-0">
                          <span className="font-bold text-xs text-brand-text">
                            {comment.author_name}
                          </span>
                          <span className="text-xs text-brand-muted ml-1.5">
                            {formatTimestamp(comment.created_at)}
                          </span>
                          <p className="text-xs text-brand-text mt-0.5 whitespace-pre-wrap break-words">
                            {comment.message}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {/* Comment input */}
              <div className="flex items-center gap-2">
                <ProfileAvatar
                  name={currentUser}
                  size="sm"
                  imageSrc="/profile.png"
                />
                <div className="flex-1 flex items-center gap-1 border border-brand-border rounded bg-white overflow-hidden">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Write a comment…"
                    className="flex-1 text-xs px-2 py-1.5 text-brand-text placeholder:text-brand-muted focus:outline-none"
                    aria-label="Write a comment"
                  />
                  <button
                    type="button"
                    onClick={handleCommentSubmit}
                    disabled={!commentText.trim()}
                    aria-label="Send comment"
                    className="p-1.5 text-brand-primary hover:text-brand-secondary disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-brand-primary rounded-sm"
                  >
                    <Send size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
