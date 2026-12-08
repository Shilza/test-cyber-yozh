"use server";

import { isPositiveInteger } from "@/shared/lib/validation";

import { commentLimits, type Comment, type CommentInput } from "../model/comment";
import { publishComment } from "./comments";

type CommentResult =
  | { comment: Comment }
  | { error: string };

function field(form: FormData, name: keyof CommentInput) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

const formatLimit = new Intl.NumberFormat("en-US");

export async function submitComment(postId: number, form: FormData): Promise<CommentResult> {
  const name = field(form, "name");
  const body = field(form, "body");

  if (!isPositiveInteger(postId)) {
    return { error: "This post is unavailable." };
  }
  if (!name || name.length > commentLimits.name) {
    return { error: `Enter a name of up to ${formatLimit.format(commentLimits.name)} characters.` };
  }
  if (!body || body.length > commentLimits.body) {
    return { error: `Enter a comment of up to ${formatLimit.format(commentLimits.body)} characters.` };
  }

  try {
    return { comment: await publishComment(postId, { name, body }) };
  } catch (error) {
    console.error("Could not publish comment", error);
    return { error: "Could not post your comment. Please try again." };
  }
}
