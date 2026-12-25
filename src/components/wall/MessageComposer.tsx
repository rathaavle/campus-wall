"use client";

import { useState } from "react";

const CHAR_LIMIT = 280;

interface MessageComposerProps {
  onSubmit: (message: string) => Promise<void>;
}

export default function MessageComposer({ onSubmit }: MessageComposerProps) {
  const [value, setValue] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const charCount = value.length;
  const trimmedLength = value.trim().length;
  const isOverLimit = charCount > CHAR_LIMIT;
  const isDisabled = trimmedLength === 0 || isOverLimit || submitting;

  async function handleSubmit() {
    if (isDisabled) return;
    setSubmitting(true);
    await onSubmit(value.trim());
    setValue("");
    setSubmitting(false);
  }

  return (
    <section
      aria-label="Write a post"
      className="bg-brand-panel border border-brand-border rounded-sm p-4"
    >
      <div className="flex flex-col gap-2">
        <label
          htmlFor="composer-textarea"
          className="text-sm font-bold text-brand-text"
        >
          Write something
        </label>

        <textarea
          id="composer-textarea"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="What's on your mind?"
          rows={3}
          className="w-full resize-none border border-brand-border rounded px-3 py-2 text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />

        <div className="flex items-center justify-between">
          <span
            className={`text-xs ${isOverLimit ? "text-red-500 font-semibold" : "text-brand-muted"}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {charCount}/{CHAR_LIMIT}
          </span>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isDisabled}
            className="bg-brand-primary text-white text-sm font-bold px-4 py-1.5 rounded hover:bg-brand-secondary disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1 transition-colors"
          >
            {submitting ? "Sharing…" : "Share"}
          </button>
        </div>
      </div>
    </section>
  );
}
