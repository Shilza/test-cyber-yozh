"use client";

import { useActionState, useState } from "react";

import { errorFeedbackClass, feedbackClass, kickerClass, primaryButtonClass } from "@/shared/ui";

import { submitComment } from "../api/submit-comment";
import { commentLimits, type Comment, type CommentInput } from "../model/comment";

type ThreadState = {
  added: { comment: Comment; number: number }[];
  error?: string;
};

const emptyDraft: CommentInput = { name: "", body: "" };
const headingClass = "text-[32px] leading-none tracking-[-0.035em]";
const labelClass = "mt-[15px] mb-[5px] block text-[14px] font-bold";
const fieldClass = "block min-h-[42px] w-full rounded-[2px] border border-[#bdbbad] bg-[#fffdf8] px-2.5 py-2 text-ink";

function CommentCard({ comment }: { comment: Comment }) {
  return (
    <li className="border-b border-line py-5">
      <div className="flex items-center gap-3 wrap-anywhere">
        <span
          className="grid size-9 shrink-0 place-items-center rounded-[50%] bg-[#e9e7d7] font-serif leading-none font-[750] text-[#4c5943]"
          aria-hidden="true"
        >
          {comment.name.trim().slice(0, 1).toUpperCase()}
        </span>
        <h3 className="text-[22px] leading-[1.1] font-[590]">{comment.name}</h3>
      </div>
      <p className="mt-3 wrap-anywhere whitespace-pre-line">{comment.body}</p>
    </li>
  );
}

export function CommentThread({ postId, initialComments }: { postId: number; initialComments: Comment[] | null }) {
  const [draft, setDraft] = useState(emptyDraft);

  const [state, formAction, pending] = useActionState(
    async (previous: ThreadState, form: FormData): Promise<ThreadState> => {
      try {
        const result = await submitComment(postId, form);
        if ("error" in result) return { ...previous, error: result.error };

        setDraft(emptyDraft);
        const added = { comment: result.comment, number: previous.added.length + 1 };
        return { added: [added, ...previous.added] };
      } catch {
        return { ...previous, error: "Could not post your comment. Please try again." };
      }
    },
    { added: [] },
  );

  const commentCount = (initialComments?.length ?? 0) + state.added.length;
  const postedMessage = initialComments === null
    ? "Comment posted."
    : `Comment posted. ${commentCount} in the discussion.`;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(300px,38%)] items-start gap-[clamp(24px,5vw,60px)] mobile:grid-cols-1">
      <section aria-labelledby="discussion-heading">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-[11px]">
          <h2 id="discussion-heading" className={headingClass}>Discussion</h2>
          {initialComments !== null && (
            <span className={`${kickerClass} text-right text-muted`} role="status">
              {commentCount} {commentCount === 1 ? "comment" : "comments"}
            </span>
          )}
        </div>
        {initialComments === null && <p role="alert" className={errorFeedbackClass}>Could not load the discussion.</p>}
        {initialComments !== null && commentCount === 0 && <p>No comments yet.</p>}
        <ul>
          {state.added.map(({ comment, number }) => (
            <CommentCard key={`submitted-${number}`} comment={comment} />
          ))}
          {initialComments?.map((comment) => <CommentCard key={comment.id} comment={comment} />)}
        </ul>
      </section>
      <form action={formAction} className="sticky top-5 rounded-sm border border-line bg-card p-[23px] mobile:static" aria-labelledby="form-heading">
        <h2 id="form-heading" className={headingClass}>Leave a comment</h2>
        <fieldset className="min-w-0" disabled={pending}>
          <label className={labelClass} htmlFor="comment-name">Name</label>
          <input
            className={fieldClass}
            id="comment-name" name="name" autoComplete="name" required maxLength={commentLimits.name}
            value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })}
          />
          <label className={labelClass} htmlFor="comment-body">Comment</label>
          <textarea
            className={`${fieldClass} resize-y`}
            id="comment-body" name="body" rows={5} required maxLength={commentLimits.body}
            value={draft.body} onChange={(event) => setDraft({ ...draft, body: event.target.value })}
          />
          <button type="submit" className={`${primaryButtonClass} mt-[15px]`}>
            {pending ? "Posting…" : "Post comment"} <span aria-hidden="true">↗</span>
          </button>
        </fieldset>
        {state.error && !pending && <p role="alert" className={errorFeedbackClass}>{state.error}</p>}
        <p role="status" className={feedbackClass}>
          {!pending && !state.error && state.added.length > 0 ? postedMessage : ""}
        </p>
      </form>
    </div>
  );
}
