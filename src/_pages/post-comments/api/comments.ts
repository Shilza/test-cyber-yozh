import { getJsonPlaceholder, parseJsonList, postJsonPlaceholder, readJson } from "@/shared/api/index.server";
import { isNonBlankString, isPositiveInteger, isRecord } from "@/shared/lib/validation";

import type { Comment, CommentInput } from "../model/comment";

const demoEmail = "reader@example.com";

function parseComment(value: unknown, postId: number): Comment | null {
  if (
    !isRecord(value) ||
    !isPositiveInteger(value.id) ||
    (value.postId !== postId && value.postId !== String(postId)) ||
    !isNonBlankString(value.name) ||
    !isNonBlankString(value.body)
  ) {
    return null;
  }

  const { id, name, body } = value;
  return { id, postId, name, body };
}

export async function getComments(id: number) {
  const value = await readJson(await getJsonPlaceholder(`/posts/${id}/comments`));
  const parsed = parseJsonList(value, (comment) => parseComment(comment, id));
  const comments = parsed.filter((comment) => comment !== null);
  if (parsed.length > 0 && comments.length === 0) {
    throw new Error("JSONPlaceholder returned no valid comments");
  }
  return comments;
}

export async function publishComment(postId: number, { name, body }: CommentInput) {
  const response = await postJsonPlaceholder(`/posts/${postId}/comments`, {
    name,
    body,
    email: demoEmail,
  });
  const comment = parseComment(await readJson(response), postId);
  if (!comment) {
    throw new Error("JSONPlaceholder returned an invalid comment");
  }
  return comment;
}
