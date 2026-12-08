import { cache } from "react";

import { getJsonPlaceholder, parseJsonList, readJson } from "@/shared/api/index.server";
import { isNonBlankString, isPositiveInteger, isRecord } from "@/shared/lib/validation";

import type { Post } from "../model/post";

function parsePost(value: unknown): Post | null {
  if (
    !isRecord(value) ||
    !isPositiveInteger(value.id) ||
    !isNonBlankString(value.title) ||
    !isNonBlankString(value.body)
  ) {
    return null;
  }

  const { id, title, body } = value;
  return { id, title, body };
}

export async function getPosts(): Promise<Post[]> {
  const parsed = parseJsonList(await readJson(await getJsonPlaceholder("/posts")), parsePost);
  const posts = parsed.filter((post) => post !== null);
  if (parsed.length > 0 && posts.length === 0) {
    throw new Error("JSONPlaceholder returned no valid posts");
  }
  return posts;
}

export const getPost = cache(async (id: number) => {
  const response = await getJsonPlaceholder(`/posts/${id}`);
  if (response.status === 404) return null;

  const post = parsePost(await readJson(response));
  if (!post) {
    throw new Error("JSONPlaceholder returned an invalid post");
  }
  if (post.id !== id) {
    throw new Error("JSONPlaceholder returned the wrong post");
  }
  return post;
});
