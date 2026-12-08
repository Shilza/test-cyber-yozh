"use server";

import { isPositiveInteger } from "@/shared/lib/validation";

import type { ArchiveBatch } from "../model/archive";
import { getArchiveBatch } from "./archive";

export async function loadMorePosts(
  afterId: number,
): Promise<{ batch: ArchiveBatch } | { error: string }> {
  if (!isPositiveInteger(afterId)) {
    return { error: "This page of posts is unavailable." };
  }

  try {
    return { batch: await getArchiveBatch(afterId) };
  } catch (error) {
    console.error("Could not load posts", error);
    return { error: "Could not load more posts. Please try again." };
  }
}
